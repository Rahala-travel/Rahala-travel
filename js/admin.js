const SUPABASE_CDN_URL = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.57.4/+esm';
const VIDEO_MAX_BYTES = 40 * 1024 * 1024;
const VIDEO_MAX_SECONDS = 30;

const resourceDefinitions = {
  posts: {
    table: 'posts',
    label: 'المقالات',
    singular: 'مقال',
    primary: 'title_ar',
    secondary: 'excerpt_ar',
    image: 'image_url',
    date: 'published_at',
    fields: [
      { name: 'title_ar', label: 'العنوان بالعربية', required: true },
      { name: 'title_en', label: 'العنوان بالإنجليزية' },
      { name: 'slug', label: 'الرابط المختصر', direction: 'ltr' },
      { name: 'category', label: 'التصنيف', required: true },
      { name: 'excerpt_ar', label: 'المقدمة بالعربية', type: 'textarea' },
      { name: 'excerpt_en', label: 'المقدمة بالإنجليزية', type: 'textarea', direction: 'ltr' },
      { name: 'body_ar', label: 'المحتوى بالعربية', type: 'textarea', wide: true },
      { name: 'body_en', label: 'المحتوى بالإنجليزية', type: 'textarea', wide: true, direction: 'ltr' },
      { name: 'image_url', label: 'رابط صورة المقال', upload: 'image' },
      { name: 'author', label: 'الكاتب' },
      { name: 'published_at', label: 'تاريخ النشر', type: 'datetime', required: true }
    ]
  },
  books: {
    table: 'books',
    label: 'الكتب',
    singular: 'كتاب',
    primary: 'title_ar',
    secondary: 'author',
    image: 'cover_url',
    date: 'published_at',
    fields: [
      { name: 'title_ar', label: 'العنوان بالعربية', required: true },
      { name: 'title_en', label: 'العنوان بالإنجليزية' },
      { name: 'author', label: 'المؤلف' },
      { name: 'description', label: 'الوصف', type: 'textarea', wide: true },
      { name: 'cover_url', label: 'رابط الغلاف', upload: 'image' },
      { name: 'pdf_url', label: 'رابط ملف PDF', upload: 'pdf' },
      { name: 'category', label: 'التصنيف' },
      { name: 'published_at', label: 'تاريخ النشر', type: 'datetime', required: true }
    ]
  },
  trips: {
    table: 'trips',
    label: 'الرحلات',
    singular: 'رحلة',
    primary: 'title_ar',
    secondary: 'description_ar',
    image: 'image_url',
    date: 'published_at',
    fields: [
      { name: 'title_ar', label: 'العنوان بالعربية', required: true },
      { name: 'title_en', label: 'العنوان بالإنجليزية' },
      { name: 'description_ar', label: 'الوصف بالعربية', type: 'textarea' },
      { name: 'description_en', label: 'الوصف بالإنجليزية', type: 'textarea', direction: 'ltr' },
      { name: 'tag_ar', label: 'التصنيف بالعربية' },
      { name: 'tag_en', label: 'التصنيف بالإنجليزية', direction: 'ltr' },
      { name: 'image_url', label: 'رابط الصورة', upload: 'image' },
      { name: 'highlights', label: 'النقاط البارزة (JSON)', type: 'json', wide: true },
      { name: 'published_at', label: 'تاريخ النشر', type: 'datetime', required: true }
    ]
  },
  destinations: {
    table: 'destinations',
    label: 'الوجهات',
    singular: 'وجهة',
    primary: 'title_ar',
    secondary: 'description_ar',
    image: 'image_url',
    fields: [
      { name: 'id', label: 'معرّف الوجهة (يطابق data-dest-id)', required: true },
      { name: 'title_ar', label: 'العنوان بالعربية', required: true },
      { name: 'title_en', label: 'العنوان بالإنجليزية' },
      { name: 'description_ar', label: 'الوصف بالعربية', type: 'textarea' },
      { name: 'description_en', label: 'الوصف بالإنجليزية', type: 'textarea', direction: 'ltr' },
      { name: 'tag_ar', label: 'التصنيف بالعربية' },
      { name: 'tag_en', label: 'التصنيف بالإنجليزية', direction: 'ltr' },
      { name: 'image_url', label: 'رابط الصورة', upload: 'image' },
      { name: 'highlights', label: 'النقاط البارزة (JSON)', type: 'json', wide: true }
    ]
  },
  ticker: {
    table: 'ticker_items',
    label: 'شريط الأخبار',
    singular: 'خبر',
    primary: 'text_ar',
    secondary: 'text_en',
    orderColumn: 'sort_order',
    activeColumn: 'active',
    fields: [
      { name: 'text_ar', label: 'النص بالعربية', required: true },
      { name: 'text_en', label: 'النص بالإنجليزية' },
      { name: 'link', label: 'الرابط', direction: 'ltr' },
      { name: 'sort_order', label: 'ترتيب العرض', type: 'number', required: true },
      { name: 'active', label: 'نشط', type: 'checkbox' }
    ]
  },
  ads: {
    table: 'ads',
    label: 'الإعلانات',
    singular: 'إعلان',
    primary: 'type',
    secondary: 'media_url',
    image: 'media_url',
    activeColumn: 'active',
    fields: [
      { name: 'type', label: 'نوع الإعلان', type: 'select', required: true, options: [['video', 'فيديو MP4'], ['image', 'صورة']] },
      { name: 'media_url', label: 'ملف أو رابط الإعلان', upload: 'ad-media' },
      { name: 'skip_after_seconds', label: 'ثواني قبل إتاحة التخطي', type: 'number', required: true, min: 0 },
      { name: 'active', label: 'نشط', type: 'checkbox' },
      { name: 'link', label: 'رابط عند النقر', direction: 'ltr' }
    ]
  }
};

