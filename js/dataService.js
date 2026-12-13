// Public read-only data access. Supabase is optional; built-in and cached content
// remains available when the CDN or project cannot be reached.
const DataService = (() => {
  const SUPABASE_CDN_URL = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.57.4/+esm';
  const BOOKS_CACHE_KEY = 'rahala_published_books_cache';
  const FAS_CACHE_KEY = 'rahala_fas_articles_cache';
  const FB_PUBLISHED_CACHE_KEY = 'rahala_fb_published_articles_cache';
  const REQUEST_TIMEOUT_MS = 10000;

  let supabase = null;
  let readySettled = false;
  let resolveReady;
  const readyPromise = new Promise(resolve => { resolveReady = resolve; });

  function settleReady(isReady) {
    if (readySettled) return;
    readySettled = true;
    resolveReady(isReady);
  }

  function ready() {
    return readyPromise;
  }

  function onReady(callback) {
    readyPromise.then(callback);
  }

  function isReady() {
    return supabase !== null;
  }

  function isDbReady() {
    return isReady();
  }

  function withTimeout(promise, milliseconds) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(`Request timed out after ${milliseconds}ms.`)), milliseconds);
      Promise.resolve(promise).then(
        value => { clearTimeout(timer); resolve(value); },
        error => { clearTimeout(timer); reject(error); }
      );
    });
  }

  function readCache(key) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(value) ? value : [];
    } catch {
      return [];
    }
  }

  function writeCache(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn('[DataService] Could not update local cache:', error.message);
    }
  }

  function saveBookCache(books) {
    writeCache(BOOKS_CACHE_KEY, books);
  }

  function saveFasCache(posts) {
    writeCache(FAS_CACHE_KEY, posts);
  }

  async function getRows(table, orderColumn, ascending = false) {
    if (!await ready()) return null;
    let query = supabase.from(table).select('*');
    if (orderColumn) query = query.order(orderColumn, { ascending });
    const result = await withTimeout(query, REQUEST_TIMEOUT_MS);
    if (result.error) throw result.error;
    return Array.isArray(result.data) ? result.data : [];
  }

  function toDateParts(value) {
    if (!value) return { date: '', timestamp: 0 };
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return { date: '', timestamp: 0 };
    return { date: date.toISOString().slice(0, 10), timestamp: date.getTime() };
  }

  function mapBook(row) {
    const { date, timestamp } = toDateParts(row.published_at);
    const description = row.description || '';
    return {
      id: String(row.id),
      category: row.category || 'history',
      date,
      publishedAt: timestamp,
      published: true,
      author: row.author || '',
      authorAr: row.author || '',
      authorEn: row.author || '',
      titleAr: row.title_ar || '',
      titleEn: row.title_en || row.title_ar || '',
      excerptAr: description,
      excerptEn: description,
      contentAr: description,
      contentEn: description,
      img: row.cover_url || 'images/logo.jpg',
      pdfUrl: row.pdf_url || ''
    };
  }

  function mapPost(row) {
    const { date, timestamp } = toDateParts(row.published_at);
    return {
      id: String(row.id),
      category: row.category || 'ancient',
      date,
      publishedAt: timestamp,
      authorAr: row.author || 'رحّالة عبر التاريخ',
      authorEn: row.author || 'Rahala Through History',
      readTimeAr: '4 دقائق قراءة',
      readTimeEn: '4 min read',
      img: row.image_url || 'images/logo.jpg',
      titleAr: row.title_ar || '',
      titleEn: row.title_en || row.title_ar || '',
      excerptAr: row.excerpt_ar || '',
      excerptEn: row.excerpt_en || row.excerpt_ar || '',
      contentAr: row.body_ar || row.excerpt_ar || '',
      contentEn: row.body_en || row.excerpt_en || row.body_ar || '',
      source: 'supabase'
    };
  }

  async function getPublishedBooks() {
    try {
      const rows = await getRows('books', 'published_at');
      if (rows === null) return readCache(BOOKS_CACHE_KEY);
      const books = rows.map(mapBook);
      saveBookCache(books);
      return books;
    } catch (error) {
      console.warn('[DataService] Books read failed; using cached books:', error.message);
      return readCache(BOOKS_CACHE_KEY);
    }
  }

  async function getFasArticles() {
    try {
      const rows = await getRows('posts', 'published_at');
      if (rows === null) return readCache(FAS_CACHE_KEY);
      const posts = rows.map(mapPost);
      saveFasCache(posts);
      return posts;
    } catch (error) {
      console.warn('[DataService] Posts read failed; using cached posts:', error.message);
      return readCache(FAS_CACHE_KEY);
    }
  }

  async function getPublishedFbArticles() {
    if (!await ready()) return readCache(FB_PUBLISHED_CACHE_KEY);
    return [];
  }

  async function getTickerItems() {
    try {
      const rows = await getRows('ticker_items', 'sort_order', true);
      if (rows === null || rows.length === 0) return null;
      return rows.map(row => ({
        id: String(row.id),
        textAr: row.text_ar || '',
        textEn: row.text_en || row.text_ar || '',
        link: row.link || '',
        badgeAr: '',
        badgeEn: '',
        badgeType: '',
        enabled: row.active === true
      }));
    } catch (error) {
      console.warn('[DataService] Ticker read failed; using built-in ticker:', error.message);
      return null;
    }
  }

  async function getSiteSettings() {
    const settings = { translations: {}, destinations: {}, images: {}, sectionVisibility: {} };
    try {
      const rows = await getRows('site_settings', 'key', true);
      if (!rows) return settings;

      rows.forEach(row => {
        const value = row.value;
        if (row.key === 'logo_image' && typeof value === 'string') settings.images.logo = value;
        else if (row.key === 'hero_image' && typeof value === 'string') settings.images.hero = value;
        else if (row.key === 'cta_image' && typeof value === 'string') settings.images.cta = value;
        else if (row.key === 'whatsapp_number' && typeof value === 'string') settings.whatsappNumber = value;
        else if (row.key === 'section_visibility' && value && typeof value === 'object') settings.sectionVisibility = value;
        else if (row.key === 'translations' && value && typeof value === 'object') settings.translations = value;
        else if (row.key === 'destinations' && value && typeof value === 'object') settings.destinations = value;
        else if (row.key === 'images' && value && typeof value === 'object') {
          settings.images = { ...settings.images, ...value };
        }
      });
    } catch (error) {
      console.warn('[DataService] Site settings read failed:', error.message);
    }
    return settings;
  }

  async function getDestinations() {
    try {
      const rows = await getRows('destinations', 'created_at', true);
      if (rows === null || rows.length === 0) return null;
      return rows.reduce((destinations, row) => {
        const highlights = Array.isArray(row.highlights) ? row.highlights : [];
        destinations[row.id] = {
          titleAr: row.title_ar || '',
          titleEn: row.title_en || '',
          descAr: row.description_ar || '',
          descEn: row.description_en || '',
          tagAr: row.tag_ar || '',
          tagEn: row.tag_en || '',
          img: row.image_url || '',
          highlightsAr: highlights,
          highlightsEn: highlights
        };
        return destinations;
      }, {});
    } catch (error) {
      console.warn('[DataService] Destinations read failed:', error.message);
      return null;
    }
  }

  async function getTrips() {
    try {
      const rows = await getRows('trips', 'published_at');
      if (!rows) return null;
      return rows.map(row => {
        const { date, timestamp } = toDateParts(row.published_at);
        return {
          id: String(row.id),
          titleAr: row.title_ar || '',
          titleEn: row.title_en || row.title_ar || '',
          descAr: row.description_ar || '',
          descEn: row.description_en || row.description_ar || '',
          tagAr: row.tag_ar || '',
          tagEn: row.tag_en || row.tag_ar || '',
          img: row.image_url || '',
          date,
          publishedAt: timestamp,
          highlights: Array.isArray(row.highlights) ? row.highlights : []
        };
      });
    } catch (error) {
      console.warn('[DataService] Trips read failed:', error.message);
      return null;
    }
  }

  async function getAds() {
    try {
      const rows = await getRows('ads', 'created_at');
      if (rows === null) return null;
      return rows;
    } catch (error) {
      console.warn('[DataService] Ads read failed; using built-in ad:', error.message);
      return null;
    }
  }

  async function getFacebookPosts() {
    return null;
  }

  async function getFbImportMeta() {
    return null;
  }

  async function isBookPublished(bookId) {
    const books = await getPublishedBooks();
    return books.some(book => book.id === String(bookId));
  }

  function removedPublicWrite() {
    throw new Error('Public writes are unavailable. Use the authenticated admin panel.');
  }

  async function publishBook() { return removedPublicWrite(); }
  async function unpublishBook() { return removedPublicWrite(); }
  async function setFbPostStatus() { return removedPublicWrite(); }
  async function updateFbImportedRecord() { return removedPublicWrite(); }

  async function initialize() {
    try {
      const config = window.RAHALA_SUPABASE_CONFIG;
      if (!config || !config.url || !config.anonKey) {
        settleReady(false);
        return;
      }
      const { createClient } = await import(SUPABASE_CDN_URL);
      supabase = createClient(config.url, config.anonKey, {
        auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
      });
      settleReady(true);
    } catch (error) {
      console.warn('[DataService] Supabase unavailable; using built-in content:', error.message);
      settleReady(false);
    }
  }

  initialize();

  return {
    isReady,
    isDbReady,
    ready,
    onReady,
    getPublishedBooks,
    publishBook,
    unpublishBook,
    isBookPublished,
    getFacebookPosts,
    getFbImportMeta,
    setFbPostStatus,
    updateFbImportedRecord,
    getPublishedFbArticles,
    getFasArticles,
    getTickerItems,
    getSiteSettings,
    getDestinations,
    getTrips,
    getAds
  };
})();
