#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const ROOT = path.resolve(__dirname, '..');
const DRY_RUN = process.argv.includes('--dry-run');
const REQUEST_TIMEOUT_MS = 60000;
const MAX_BOOK_TEXT_LENGTH = 20000;
const MAX_BOOK_ROW_BYTES = 64 * 1024;
const MAX_INLINE_MEDIA_BYTES = 50 * 1024 * 1024;

function loadDotEnv() {
  const envPath = path.join(ROOT, '.env');
  if (!fs.existsSync(envPath)) return;

  const contents = fs.readFileSync(envPath, 'utf8');
  for (const line of contents.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const separator = trimmed.indexOf('=');
    if (separator < 1) continue;

    const name = trimmed.slice(0, separator).trim();
    let value = trimmed.slice(separator + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (process.env[name] === undefined) process.env[name] = value;
  }
}

function readConfigValue(filePath, propertyName) {
  const source = fs.readFileSync(filePath, 'utf8');
  const match = source.match(new RegExp(`${propertyName}\\s*:\\s*['"]([^'"]+)['"]`));
  if (!match) throw new Error(`Could not read ${propertyName} from ${path.relative(ROOT, filePath)}.`);
  return match[1];
}

function getConfigs() {
  const firebaseFile = path.join(ROOT, 'js', 'firebase-config.js');
  const supabaseFile = path.join(ROOT, 'js', 'supabase-config.js');
  return {
    firebaseDatabaseUrl: readConfigValue(firebaseFile, 'databaseURL').replace(/\/+$/, ''),
    firebaseStorageBucket: readConfigValue(firebaseFile, 'storageBucket'),
    firebaseProjectId: readConfigValue(firebaseFile, 'projectId'),
    supabaseUrl: readConfigValue(supabaseFile, 'url').replace(/\/+$/, ''),
    supabaseSecretKey: process.env.SUPABASE_SECRET_KEY
  };
}

function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  return fetch(url, { ...options, signal: controller.signal }).finally(() => clearTimeout(timeout));
}

async function readFirebaseNode(databaseUrl, nodeName) {
  const response = await fetchWithTimeout(`${databaseUrl}/${nodeName}.json`);
  if (!response.ok) {
    throw new Error(`Firebase read failed for ${nodeName} (${response.status}).`);
  }
  const value = await response.json();
  return value && typeof value === 'object' ? value : {};
}