const settingOptions = [
  ['logo_image', 'صورة الشعار'],
  ['hero_image', 'صورة الواجهة الرئيسية'],
  ['cta_image', 'صورة الدعوة لاتخاذ إجراء'],
  ['whatsapp_number', 'رقم واتساب'],
  ['section_visibility', 'ظهور أقسام الموقع']
];

const sectionVisibilityOptions = [
  ['hero', 'الواجهة الرئيسية'],
  ['about', 'من نحن'],
  ['services', 'الخدمات'],
  ['destinations', 'الوجهات'],
  ['experiences', 'التجارب'],
  ['blog', 'المقالات'],
  ['book-blog', 'الكتب'],
  ['latest-posts', 'أحدث المقالات'],
  ['why-us', 'لماذا رحّالة'],
  ['timeline', 'المسيرة'],
  ['contact', 'تواصل معنا']
];

const sectionLabels = {
  overview: 'نظرة عامة',
  posts: 'المقالات',
  books: 'الكتب',
  trips: 'الرحلات',
  destinations: 'الوجهات',
  ticker: 'شريط الأخبار',
  ads: 'الإعلانات',
  settings: 'إعدادات الموقع'
};

const loginScreen = document.getElementById('login-screen');
const loginForm = document.getElementById('login-form');
const loginError = document.getElementById('login-error');
const setupMessage = document.getElementById('setup-message');
const loginSubmit = document.getElementById('login-submit');
const adminApp = document.getElementById('admin-app');
const sectionContent = document.getElementById('section-content');
const pageTitle = document.getElementById('page-title');
const dialog = document.getElementById('record-dialog');
const recordForm = document.getElementById('record-form');
const dialogFields = document.getElementById('dialog-fields');
const toast = document.getElementById('admin-toast');
const videoMetadata = document.getElementById('video-metadata');

let supabaseClient = null;
let currentUser = null;
let activeSection = 'overview';
let activeRows = [];
let editingRecord = null;
let toastTimer = 0;

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>'"]/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  })[character]);
}

function safeMediaUrl(value) {
  try {
    const url = new URL(value);
    return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
  } catch {
    return '';
  }
}

function showToast(message, isError = false) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.toggle('is-error', isError);
  toast.classList.add('is-visible');
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 4200);
}

function showLoginError(message) {
  loginError.textContent = message;
  loginError.hidden = !message;
}

function showSetupError(message) {
  setupMessage.textContent = message;
  setupMessage.hidden = false;
  loginSubmit.disabled = true;
}

function localDateTimeValue(value) {
  const date = value ? new Date(value) : new Date();
  if (Number.isNaN(date.getTime())) return '';
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 16);
}

function displayDate(value) {
  if (!value) return '';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '' : date.toLocaleString('ar-EG');
}

function displayValue(value) {
  if (value === null || value === undefined || value === '') return '—';
  return typeof value === 'object' ? JSON.stringify(value) : String(value);
}

async function signOutUnauthorized(message) {
  try {
    const { error } = await supabaseClient.auth.signOut();
    if (error) showToast(`تعذر إنهاء الجلسة: ${error.message}`, true);
  } catch (error) {
    showToast(`تعذر إنهاء الجلسة: ${error.message}`, true);
  }
  currentUser = null;
  adminApp.hidden = true;
  loginScreen.hidden = false;
  showLoginError(message);
}

async function authorizeSession(session) {
  let result;
  try {
    result = await supabaseClient
      .from('admin_users')
      .select('user_id, is_active')
      .eq('user_id', session.user.id)
      .maybeSingle();
  } catch (error) {
    await signOutUnauthorized(`تعذر التحقق من صلاحيات الإدارة: ${error.message}`);
    return false;
  }
  const { data, error } = result;

  if (error) {
    await signOutUnauthorized(`تعذر التحقق من صلاحيات الإدارة: ${error.message}`);
    return false;
  }
  if (!data || !data.is_active) {
    await signOutUnauthorized('هذا الحساب غير مسجل كمدير نشط. تم تسجيل خروجك.');
    return false;
  }

  currentUser = session.user;
  loginScreen.hidden = true;
  adminApp.hidden = false;
  document.getElementById('user-email').textContent = currentUser.email || '';
  showLoginError('');
  await loadSection(activeSection);
  return true;
}

async function initializeSupabase() {
  const config = window.RAHALA_SUPABASE_CONFIG;
  if (!config || !config.url || config.url === 'SUPABASE_URL' ||
      !config.anonKey || config.anonKey === 'SUPABASE_ANON_KEY') {
    showSetupError('أضف رابط مشروع Supabase ومفتاح anon العام في js/supabase-config.js.');
    return;
  }

  try {
    const parsedUrl = new URL(config.url);
    if (!['https:', 'http:'].includes(parsedUrl.protocol)) throw new Error('Invalid URL protocol');
  } catch {
    showSetupError('رابط Supabase غير صالح. راجع js/supabase-config.js.');
    return;
  }

  let createClient;
  try {
    ({ createClient } = await import(SUPABASE_CDN_URL));
  } catch (error) {
    showSetupError(`تعذر تحميل مكتبة Supabase: ${error.message}`);
    return;
  }

  try {
    supabaseClient = createClient(config.url, config.anonKey, {
      auth: { autoRefreshToken: true, detectSessionInUrl: true, persistSession: true }
    });

    const { data, error } = await supabaseClient.auth.getSession();
    if (error) {
      showSetupError(`تعذر استعادة جلسة الدخول: ${error.message}`);
      return;
    }
    if (data.session) await authorizeSession(data.session);
  } catch (error) {
    showSetupError(`تعذر الاتصال بـ Supabase: ${error.message}`);
  }
}

function formatFieldValue(field, value, editing) {
  if (field.type === 'datetime') return localDateTimeValue(value);
  if (field.type === 'json') return escapeHtml(JSON.stringify(value ?? [], null, 2));
  if (field.type === 'checkbox') return value ? 'checked' : '';
  return escapeHtml(value ?? '');
}

function renderField(field, value, editing) {
  const fieldId = `field-${field.name}`;
  const required = field.required ? 'required' : '';
  const wide = field.wide || field.type === 'textarea' || field.type === 'json' ? ' admin-form-field--wide' : '';
  const direction = field.direction ? ` dir="${field.direction}"` : '';
  const readonly = (field.name === 'id' && editing) || field.upload === 'ad-media' ? 'readonly' : '';
  let control;

  if (field.type === 'checkbox') {
    control = `<label class="admin-toggle-field"><input id="${fieldId}" name="${field.name}" type="checkbox" ${formatFieldValue(field, value, editing)}><span>${escapeHtml(field.label)}</span></label>`;
    return `<div class="admin-form-field${wide}">${control}</div>`;
  }

  if (field.type === 'select') {
    const options = field.options.map(([optionValue, label]) =>
      `<option value="${escapeHtml(optionValue)}" ${value === optionValue ? 'selected' : ''}>${escapeHtml(label)}</option>`
    ).join('');
    control = `<select class="form-select" id="${fieldId}" name="${field.name}" ${required}>${options}</select>`;
  } else if (field.type === 'textarea' || field.type === 'json') {
    control = `<textarea id="${fieldId}" name="${field.name}" ${direction} ${required}>${formatFieldValue(field, value, editing)}</textarea>`;
  } else {
    const inputType = field.type === 'number' ? 'number' : field.type === 'datetime' ? 'datetime-local' : 'text';
    const min = field.min !== undefined ? ` min="${field.min}"` : '';
    control = `<input class="form-input" id="${fieldId}" name="${field.name}" type="${inputType}" value="${formatFieldValue(field, value, editing)}" ${direction} ${min} ${required} ${readonly}>`;
  }

  let uploadControl = '';
  if (field.upload) {
    const accept = field.upload === 'image' ? 'image/jpeg,image/png,image/webp,image/gif'
      : field.upload === 'pdf' ? 'application/pdf,.pdf'
        : 'video/mp4,image/jpeg,image/png,image/webp,image/gif';
    uploadControl = `<div class="admin-upload-control">
      <label class="admin-secondary-button" for="upload-${field.name}">رفع ملف</label>
      <input id="upload-${field.name}" type="file" accept="${accept}" data-upload-for="${field.name}" data-upload-kind="${field.upload}">
      <span class="admin-upload-status" data-upload-status="${field.name}"></span>
    </div>`;
  }

  return `<div class="admin-form-field${wide}">
    <label class="form-label" for="${fieldId}">${escapeHtml(field.label)}</label>
    ${control}${uploadControl}
  </div>`;
}

function renderResourceForm(section, row) {
  const definition = resourceDefinitions[section];
  const initialValues = row || (section === 'ticker'
    ? { sort_order: activeRows.length, active: true }
    : section === 'ads' ? { type: 'video', skip_after_seconds: 5, active: true } : {});
  dialogFields.innerHTML = `<div class="admin-form-grid">${definition.fields
    .map(field => renderField(field, initialValues[field.name], Boolean(row))).join('')}</div>`;

  const mediaType = recordForm.elements.namedItem('type');
  if (mediaType) updateAdUploadAccept(mediaType.value);
}