function asIsoDate(value) {
  if (value === undefined || value === null || value === '') return null;
  let date;
  if (typeof value === 'number' || /^\d+$/.test(String(value))) {
    let milliseconds = Number(value);
    if (milliseconds > 0 && milliseconds < 100000000000) milliseconds *= 1000;
    date = new Date(milliseconds);
  } else {
    date = new Date(value);
  }
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function sourceId(record, key) {
  const id = record && record.id !== undefined && record.id !== null ? record.id : key;
  const value = String(id || '').trim();
  if (!value) throw new Error(`A Firebase record has no ID (node key: ${key}).`);
  return value;
}

function firstValue(record, ...keys) {
  for (const key of keys) {
    const value = record && record[key];
    if (value !== undefined && value !== null && value !== '') return value;
  }
  return null;
}

function safeTextField(record, keys, maxLength, id) {
  for (const key of keys) {
    const value = record && record[key];
    if (value === undefined || value === null || value === '') continue;
    if (typeof value !== 'string') return String(value).slice(0, maxLength);
    if (/^data:[^,]*;base64,/i.test(value)) {
      console.warn(`[Migration] Omitted inline base64 field "${key}" for book ${id} (${Buffer.byteLength(value)} bytes).`);
      continue;
    }
    if (value.length > maxLength) {
      console.warn(`[Migration] Truncated oversized field "${key}" for book ${id} (${value.length} characters; limit ${maxLength}).`);
      return value.slice(0, maxLength);
    }
    return value;
  }
  return null;
}

function isFirebaseStorageUrl(value, bucket, projectId) {
  try {
    const url = new URL(value);
    if (url.hostname === 'firebasestorage.googleapis.com') {
      return url.pathname.startsWith(`/v0/b/${bucket}/o/`) ||
        url.pathname.startsWith(`/v0/b/${projectId}.appspot.com/o/`);
    }
    return url.hostname === 'storage.googleapis.com' &&
      (url.pathname.startsWith(`/${bucket}/`) ||
       url.pathname.startsWith(`/${projectId}.appspot.com/`));
  } catch {
    return false;
  }
}

function firebaseObjectName(value, bucket) {
  const url = new URL(value);
  if (url.hostname === 'firebasestorage.googleapis.com') {
    const objectMarker = '/o/';
    const markerIndex = url.pathname.indexOf(objectMarker);
    if (markerIndex < 0) return '';
    return decodeURIComponent(url.pathname.slice(markerIndex + objectMarker.length));
  }
  const prefix = `/${bucket}/`;
  return url.pathname.startsWith(prefix)
    ? decodeURIComponent(url.pathname.slice(prefix.length))
    : '';
}

function safeFileName(value, fallback) {
  const baseName = path.posix.basename(String(value || '').replace(/\\/g, '/'));
  const safe = baseName
    .replace(/[\u0000-\u001f<>:"/\\|?*#%]/g, '_')
    .replace(/^\.+/, '')
    .trim();
  return safe || fallback;
}

function encodedStoragePath(objectPath) {
  return objectPath.split('/').map(encodeURIComponent).join('/');
}

function getPublicStorageUrl(configs, bucket, objectPath) {
  return `${configs.supabaseUrl}/storage/v1/object/public/${bucket}/${encodedStoragePath(objectPath)}`;
}

async function uploadStorageObject(bucket, objectPath, contentType, body, configs, context) {
  const storageUrl = `${configs.supabaseUrl}/storage/v1/object/${bucket}/${encodedStoragePath(objectPath)}`;
  const uploadResponse = await fetchWithTimeout(storageUrl, {
    method: 'POST',
    headers: {
      apikey: configs.supabaseSecretKey,
      Authorization: `Bearer ${configs.supabaseSecretKey}`,
      'Content-Type': contentType,
      'x-upsert': 'true'
    },
    body
  });
  if (!uploadResponse.ok) {
    throw new Error(`Supabase Storage upload failed for ${context} (${uploadResponse.status}).`);
  }
  return getPublicStorageUrl(configs, bucket, objectPath);
}

async function copyFirebaseMedia(value, bucket, entity, id, configs) {
  if (typeof value !== 'string') return value;

  const inlineMatch = value.match(/^data:([^;,]+);base64,([\s\S]*)$/i);
  if (inlineMatch) {
    const contentType = inlineMatch[1].toLowerCase();
    const allowedTypes = {
      images: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
      pdfs: ['application/pdf']
    };
    if (!allowedTypes[bucket]?.includes(contentType)) {
      throw new Error(`Inline media for ${entity} ${id} has unsupported type "${contentType}" for bucket ${bucket}.`);
    }
    const encoded = inlineMatch[2];
    const estimatedBytes = Math.floor(encoded.length * 3 / 4);
    if (estimatedBytes > MAX_INLINE_MEDIA_BYTES) {
      throw new Error(`Inline media for ${entity} ${id} is above the ${MAX_INLINE_MEDIA_BYTES}-byte safety limit.`);
    }
    const file = Buffer.from(encoded, 'base64');
    const extension = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif', 'application/pdf': 'pdf' }[contentType];
    const hash = crypto.createHash('sha256').update(file).digest('hex');
    const objectPath = `firebase-import/inline/${hash}.${extension}`;
    if (DRY_RUN) {
      console.log(`[Dry run] Would upload inline ${contentType} for ${entity} ${id} (${file.length} bytes).`);
      return `dry-run://${bucket}/${hash}.${extension}`;
    }
    return uploadStorageObject(bucket, objectPath, contentType, file, configs, `${entity} ${id}`);
  }

  if (!isFirebaseStorageUrl(value, configs.firebaseStorageBucket, configs.firebaseProjectId)) return value;
  if (DRY_RUN) return value;

  const objectName = firebaseObjectName(value, configs.firebaseStorageBucket);
  const originalName = safeFileName(objectName, `${entity}-file`);
  const idHash = crypto.createHash('sha256').update(id).digest('hex').slice(0, 24);
  const destinationPath = `firebase-import/${entity}/${idHash}/${originalName}`;
  const sourceResponse = await fetchWithTimeout(value);
  if (!sourceResponse.ok) {
    throw new Error(`Firebase Storage download failed for ${entity} ${id} (${sourceResponse.status}).`);
  }

  const contentType = sourceResponse.headers.get('content-type') || 'application/octet-stream';
  const file = Buffer.from(await sourceResponse.arrayBuffer());
  return uploadStorageObject(bucket, destinationPath, contentType, file, configs, `${entity} ${id}`);
}

async function mapPosts(data, configs) {
  const rows = [];
  for (const [key, record] of Object.entries(data)) {
    if (!record || typeof record !== 'object') continue;
    const id = sourceId(record, key);
    const titleAr = firstValue(record, 'titleAr', 'title_ar', 'title', 'titleEn', 'title_en') || '';
    const titleEn = firstValue(record, 'titleEn', 'title_en', 'title') || null;
    if (!titleAr) throw new Error(`Post ${id} has no Arabic title.`);

    const image = firstValue(record, 'img', 'imageUrl', 'image_url');
    const row = {
      id,
      title_ar: String(titleAr),
      title_en: titleEn ? String(titleEn) : null,
      slug: firstValue(record, 'slug'),
      category: firstValue(record, 'category') || 'history',
      excerpt_ar: firstValue(record, 'excerptAr', 'excerpt_ar', 'excerpt'),
      excerpt_en: firstValue(record, 'excerptEn', 'excerpt_en', 'excerpt'),
      body_ar: firstValue(record, 'contentAr', 'body_ar', 'bodyAr'),
      body_en: firstValue(record, 'contentEn', 'body_en', 'bodyEn'),
      image_url: await copyFirebaseMedia(image, 'images', 'posts', id, configs),
      author: firstValue(record, 'authorAr', 'author', 'authorEn')
    };
    const publishedAt = asIsoDate(firstValue(record, 'published_at', 'publishedAt', 'date', 'createdAt', 'created_at'));
    if (publishedAt) row.published_at = publishedAt;
    rows.push(row);
  }
  return rows;
}

async function mapBooks(data, configs) {
  const rows = [];
  for (const [key, record] of Object.entries(data)) {
    if (!record || typeof record !== 'object') continue;
    const id = sourceId(record, key);
    const titleAr = safeTextField(record, ['titleAr', 'title_ar', 'title', 'titleEn', 'title_en'], 2000, id);
    if (!titleAr) throw new Error(`Book ${id} has no Arabic title.`);

    const cover = firstValue(record, 'img', 'coverUrl', 'cover_url', 'imageUrl');
    const pdf = firstValue(record, 'pdfUrl', 'pdf_url');
    const row = {
      id,
      title_ar: titleAr,
      title_en: safeTextField(record, ['titleEn', 'title_en', 'title'], 2000, id),
      author: safeTextField(record, ['authorAr', 'author', 'authorEn'], 2000, id),
      description: safeTextField(record, ['description', 'excerptAr', 'excerpt_ar', 'excerptEn', 'excerpt_en'], MAX_BOOK_TEXT_LENGTH, id),
      cover_url: await copyFirebaseMedia(cover, 'images', 'books', id, configs),
      pdf_url: await copyFirebaseMedia(pdf, 'pdfs', 'books', id, configs),
      category: safeTextField(record, ['category'], 200, id) || 'history'
    };
    const publishedAt = asIsoDate(firstValue(record, 'published_at', 'publishedAt', 'date', 'createdAt', 'created_at'));
    if (publishedAt) row.published_at = publishedAt;
    const rowBytes = Buffer.byteLength(JSON.stringify(row));
    if (rowBytes > MAX_BOOK_ROW_BYTES) {
      throw new Error(`Book ${id} maps to ${rowBytes} bytes, above the ${MAX_BOOK_ROW_BYTES}-byte safety limit.`);
    }
    if (DRY_RUN) {
      const descriptionBytes = Buffer.byteLength(row.description || '');
      console.log(`[Dry run] Book ${id}: ${rowBytes} bytes total; description ${descriptionBytes} bytes.`);
    }
    rows.push(row);
  }
  return rows;
}

async function upsertRows(table, rows, configs, oneAtATime = false) {
  if (!rows.length) return;
  const endpoint = new URL(`${configs.supabaseUrl}/rest/v1/${table}`);
  endpoint.searchParams.set('on_conflict', 'id');
  const batches = oneAtATime ? rows.map(row => [row]) : [rows];
  for (const batch of batches) {
    const row = batch[0];
    let response;
    try {
      response = await fetchWithTimeout(endpoint, {
        method: 'POST',
        headers: {
          apikey: configs.supabaseSecretKey,
          Authorization: `Bearer ${configs.supabaseSecretKey}`,
          'Content-Type': 'application/json',
          Prefer: 'resolution=merge-duplicates,return=minimal'
        },
        body: JSON.stringify(batch)
      });
    } catch (error) {
      const idDetail = oneAtATime ? ` for ${table} id ${row.id}` : '';
      throw new Error(`Supabase ${table} upsert request failed${idDetail}: ${error.message}`);
    }
    if (!response.ok) {
      const details = (await response.text()).slice(0, 1000);
      const idDetail = oneAtATime ? ` for ${table} id ${row.id}` : '';
      throw new Error(`Supabase ${table} upsert failed${idDetail} (${response.status}): ${details}`);
    }
  }
}

async function main() {
  loadDotEnv();
  const configs = getConfigs();
  if (!DRY_RUN && !configs.supabaseSecretKey) {
    throw new Error('SUPABASE_SECRET_KEY is missing. Add it to the local .env file.');
  }

  const [firebasePosts, firebaseBooks] = await Promise.all([
    readFirebaseNode(configs.firebaseDatabaseUrl, 'blogPosts'),
    readFirebaseNode(configs.firebaseDatabaseUrl, 'publishedBooks')
  ]);
  const [posts, books] = await Promise.all([
    mapPosts(firebasePosts, configs),
    mapBooks(firebaseBooks, configs)
  ]);

  if (DRY_RUN) {
    console.log(`Dry run: found ${posts.length} post(s) and ${books.length} book(s); no files or database rows were written.`);
    return;
  }

  await upsertRows('posts', posts, configs);
  await upsertRows('books', books, configs, true);
  console.log(`Imported ${posts.length} post(s) and ${books.length} book(s) into Supabase.`);
}

main().catch(error => {
  console.error(`Migration failed: ${error.message}`);
  process.exitCode = 1;
});