function settingValueForForm(key, value) {
  if (key === 'section_visibility') {
    let visibility = value && typeof value === 'object' ? value : {};
    return `<fieldset class="admin-form-field admin-form-field--wide">
      <legend class="form-label">الأقسام الظاهرة</legend>
      <div class="admin-setting-visibility">
        ${sectionVisibilityOptions.map(([id, label]) => `<label class="admin-toggle-field">
          <input type="checkbox" name="visibility-${escapeHtml(id)}" ${visibility[id] !== false ? 'checked' : ''}>
          <span>${escapeHtml(label)}</span>
        </label>`).join('')}
      </div>
    </fieldset>`;
  }

  const imageKey = ['logo_image', 'hero_image', 'cta_image'].includes(key);
  const inputType = key === 'whatsapp_number' ? 'tel' : 'text';
  const label = settingOptions.find(option => option[0] === key)?.[1] || 'القيمة';
  const upload = imageKey ? `<div class="admin-upload-control">
    <label class="admin-secondary-button" for="setting-image-upload">رفع صورة</label>
    <input id="setting-image-upload" type="file" accept="image/jpeg,image/png,image/webp,image/gif" data-upload-for="value" data-upload-kind="image">
    <span class="admin-upload-status" data-upload-status="value"></span>
  </div>` : '';
  return `<div class="admin-form-field admin-form-field--wide">
    <label class="form-label" for="setting-value">${escapeHtml(label)}</label>
    <input class="form-input" id="setting-value" name="value" type="${inputType}" value="${escapeHtml(typeof value === 'string' ? value : '')}" ${key === 'whatsapp_number' ? 'dir="ltr"' : ''} required>
    ${upload}
  </div>`;
}

function renderSettingsForm(row) {
  const selectedKey = row?.key || settingOptions[0][0];
  const keyOptions = settingOptions.map(([key, label]) =>
    `<option value="${key}" ${selectedKey === key ? 'selected' : ''}>${label}</option>`
  ).join('');
  const keyControl = row
    ? `<input class="form-input" type="text" value="${escapeHtml(row.key)}" readonly><input type="hidden" name="key" value="${escapeHtml(row.key)}">`
    : `<select class="form-select" id="setting-key" name="key">${keyOptions}</select>`;
  dialogFields.innerHTML = `<div class="admin-form-grid">
    <div class="admin-form-field">
      <label class="form-label" for="setting-key">نوع الإعداد</label>
      ${keyControl}
    </div>
    <div id="setting-value-editor" class="admin-form-field admin-form-field--wide"></div>
  </div>`;
  renderSettingsValueEditor(selectedKey, row?.value);
}

function renderSettingsValueEditor(key, value) {
  const editor = document.getElementById('setting-value-editor');
  if (!editor) return;
  editor.innerHTML = settingValueForForm(key, value);
}

function openRecordForm(section, row = null) {
  editingRecord = row;
  recordForm.dataset.section = section;
  document.getElementById('dialog-title').textContent = row
    ? `تعديل ${section === 'settings' ? 'الإعداد' : resourceDefinitions[section].singular}`
    : `إضافة ${section === 'settings' ? 'إعداد' : resourceDefinitions[section].singular}`;
  document.getElementById('save-record').textContent = section === 'settings' ? 'حفظ الإعداد' : 'حفظ ونشر';

  if (section === 'settings') renderSettingsForm(row);
  else renderResourceForm(section, row);

  dialog.showModal();
}

function rowTitle(section, row) {
  if (section === 'settings') {
    return settingOptions.find(option => option[0] === row.key)?.[1] || row.key;
  }
  if (section === 'ads') return row.type === 'video' ? 'إعلان فيديو' : 'إعلان صورة';
  const definition = resourceDefinitions[section];
  return row[definition.primary] || row.title_en || row.id || 'بدون عنوان';
}

function rowSubtitle(section, row) {
  if (section === 'settings') return displayValue(row.value);
  const definition = resourceDefinitions[section];
  const value = definition.secondary ? row[definition.secondary] : '';
  return value || (row.published_at ? displayDate(row.published_at) : '');
}

function rowMeta(section, row) {
  const parts = [];
  if (section === 'ticker') parts.push(`الترتيب: ${row.sort_order ?? 0}`);
  if (section === 'ads') parts.push(row.type === 'video' ? 'فيديو' : 'صورة');
  if (row.published_at) parts.push(displayDate(row.published_at));
  if (row.active !== undefined) parts.push(row.active ? 'نشط' : 'غير نشط');
  return parts.filter(Boolean).map(part => `<span>${escapeHtml(part)}</span>`).join('');
}

function rowImage(section, row) {
  const definition = resourceDefinitions[section];
  if (!definition?.image) return '';
  if (section === 'ads' && row.type === 'video') return '<span class="admin-record__thumb"></span>';
  const url = safeMediaUrl(row[definition.image]);
  return url ? `<img class="admin-record__thumb" src="${escapeHtml(url)}" alt="" loading="lazy">` : '<span class="admin-record__thumb"></span>';
}

function renderRecordCard(section, row, index) {
  const id = escapeHtml(row.id ?? row.key);
  const activeColumn = resourceDefinitions[section]?.activeColumn;
  const activeAction = activeColumn
    ? `<button type="button" class="${row[activeColumn] ? 'is-active' : ''}" data-action="toggle" data-id="${id}" aria-label="${row[activeColumn] ? 'إيقاف' : 'تفعيل'}">${row[activeColumn] ? 'نشط' : 'متوقف'}</button>`
    : '';
  const orderActions = section === 'ticker'
    ? `<button type="button" data-action="move-up" data-index="${index}" aria-label="تحريك لأعلى">↑</button>
       <button type="button" data-action="move-down" data-index="${index}" aria-label="تحريك لأسفل">↓</button>`
    : '';
  return `<article class="admin-record">
    ${rowImage(section, row)}
    <div class="admin-record__copy">
      <span class="admin-record__type">${escapeHtml(sectionLabels[section])}</span>
      <h3>${escapeHtml(rowTitle(section, row))}</h3>
      <p>${escapeHtml(rowSubtitle(section, row))}</p>
      <div class="admin-record__meta">${rowMeta(section, row)}</div>
    </div>
    <div class="admin-record__actions">
      ${activeAction}${orderActions}
      <button type="button" data-action="edit" data-id="${id}">تعديل</button>
      <button type="button" class="is-danger" data-action="delete" data-id="${id}">حذف</button>
    </div>
  </article>`;
}

function renderRecordList(section, rows = activeRows) {
  const list = document.getElementById('record-list');
  if (!list) return;
  const query = (document.getElementById('record-search')?.value || '').trim().toLocaleLowerCase();
  const filtered = query
    ? rows.filter(row => JSON.stringify(row).toLocaleLowerCase().includes(query))
    : rows;
  list.innerHTML = filtered.length
    ? filtered.map((row, index) => renderRecordCard(section, row, rows.indexOf(row))).join('')
    : '<div class="admin-empty">لا توجد سجلات مطابقة.</div>';
}

async function loadResourceRows(section) {
  const definition = section === 'settings'
    ? { table: 'site_settings', label: 'إعدادات الموقع', orderColumn: 'key' }
    : resourceDefinitions[section];
  let query = supabaseClient.from(definition.table).select('*');
  if (definition.orderColumn) query = query.order(definition.orderColumn, { ascending: true });
  else if (section === 'settings') query = query.order('key', { ascending: true });
  else query = query.order('created_at', { ascending: false });

  let result;
  try {
    result = await query;
  } catch (error) {
    activeRows = [];
    renderRecordList(section, []);
    showToast(`تعذر تحميل ${definition.label}: ${error.message}`, true);
    return;
  }
  const { data, error } = result;
  if (error) {
    activeRows = [];
    renderRecordList(section, []);
    showToast(`تعذر تحميل ${definition.label}: ${error.message}`, true);
    return;
  }
  activeRows = data || [];
  renderRecordList(section);
}

async function renderResourceSection(section) {
  const definition = section === 'settings'
    ? { table: 'site_settings', label: 'إعدادات الموقع', singular: 'إعداد', orderColumn: 'key' }
    : resourceDefinitions[section];
  sectionContent.innerHTML = `<div class="admin-section-heading">
    <div><h2>${escapeHtml(definition.label)}</h2><p>التغييرات تحفظ وتُنشر فوراً.</p></div>
    <button class="btn btn--primary admin-add-btn" type="button" data-add-record>＋ إضافة</button>
  </div>
  <div class="admin-toolbar">
    <label class="admin-search"><span>⌕</span><input id="record-search" type="search" placeholder="ابحث في ${escapeHtml(definition.label)}..." aria-label="البحث"></label>
  </div>
  <div class="admin-card-list" id="record-list"><div class="admin-loading">جارٍ تحميل السجلات...</div></div>`;

  document.getElementById('record-search').addEventListener('input', () => renderRecordList(section));
  await loadResourceRows(section);
}

async function renderOverview() {
  const overviewResources = [
    ['posts', 'المقالات'], ['books', 'الكتب'], ['trips', 'الرحلات'],
    ['destinations', 'الوجهات'], ['ticker', 'أخبار الشريط'], ['ads', 'الإعلانات']
  ];
  sectionContent.innerHTML = `<div class="admin-stat-grid">
    ${overviewResources.map(([key, label]) => `<article class="admin-stat">
      <span>${label}</span><strong data-count="${key}">—</strong><small>سجل في قاعدة البيانات</small>
    </article>`).join('')}
  </div>
  <div class="admin-panel">
    <div class="admin-panel__heading"><h2>نشر مباشر</h2><span>LIVE PUBLISHING</span></div>
    <p class="admin-muted">أي إضافة أو تعديل تحفظ مباشرة في Supabase وتصبح متاحة وفق إعدادات النشر.</p>
  </div>`;

  let results;
  try {
    results = await Promise.all(overviewResources.map(async ([key]) => {
      const table = key === 'ticker' ? 'ticker_items' : resourceDefinitions[key].table;
      return { key, result: await supabaseClient.from(table).select('id', { count: 'exact', head: true }) };
    }));
  } catch (error) {
    showToast(`تعذر تحميل الإحصاءات: ${error.message}`, true);
    return;
  }
  const failures = [];
  results.forEach(({ key, result }) => {
    const count = document.querySelector(`[data-count="${key}"]`);
    if (result.error) {
      failures.push(result.error.message);
      count.textContent = '—';
    } else {
      count.textContent = String(result.count ?? 0);
    }
  });
  if (failures.length) showToast(`تعذر تحميل بعض الإحصاءات: ${failures.join('؛ ')}`, true);
}

async function loadSection(section) {
  activeSection = section;
  pageTitle.textContent = sectionLabels[section];
  document.querySelectorAll('[data-section]').forEach(button => {
    button.classList.toggle('is-active', button.dataset.section === section);
  });
  if (section === 'overview') await renderOverview();
  else await renderResourceSection(section);
}

function getResourceValue(field, form) {
  const element = form.elements.namedItem(field.name);
  if (!element) return undefined;
  if (field.type === 'checkbox') return element.checked;
  if (field.type === 'number') {
    if (element.value === '') return null;
    const number = Number(element.value);
    if (!Number.isFinite(number)) throw new Error(`أدخل قيمة رقمية صحيحة لحقل ${field.label}.`);
    return number;
  }
  if (field.type === 'json') {
    try {
      return JSON.parse(element.value);
    } catch {
      throw new Error(`صيغة JSON غير صحيحة في حقل ${field.label}.`);
    }
  }
  if (field.type === 'datetime') {
    if (!element.value) return new Date().toISOString();
    const date = new Date(element.value);
    if (Number.isNaN(date.getTime())) throw new Error('تاريخ النشر غير صالح.');
    return date.toISOString();
  }
  const value = element.value.trim();
  if (field.required && !value) throw new Error(`حقل ${field.label} مطلوب.`);
  return value || null;
}

function getSettingsValue(key, form) {
  if (key === 'section_visibility') {
    const savedValue = editingRecord?.key === key && editingRecord.value && typeof editingRecord.value === 'object'
      ? editingRecord.value
      : {};
    return {
      ...savedValue,
      ...Object.fromEntries(sectionVisibilityOptions.map(([id]) => [
        id,
        Boolean(form.elements.namedItem(`visibility-${id}`)?.checked)
      ]))
    };
  }
  const value = form.elements.namedItem('value')?.value.trim();
  if (!value) throw new Error('القيمة مطلوبة.');
  return value;
}

async function saveResource(section, form) {
  const definition = resourceDefinitions[section];
  const payload = {};
  for (const field of definition.fields) {
    if (field.name === 'id' && editingRecord) continue;
    payload[field.name] = getResourceValue(field, form);
  }

  if (section === 'ads' && !payload.media_url) {
    throw new Error('ارفع ملف الإعلان أو أدخل رابطه قبل الحفظ.');
  }
  if (definition.date && !editingRecord && !payload.published_at) {
    payload.published_at = new Date().toISOString();
  }

  let result;
  if (editingRecord) {
    const id = editingRecord.id;
    result = await supabaseClient.from(definition.table).update(payload).eq('id', id);
  } else {
    result = await supabaseClient.from(definition.table).insert(payload);
  }
  if (result.error) throw new Error(`تعذر حفظ ${definition.singular}: ${result.error.message}`);
}

async function saveSetting(form) {
  const key = form.elements.namedItem('key').value;
  const value = getSettingsValue(key, form);
  const result = editingRecord
    ? await supabaseClient.from('site_settings').update({ value }).eq('key', editingRecord.key)
    : await supabaseClient.from('site_settings').insert({ key, value });
  if (result.error) throw new Error(`تعذر حفظ الإعداد: ${result.error.message}`);
}

async function submitRecord(event) {
  event.preventDefault();
  const section = recordForm.dataset.section;
  const saveButton = document.getElementById('save-record');
  saveButton.disabled = true;
  try {
    if (section === 'settings') await saveSetting(recordForm);
    else await saveResource(section, recordForm);
    dialog.close();
    showToast(editingRecord ? 'تم حفظ التعديلات ونشرها.' : 'تمت الإضافة والنشر بنجاح.');
    editingRecord = null;
    if (section === 'overview') await renderOverview();
    else await loadResourceRows(section);
  } catch (error) {
    showToast(error.message || 'تعذر حفظ التغييرات.', true);
  } finally {
    saveButton.disabled = false;
  }
}

async function deleteRecord(section, row) {
  const title = rowTitle(section, row);
  if (!window.confirm(`هل تريد حذف "${title}" نهائياً؟`)) return;
  const table = section === 'settings' ? 'site_settings' : resourceDefinitions[section].table;
  const column = section === 'settings' ? 'key' : 'id';
  const value = section === 'settings' ? row.key : row.id;
  let result;
  try {
    result = await supabaseClient.from(table).delete().eq(column, value);
  } catch (error) {
    showToast(`تعذر حذف السجل: ${error.message}`, true);
    return;
  }
  const { error } = result;
  if (error) {
    showToast(`تعذر حذف السجل: ${error.message}`, true);
    return;
  }
  showToast('تم حذف السجل.');
  await loadResourceRows(section);
}

async function toggleRecord(section, row) {
  const column = resourceDefinitions[section].activeColumn;
  let result;
  try {
    result = await supabaseClient
      .from(resourceDefinitions[section].table)
      .update({ [column]: !row[column] })
      .eq('id', row.id);
  } catch (error) {
    showToast(`تعذر تحديث الحالة: ${error.message}`, true);
    return;
  }
  const { error } = result;
  if (error) {
    showToast(`تعذر تحديث الحالة: ${error.message}`, true);
    return;
  }
  showToast(row[column] ? 'تم إيقاف السجل.' : 'تم تفعيل السجل.');
  await loadResourceRows(section);
}

async function moveTicker(index, direction) {
  const targetIndex = index + direction;
  if (targetIndex < 0 || targetIndex >= activeRows.length) return;
  const reordered = [...activeRows];
  [reordered[index], reordered[targetIndex]] = [reordered[targetIndex], reordered[index]];
  const updates = reordered.map((row, sortOrder) =>
    supabaseClient.from('ticker_items').update({ sort_order: sortOrder }).eq('id', row.id)
  );
  let results;
  try {
    results = await Promise.all(updates);
  } catch (error) {
    showToast(`تعذر تحديث ترتيب الأخبار: ${error.message}`, true);
    await loadResourceRows('ticker');
    return;
  }
  const failure = results.find(result => result.error);
  if (failure) {
    showToast(`تعذر تحديث ترتيب الأخبار: ${failure.error.message}`, true);
    await loadResourceRows('ticker');
    return;
  }
  showToast('تم تحديث ترتيب الأخبار.');
  await loadResourceRows('ticker');
}

function getFileExtension(file, kind) {
  if (kind === 'pdf') return 'pdf';
  if (kind === 'video') return 'mp4';
  const types = {
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp',
    'image/gif': 'gif'
  };
  return types[file.type] || '';
}

function readVideoDuration(file) {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const cleanup = () => {
      videoMetadata.onloadedmetadata = null;
      videoMetadata.onerror = null;
      videoMetadata.removeAttribute('src');
      videoMetadata.load();
      URL.revokeObjectURL(objectUrl);
    };
    videoMetadata.onloadedmetadata = () => {
      const duration = videoMetadata.duration;
      cleanup();
      if (!Number.isFinite(duration)) reject(new Error('تعذر قراءة مدة الفيديو.'));
      else resolve(duration);
    };
    videoMetadata.onerror = () => {
      cleanup();
      reject(new Error('تعذر قراءة ملف الفيديو. تأكد أنه MP4 صالح.'));
    };
    videoMetadata.src = objectUrl;
    videoMetadata.load();
  });
}

async function validateVideo(file) {
  if (file.type !== 'video/mp4' && !file.name.toLowerCase().endsWith('.mp4')) {
    throw new Error('صيغة الفيديو غير مدعومة. ارفع ملف MP4 فقط.');
  }
  if (file.size > VIDEO_MAX_BYTES) {
    throw new Error('حجم الفيديو أكبر من 40 ميجابايت. اختر ملفاً أصغر.');
  }
  const duration = await readVideoDuration(file);
  if (duration > VIDEO_MAX_SECONDS) {
    throw new Error('مدة الفيديو أطول من 30 ثانية. اختر فيديو أقصر.');
  }
}

async function uploadToStorage(file, kind, section) {
  let bucket;
  if (kind === 'image') {
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.type)) {
      throw new Error('صيغة الصورة غير مدعومة. استخدم JPG أو PNG أو WEBP أو GIF.');
    }
    bucket = 'images';
  } else if (kind === 'pdf') {
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      throw new Error('يجب اختيار ملف PDF صالح.');
    }
    bucket = 'pdfs';
  } else {
    bucket = kind === 'video' ? 'videos' : file.type.startsWith('video/') ? 'videos' : 'images';
  }

  if (bucket === 'videos') await validateVideo(file);
  const extension = getFileExtension(file, bucket === 'videos' ? 'video' : bucket === 'pdfs' ? 'pdf' : 'image');
  if (!extension) throw new Error('تعذر تحديد صيغة الملف.');

  const randomPart = window.crypto?.randomUUID
    ? window.crypto.randomUUID()
    : `${Math.random().toString(36).slice(2)}${Math.random().toString(36).slice(2)}`;
  const path = `admin/${section}/${Date.now()}-${randomPart}.${extension}`;
  const { error } = await supabaseClient.storage.from(bucket).upload(path, file, {
    cacheControl: '3600',
    contentType: bucket === 'videos' ? 'video/mp4'
      : bucket === 'pdfs' ? 'application/pdf'
        : file.type,
    upsert: false
  });
  if (error) throw new Error(`تعذر رفع الملف: ${error.message}`);

  const { data } = supabaseClient.storage.from(bucket).getPublicUrl(path);
  if (!data?.publicUrl) throw new Error('تم رفع الملف لكن تعذر إنشاء رابطه العام.');
  return data.publicUrl;
}

async function handleFileInput(input) {
  const file = input.files?.[0];
  if (!file) return;

  const kind = input.dataset.uploadKind;
  const section = recordForm.dataset.section;
  const uploadKind = kind === 'ad-media'
    ? (recordForm.elements.namedItem('type')?.value === 'video' ? 'video' : 'image')
    : kind;
  const status = recordForm.querySelector(`[data-upload-status="${input.dataset.uploadFor}"]`);
  const valueInput = recordForm.elements.namedItem(input.dataset.uploadFor);
  if (!valueInput) {
    showToast('تعذر العثور على حقل حفظ رابط الملف.', true);
    input.value = '';
    return;
  }

  status.textContent = 'جارٍ التحقق من الملف ورفعه...';
  input.disabled = true;
  try {
    valueInput.value = await uploadToStorage(file, uploadKind, section);
    status.textContent = 'تم الرفع. سيُحفظ الرابط عند حفظ النموذج.';
    showToast('تم رفع الملف بنجاح.');
  } catch (error) {
    status.textContent = '';
    showToast(error.message || 'تعذر رفع الملف.', true);
  } finally {
    input.disabled = false;
    input.value = '';
  }
}

function updateAdUploadAccept(type) {
  const input = recordForm.querySelector('[data-upload-kind="ad-media"]');
  if (!input) return;
  input.accept = type === 'video' ? 'video/mp4,.mp4' : 'image/jpeg,image/png,image/webp,image/gif';
}

function handleListAction(event) {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const action = button.dataset.action;
  if (action === 'move-up' || action === 'move-down') {
    moveTicker(Number(button.dataset.index), action === 'move-up' ? -1 : 1);
    return;
  }
  const row = activeRows.find(item =>
    String(item.id ?? item.key) === button.dataset.id
  );
  if (!row) return;
  if (action === 'edit') openRecordForm(activeSection, row);
  else if (action === 'delete') deleteRecord(activeSection, row);
  else if (action === 'toggle') toggleRecord(activeSection, row);
}

loginForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (!supabaseClient) return;
  showLoginError('');
  loginSubmit.disabled = true;
  try {
    const formData = new FormData(loginForm);
    const { data, error } = await supabaseClient.auth.signInWithPassword({
      email: formData.get('email'),
      password: formData.get('password')
    });
    if (error) {
      showLoginError(`تعذر تسجيل الدخول: ${error.message}`);
      return;
    }
    if (!data.session) {
      showLoginError('لم يتم إنشاء جلسة دخول. حاول مرة أخرى.');
      return;
    }
    await authorizeSession(data.session);
  } catch (error) {
    showLoginError(`تعذر تسجيل الدخول: ${error.message}`);
  } finally {
    loginSubmit.disabled = false;
  }
});

document.getElementById('logout-button').addEventListener('click', async () => {
  let error;
  try {
    ({ error } = await supabaseClient.auth.signOut());
  } catch (requestError) {
    showToast(`تعذر تسجيل الخروج: ${requestError.message}`, true);
    return;
  }
  if (error) {
    showToast(`تعذر تسجيل الخروج: ${error.message}`, true);
    return;
  }
  currentUser = null;
  adminApp.hidden = true;
  loginScreen.hidden = false;
  loginForm.reset();
  showLoginError('');
});

adminApp.addEventListener('click', async event => {
  const navButton = event.target.closest('[data-section]');
  if (navButton) {
    await loadSection(navButton.dataset.section);
    return;
  }
  if (event.target.closest('[data-add-record]')) {
    openRecordForm(activeSection);
    return;
  }
  handleListAction(event);
});

recordForm.addEventListener('change', event => {
  if (event.target.matches('[data-upload-for]')) {
    handleFileInput(event.target);
    return;
  }
  if (event.target.name === 'type') {
    updateAdUploadAccept(event.target.value);
    if (editingRecord && editingRecord.type !== event.target.value) {
      recordForm.elements.namedItem('media_url').value = '';
    }
  }
  if (event.target.name === 'key') {
    const existing = editingRecord?.key === event.target.value ? editingRecord.value : undefined;
    renderSettingsValueEditor(event.target.value, existing);
  }
});

recordForm.addEventListener('submit', submitRecord);
document.getElementById('dialog-close').addEventListener('click', () => dialog.close());
document.getElementById('dialog-cancel').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => { editingRecord = null; });

initializeSupabase();
