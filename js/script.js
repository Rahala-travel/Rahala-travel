/**
 *   
 * س (رحّالة عبر التاريخ)
 * Official Website JavaScript
 * Features: Dark/Light Mode, Full Bilingual i18n (AR/EN), Scroll Animations,
 * Filter Tabs, Destination Modal, Mobile Drawer, WhatsApp Integration.
 */

'use strict';

// --------------------------------------------------------------------------
// 1. BILINGUAL TRANSLATION DICTIONARY (Arabic & English)
// --------------------------------------------------------------------------
const translations = {
  ar: {
    // Meta & Brand
    meta_title: "رحالة عبر التاريخ | شركة سياحة وتوعية أثرية",
    meta_description: "رحالة عبر التاريخ - شركة سياحة وتوعية أثرية في مصر، متخصصة في السفر والرحلات والجولات التاريخية والأثرية داخل مصر.",
    brand_name: "رحّالة عبر التاريخ",
    brand_subtitle: "Rahala Through History",
    
    // Nav links
    nav_home: "الرئيسية",
    nav_about: "من نحن",
    nav_services: "خدماتنا",
    nav_destinations: "وجهاتنا",
    nav_experiences: "تجاربنا",
    nav_latest_posts: "أحدث المقالات",
    nav_library: "المكتبة",
    nav_blog: "المقالات",
    nav_why_us: "لماذا رحّالة",
    nav_timeline: "المسيرة",
    nav_contact: "تواصل معنا",
    header_cta_btn: "احجز رحلتك",
    ticker_label: "آخر الأخبار",

    // Latest Posts & Blog
    latest_posts_tag: "أحدث المقالات",
    latest_posts_title: "استكشف أحدث المقالات والقصص التاريخية",
    latest_posts_subtitle: "إضاءات معرفية وتوثيقية تسرد حكايات الحضارة وتراث مصر الخالد عبر العصور.",
    btn_view_all_blog: "تصفح كافة المقالات",
    btn_view_all_blog_text: "تصفح كافة المقالات",
    home_articles_tag: "من مقالات رحّالة",
    home_articles_title: "أحدث المقالات",
    home_books_tag: "مكتبة رحّالة",
    home_books_title: "أحدث الكتب",
    home_trips_tag: "رحلات وتجارب رحّالة",
    home_trips_title: "أحدث الرحلات",
    btn_all_articles: "كل المقالات",
    btn_all_books: "كل الكتب",
    btn_all_trips: "كل الرحلات",
    articles_page_title: "كل المقالات | رحالة عبر التاريخ",
    articles_meta_description: "تصفح مقالات رحّالة عبر التاريخ وابحث حسب التصنيف.",
    books_page_title: "كل الكتب | رحالة عبر التاريخ",
    books_meta_description: "تصفح كتب ومكتبة رحّالة عبر التاريخ وابحث حسب التصنيف.",
    trips_page_title: "كل الرحلات | رحالة عبر التاريخ",
    trips_meta_description: "اكتشف الرحلات والتجارب المنشورة من رحّالة عبر التاريخ.",
    trips_page_heading: "رحلات وتجارب رحّالة",
    content_search_label: "بحث في المحتوى",
    content_search_placeholder: "ابحث بالعنوان أو المحتوى...",
    content_load_more: "عرض المزيد",
    content_back_home: "العودة إلى الرئيسية",
    content_no_search_results: "لا توجد نتائج مطابقة لبحثك.",
    content_loading: "جاري تحميل المحتوى...",
    trips_empty: "لا توجد رحلات منشورة حالياً.",
    blog_tag: "مقالات التراث والتوعية الأثرية",
    blog_title: "مقالات رحّالة عبر التاريخ",
    blog_subtitle: "موسوعة مقالات متخصصة مصنفة عبر عصور رئيسية وتصنيفات لغوية ترسم ملامح الهوية والتاريخ المصري والأوروبي.",
    cat_all: "جميع المقالات",
    cat_ancient: "تاريخ مصري قديم",
    cat_islamic: "تاريخ اسلامي",
    cat_coptic: "تاريخ قبطي",
    cat_modern: "تاريخ الحديث و المعاصر",
    cat_europe: "تاريخ أوروبا",
    cat_language: "مقالات اللغة",
    btn_publish_article: "إضافة ونشر مقال جديد",
    book_blog_tag: "مكتبة المقالات والكتب",
    book_blog_nav: "الكتب",
    book_blog_title: "معارف مكتوبة تستحق القراءة",
    book_blog_subtitle: "مقالات وكتب منشورة مرتبة حسب المجال لتمنحك قراءة أعمق للتاريخ والعلم والثقافة.",
    book_blog_all: "كل الكتب",
    book_blog_scientific: "كتب علمية",
    book_blog_history: "كتب الحضارات والتاريخ",
    book_blog_miscellaneous: "كتب متنوعة",
    book_blog_encyclopedia: "الموسوعات",
    encyclopedia_authors: "مؤلفو الموسوعات",
    encyclopedia_back: "العودة إلى المؤلفين",
    encyclopedia_books_title: "جميع كتب {author}",
    encyclopedia_books_count: "كتب مرتبة بالترتيب الرسمي للموسوعة",
    book_blog_publish: "نشر كتاب أو مقال",
    book_blog_category: "التصنيف *",
    book_blog_publish_title: "نشر كتاب أو مقال جديد",
    book_blog_publish_sub: "أضف المحتوى وسيظهر فور نشره في تصنيفه.",
    book_blog_publish_submit: "نشر المحتوى",
    book_pdf_upload: "ملف PDF الكتاب",
    book_pdf_upload_hint: "ارفع ملف PDF للكتاب (الحد الأقصى ~5MB)",
    book_pdf_download: "تحميل PDF",
    book_pdf_open: "فتح في نافذة جديدة",
    book_pdf_read: "قراءة",
    book_pdf_no_file: "لم يتم رفع ملف PDF",
    book_pdf_loading: "جاري تحميل الكتاب...",
    book_pdf_error: "تعذر فتح الكتاب للقراءة في هذه النافذة، افتحه في نافذة جديدة أو حمّله.",
    btn_read_post: "اقرأ المقال بالكامل",
    article_share_label: "مشاركة المقال أو الاستفسار:",
    article_share_btn: "تواصل معنا حول هذا المقال عبر واتساب",
    pub_modal_title: "إضافة ونشر مقال جديد في المقالات",
    pub_modal_sub: "املأ تفاصيل المقال وسينشر مباشرة في قسم المقالات وأحدث المقالات.",
    pub_label_title: "عنوان المقال *",
    pub_label_cat: "التصنيف التاريخي *",
    pub_label_author: "اسم الكاتب",
    pub_label_image: "رابط صورة الغلاف (URL) *",
    pub_presets_label: "أو اختر صورة جاهزة:",
    pub_label_excerpt: "ملخص المقال (يظهر في بطاقة المقالات) *",
    pub_label_content: "نص المقال الكامل *",
    pub_btn_submit: "نشر المقال على الفور",
    toast_publish_success: "تم نشر المقال بنجاح وإضافته إلى المقالات!",
    cat_opt_ancient: "🏛️ تاريخ مصري قديم (Ancient Egypt)",
    cat_opt_islamic: "🕌 تاريخ اسلامي (Islamic Egypt)",
    cat_opt_coptic: "⛪ تاريخ قبطي (Coptic Egypt)",
    cat_opt_modern: "🏙️ تاريخ الحديث و المعاصر (Modern & Contemporary History)",
    cat_opt_europe: "🏰 تاريخ أوروبا (European History)",
    cat_opt_language: "🗣️ مقالات اللغة (Language Articles)",

    // Hero
    hero_badge: "شركة سياحة وتوعية أثرية • تأسست 2023",
    hero_title: "اكتشف مصر من خلال التاريخ",
    hero_desc: "رحّالة عبر التاريخ تقدم تجارب سياحية مميزة تربط الإنسان بتاريخ مصر وآثارها وثقافتها وتراثها.",
    hero_cta_primary: "استكشف تجاربنا",
    hero_cta_secondary_text: "تواصل معنا",
    stat_1_title: "توعية أثرية شاملة",
    stat_1_sub: "تأصيل للمعرفة التاريخية",
    stat_2_title: "استكشاف وتوثيق",
    stat_2_sub: "وجهات مصرية فريدة",
    stat_3_title: "تأسست 25 سبتمبر 2023",
    stat_3_sub: "انطلاقة برؤية متجددة",

    // About Us
    about_tag: "عن رحّالة عبر التاريخ",
    about_title: "رحلة تتجاوز المكان.. لنروي قصة الحضارة",
    about_lead: "رحّالة عبر التاريخ هي شركة سياحة تأسست في 25 سبتمبر 2023 تكرس جهودها لخلق تجارب استثنائية في جميع أنحاء مصر، مع تعزيز الوعي بالتراث الأثري والتاريخي والثقافي للبلاد.",
    about_text_p1: "تأسست الشركة انطلاقاً من إيمان عميق بأن السياحة ليست مجرد زيارة مواقع، بل هي جسر معرفي حي يربط الإنسان بعراقة الماضي. نحن نجمع بين شغف الاستكشاف، والدقة التاريخية، والتوعية الأثرية، لنقدم للمسافر تجربة حقيقية تمنحه فهماً أعمق لحضارة مصر الخالدة.",
    about_badge_label: "تاريخ التأسيس",
    pillar_1_title: "شغف بالتاريخ المصري",
    pillar_1_desc: "دراسة ورواية قصص الحضارة من مصادرها الأصيلة.",
    pillar_2_title: "توعية أثرية هادفة",
    pillar_2_desc: "نشر المعرفة الأثرية والحفاظ على الإرث الثقافي.",
    pillar_3_title: "استكشاف ثقافي أصيل",
    pillar_3_desc: "معايشة العادات والتقاليد والعمارة المصرية عبر العصور.",
    pillar_4_title: "تجارب تعليمية وترفيهية",
    pillar_4_desc: "مزيج متكامل يجمع بين الفائدة والمتعة وروح المغامرة.",
    about_quote_text: '"السفر أكثر من مجرد الوصول إلى وجهة.. إنه اكتشاف الحكاية الكامنة وراءها."',

    // Services
    services_tag: "خدماتنا المتخصصة",
    services_title: "حلول سياحية وتجارب استكشافية متكاملة",
    services_subtitle: "نقدم مجموعة متكاملة من الخدمات السياحية المصممة بعناية لتلبي تطلعات عشاق التاريخ ومحبي الاستكشاف والمعرفة.",
    service_btn_inquire: "استفسر الآن",
    service_1_title: "جولات تاريخية",
    service_1_desc: "تجارب احترافية لاستكشاف المعالم التاريخية في مصر، من الأهرامات الشامخة إلى قلاع ومعابد الحضارات المتعاقبة، بأسلوب سردي مشوق.",
    service_1_f1: "زيارات للمعالم والمتاحف الكبرى",
    service_1_f2: "شروحات تاريخية موثقة ودقيقة",
    service_1_f3: "مسارات مخصصة للأفراد والمجموعات",
    
    service_2_title: "التوعية الأثرية",
    service_2_desc: "برامج ومبادرات نوعية تهدف لتعريف الزوار والجمهور بالتراث الأثري المصري، وفهم أسرار العمارة والنقوش وحماية المواقع الأثرية.",
    service_2_f1: "قراءة الرموز والنقوش التاريخية",
    service_2_f2: "جلسات توعية وتثقيف بالمواقع",
    service_2_f3: "تعزيز ثقافة صون الآثار المصرية",

    service_3_title: "جولات ثقافية",
    service_3_desc: "اكتشف ثقافة مصر وتقاليدها وعمارتها وتراثها الشعبي في أزقة القاهرة الفاطمية، وأسواق الإسكندرية، وقرى النوبة الساحرة.",
    service_3_f1: "معايشة التراث الحي والفنون التقليدية",
    service_3_f2: "جولات في الأحياء والأسواق التاريخية",
    service_3_f3: "تفاعل مباشر مع البيئات الثقافية المتنوعة",

    service_4_title: "رحلات تعليمية",
    service_4_desc: "تجارب سياحة تعليمية مصممة للتعلم من خلال الاستكشاف التفاعلي والميداني، موجهة للطلاب والباحثين وعشاق المعرفة المتعمقة.",
    service_4_f1: "محتوى علمي وتاريخي منظم",
    service_4_f2: "أنشطة تفاعلية واستكشاف ميداني",
    service_4_f3: "مناسبة للمؤسسات والمدارس والجامعات",

    service_5_title: "تجارب التراث",
    service_5_desc: "تجارب فريدة تقرب الزوار من الأماكن التراثية والقصص الإنسانية والحرف التقليدية التي تناقلتها الأجيال المصرية عبر آلاف السنين.",
    service_5_f1: "معايشة قصص الأماكن وشخصياتها",
    service_5_f2: "مسارات تراثية غير تقليدية",
    service_5_f3: "توثيق حي للذاكرة الشعبية والتاريخية",

    service_6_title: "رحلات ترفيهية واستكشافية",
    service_6_desc: "تجارب سفر ممتعة تجمع بين الاسترخاء والمغامرة والترفيه واستكشاف الطبيعة الساحرة في الواحات والشواطئ والصحراء المصرية.",
    service_6_f1: "رحلات سفاري وتخييم واستجمام",
    service_6_f2: "أنشطة تجمع الطبيعة والتاريخ",
    service_6_f3: "تنظيم محكم ومريح لكافة التفاصيل",

    // Destinations
    destinations_tag: "وجهاتنا في مصر",
    destinations_title: "معالم وحكايات في كل شبر من أرض الكنانة",
    destinations_subtitle: "استكشف باقة واسعة من أجمل الوجهات التاريخية والطبيعية والتراثية التي تغطي جغرافيا مصر الغنية.",
    filter_all: "جميع الوجهات",
    filter_history: "القاهرة والتراث",
    filter_upper: "صعيد مصر والنيل",
    filter_coastal: "الساحل والقناة",
    filter_desert: "الواحات والمحميات",
    dest_btn_explore: "استكشف الوجهة",
    dest_tag_historic: "تاريخي وثقافي",
    dest_tag_heritage: "عمارة وتراث",
    dest_tag_interfaith: "مجمع الأديان",
    dest_tag_mediterranean: "عروس المتوسط",
    dest_tag_open_museum: "أعظم متحف مفتوح",
    dest_tag_nile: "سحر النيل الهادئ",
    dest_tag_heritage_culture: "تراث وألوان",
    dest_tag_oasis: "واحة الأساطير",
    dest_tag_nature_fossil: "طبيعة وحفريات",
    dest_tag_red_sea: "البحر الأحمر وسينا",
    dest_tag_coastal_resort: "مدينة السلام",
    dest_tag_serenity: "هدوء وطبيعة بكر",
    dest_tag_canal: "المدخل الشمالي للقناة",
    dest_tag_green: "مدينة السحر والجمال",
    dest_tag_protected: "محمية جيولوجية",

    dest_cairo_title: "القاهرة",
    dest_cairo_desc: "مدينة الألف مئذنة، مهد الحضارات، وموطن المتاحف القومية وأهرامات الجيزة الخالدة.",
    dest_islamic_cairo_title: "القاهرة الإسلامية",
    dest_islamic_cairo_desc: "شارع المعز، خان الخليلي، وبوابات الفاطميين والمماليك حيث تلتقي أعظم روائع العمارة الإسلامية.",
    dest_old_cairo_title: "مجمع الأديان",
    dest_old_cairo_desc: "مجمع الأديان، الكنيسة المعلقة، جامع عمرو بن العاص، وحصن بابليون في تلاحم تاريخي فريد.",
    dest_alex_title: "الإسكندرية",
    dest_alex_desc: "عروس البحر المتوسط، مكتبة الإسكندرية، قلعة قايتباي، والآثار الغارقة ورائحة البحر العتيقة.",
    dest_luxor_title: "الأقصر",
    dest_luxor_desc: "طيبة القديمة، معابد الكرنك والأقصر، ووادي الملوك والملكات حيث يرقد ملوك مصر العظام.",
    dest_aswan_title: "أسوان",
    dest_aswan_desc: "بوابة مصر الجنوبية، معبد فيلة، المسلة الناقصة، وجزر النيل الخلابة بجوار السد العالي.",
    dest_nubia_title: "النوبة",
    dest_nubia_desc: "البيوت الملونة، كرم الضيافة النوبي، واللغة والعادات المتوارثة على ضفاف نيل أسوان الساحر.",
    dest_siwa_title: "واحة سيوة",
    dest_siwa_desc: "معبد الوحي، قلعة شالي، عيون كليوباترا الطبيعية، وبحيرات الملح الخلابة في قلب الصحراء الغربية.",
    dest_fayoum_title: "الفيوم",
    dest_fayoum_desc: "وادي الحيتان المصنف تراثاً عالمياً، بحيرة قارون، شلالات وادي الريان، وقرية تونس للفخار.",
    dest_dahab_title: "دهب",
    dest_dahab_desc: "عاصمة الغوص والاستجمام، البلو هول، الكانيون، والمحميات الطبيعية بين جبال سيناء الشاهقة.",
    dest_sharm_title: "شرم الشيخ",
    dest_sharm_desc: "محمية رأس محمد، خليج نعمة، والشعاب المرجانية العالمية مع تجارب الغوص الترفيهية الفاخرة.",
    dest_nuweiba_title: "نويبع",
    dest_nuweiba_desc: "شواطئ بكر هادئة، الكانيون الملون، وتجارب التخييم البدوي الأصيل تحت سماء خليج العقبة المرصعة بالنجوم.",
    dest_portsaid_title: "بورسعيد",
    dest_portsaid_desc: "المدينة الباسلة، طراز العمارة الكولونيالي الفرنسي، مبنى هيئة قناة السويس، وتاريخ كفاح لا يُنسى.",
    dest_ismailia_title: "الإسماعيلية",
    dest_ismailia_desc: "بحيرة التمساح، الحدائق الفرنسية، متحف آثار الإسماعيلية، وإرث تاريخي وثيق بحفر قناة السويس.",
    dest_degla_title: "وادي دجلة",
    dest_degla_desc: "محمية طبيعية في قلب المعادي بالقاهرة، تكوينات جيرية يعود عمرها لملايين السنين ورحلات هايكنج مميزة.",

    // Experiences
    experiences_tag: "طبيعة تجاربنا",
    experiences_title: "لا ننظم مجرد رحلات.. بل نصنع تجارب حية",
    experiences_subtitle: "كل تجربة مع رحّالة عبر التاريخ مصممة لتروي حكاية المكان، وتتيح لك معايشة التراث بروح الاستكشاف والمغامرة.",
    exp_1_title: "استكشاف تاريخي معمق",
    exp_1_desc: "الغوص في أعماق السجلات التاريخية وفهم السياق الحضاري لكل معلم تزوره.",
    exp_2_title: "جولات أثرية متخصصة",
    exp_2_desc: "شروحات ميدانية تثري فهمك لأساليب البناء والنقوش والرموز الأثرية الفريدة.",
    exp_3_title: "تجارب ثقافية حية",
    exp_3_desc: "معايشة نمط الحياة والتراث الشعبي والحرف اليدوية والمأكولات التقليدية الأصيلة.",
    exp_4_title: "رحلات اليوم الواحد",
    exp_4_desc: "برامج مكثفة ومرتبة بدقة لاستكشاف معالم مميزة والعودة في نفس اليوم بأعلى درجات الراحة.",
    exp_5_title: "زيارات تعليمية وبحثية",
    exp_5_desc: "أنشطة موجهة للشباب والطلاب والباحثين لبناء وعي أثري وتاريخي راسخ وموثق.",
    exp_6_title: "مسارات التراث والمشي",
    exp_6_desc: "جولات مشي في شوارع وأزقة المدن التاريخية لاستكشاف تفاصيل لا تظهر بالمركبات.",
    exp_7_title: "مغامرات الصحراء والواحات",
    exp_7_desc: "سفاري في بحور الرمال، ووديان الحفريات، والعيون الطبيعية والتخييم تحت النجوم.",
    exp_8_title: "رحلات ساحلية وبحرية",
    exp_8_desc: "استجمام على شواطئ البحرين الأحمر والمتوسط، مع استكشاف التاريخ البحري لمدن القناة.",
    exp_9_title: "تجارب الإقامة والمبيت",
    exp_9_desc: "رحلات ممتدة لعدة أيام تمنحك فرصة الاندماج الكامل في أجواء الوجهة وتفاصيلها الليلية.",

    // Why Rahala
    why_us_tag: "لماذا تختارنا",
    why_us_title: "ما الذي يجعل رحّالة عبر التاريخ وجهتك الأولى؟",
    why_us_subtitle: "نؤمن أن السفر الحقيقي يبدأ حين تفهم المعنى وتتصل بروح المكان.",
    why_1_title: "شغف حقيقي بالتراث المصري",
    why_1_desc: "فريقنا ينطلق من حب صادق لتاريخ مصر ورغبة حقيقية في نقل عظمته بصورة تليق به.",
    why_2_title: "تجارب سياحية متفردة",
    why_2_desc: "نبتعد عن البرامج النمطية ونقدم مسارات استكشافية متعمقة تفتح آفاقاً جديدة للمسافر.",
    why_3_title: "وعي تاريخي وأثري متأصل",
    why_3_desc: "نركز على تقديم معلومات تاريخية دقيقة تعزز الوعي بقيمة كل أثر ومبنى وموقع.",
    why_4_title: "منهجية تعليمية ممتعة",
    why_4_desc: "نحول المعرفة الأثرية المعقدة إلى قصص وروايات جذابة وسلسة تناسب كافة الفئات العمرية.",
    why_5_title: "برامج مصممة بعناية فائقة",
    why_5_desc: "تخطيط دقيق للجداول والمواعيد ووسائل الراحة لضمان تجربة سياحية سلسة وممتعة.",
    why_6_title: "تركيز على الهوية والأصالة",
    why_6_desc: "معايشة حقيقية لمصر وثقافتها وطبيعتها الإنسانية بعيداً عن الصور المصطنعة.",
    why_banner_tag: "رسالتنا الجوهرية",
    why_banner_title: '"السفر أكثر من مجرد الوصول إلى وجهة.. إنه اكتشاف الحكاية الكامنة وراءها."',

    // Timeline
    timeline_tag: "مسيرة الشركة",
    timeline_title: "خطوات واثقة وتطلعات مستقبلية",
    timeline_subtitle: "منذ انطلاقتنا الرسمية في القاهرة، نرسم مساراً واضحاً نحو الريادة في السياحة التاريخية والتوعية الأثرية.",
    tl_date_1: "25 سبتمبر 2023",
    tl_1_title: "التأسيس الرسمي لشركة رحّالة عبر التاريخ",
    tl_1_desc: "انطلاق شركة \"رحّالة عبر التاريخ\" كشركة سياحة وتوعية أثرية بمدينة نصر في القاهرة، بهدف تقديم تجارب نوعية تربط الزوار بالحضارة المصرية.",
    tl_date_future: "مرحلة قادمة",
    tl_2_title: "توسيع الوجهات السياحية والتاريخية",
    tl_2_desc: "إضافة مسارات سياحية جديدة تغطي كافة المحافظات والمواقع الأثرية غير المكتشفة في صحاري مصر وواحاتها وضفاف نيلها.",
    tl_3_title: "إطلاق الفعاليات والبرامج الثقافية والتعليمية",
    tl_3_desc: "تنظيم ورش عمل وندوات تفاعلية وجولات ميدانية مخصصة لتعزيز الوعي الأثري والمجتمعي بالتراث الوطني.",
    tl_4_title: "التوسع المستقبلي في التجارب الاستكشافية",
    tl_4_desc: "تطوير برامج سياحية متكاملة تستهدف استقطاب عشاق الاستكشاف والتاريخ من مختلف أنحاء العالم إلى أرض مصر.",

    // Call to Action
    cta_tag: "ابدأ مغامرتك القادمة",
    cta_title: "رحلتك القادمة لها حكاية",
    cta_desc: "انضم إلى رحّالة عبر التاريخ واكتشف مصر من منظور مختلف.. حيث التاريخ ينبض بالحياة في كل خطوة.",
    cta_btn_contact: "تواصل معنا",
    cta_btn_destinations_text: "استكشف الوجهات",

    // Contact
    contact_tag: "تواصل معنا",
    contact_title: "نسعد باستفساراتكم وبدء التخطيط لرحلتكم",
    contact_subtitle: "تواصل معنا مباشرة عبر الهاتف أو الواتساب، أو تفضل بزيارة مقرنا بمدينة نصر في القاهرة.",
    contact_company_label: "اسم الشركة",
    contact_company_val: "رحّالة عبر التاريخ (Rahala Through History)",
    contact_activity_val: "شركة سياحة وتوعية أثرية",
    contact_address_label: "العنوان والمقر",
    contact_address_val: "٧٣ شارع أبو داوود الظاهري، بجوار النادي الأهلي، مدينة نصر، القاهرة، مصر",
    contact_phone_label: "الهاتف / واتساب",
    contact_phone_val: "01016643479",
    contact_whatsapp_btn: "محادثة واتساب فورية",
    contact_call_btn: "اتصال هاتفي",
    contact_social_label: "منصات التواصل الاجتماعي",
    contact_social_val: "Rahala Through History | رحّالة عبر التاريخ",

    // Contact Form
    form_title: "أرسل استفسارك أو احجز رحلتك",
    form_subtitle: "املأ البيانات وسيقوم فريقنا بالتواصل معك وتزويدك بكافة التفاصيل عبر واتساب.",
    form_name_label: "الاسم الكامل *",
    form_name_placeholder: "اكتب اسمك هنا",
    form_phone_label: "رقم الهاتف / واتساب *",
    form_service_label: "الخدمة أو الوجهة المطلوبة",
    opt_historical: "جولات تاريخية",
    opt_archaeological: "توعية أثرية",
    opt_cultural: "جولات ثقافية",
    opt_educational: "رحلات تعليمية",
    opt_heritage: "تجارب التراث",
    opt_recreational: "رحلات ترفيهية واستكشافية",
    opt_custom: "تنسيق رحلة خاصة أو استفسار عام",
    form_message_label: "رسالتك أو تفاصيل الاستفسار",
    form_msg_placeholder: "اكتب تفاصيل استفسارك وعدد الأفراد المفضل والتاريخ المناسب...",
    form_submit_btn: "إرسال الاستفسار عبر واتساب",
    cta_whatsapp_now: "تواصل عبر واتساب",
    float_wa_tooltip: "تحدث معنا على واتساب",

    // Footer
    footer_desc: "شركة سياحة وتوعية أثرية متخصصة في صناعة تجارب استكشافية تربط الإنسان بتاريخ مصر وآثارها وثقافتها وتراثها العريق.",
    footer_social_label: "تابعنا على وسائل التواصل:",
    footer_links_title: "روابط سريعة",
    footer_services_title: "خدماتنا",
    footer_contact_title: "معلومات الاتصال",
    footer_est: "تأسست: 25 سبتمبر 2023",
    footer_rights: "جميع الحقوق محفوظة.",
    footer_slogan: "رحّالة عبر التاريخ — سافر، اكتشف، وعش الحكاية.",

    // Modal
    modal_highlights_title: "أبرز معالم وتجارب الوجهة:",
    modal_book_btn: "احجز رحلتك لهذه الوجهة عبر واتساب",

    // Ad
    ad_skip: "تخطي الإعلان",
    ad_close: "إغلاق الإعلان"
  },

  en: {
    // Meta & Brand
    meta_title: "Rahala Through History | Tourism and Archaeological Awareness Company",
    meta_description: "Rahala Through History - a tourism and archaeological awareness company in Egypt, specializing in travel, trips and historical & archaeological tours across Egypt.",
    brand_name: "Rahala Through History",
    brand_subtitle: "رحّالة عبر التاريخ",
    
    // Nav links
    nav_home: "Home",
    nav_about: "About Us",
    nav_services: "Our Services",
    nav_destinations: "Destinations",
    nav_experiences: "Experiences",
    nav_latest_posts: "Latest Posts",
    nav_library: "Library",
    nav_blog: "Articles",
    nav_why_us: "Why Rahala",
    nav_timeline: "Timeline",
    nav_contact: "Contact Us",
    header_cta_btn: "Book Your Journey",
    ticker_label: "Latest News",

    // Latest Posts & Blog
    latest_posts_tag: "Latest Articles",
    latest_posts_title: "Explore Our Latest Historical Stories & Insights",
    latest_posts_subtitle: "Illuminating articles narrating the stories and timeless legacy of Egyptian civilization.",
    btn_view_all_blog: "Browse All Articles",
    btn_view_all_blog_text: "Browse All Articles",
    home_articles_tag: "From Rahala's Journal",
    home_articles_title: "Latest Articles",
    home_books_tag: "Rahala Library",
    home_books_title: "Latest Books",
    home_trips_tag: "Rahala Journeys",
    home_trips_title: "Latest Trips",
    btn_all_articles: "All Articles",
    btn_all_books: "All Books",
    btn_all_trips: "All Trips",
    articles_page_title: "All Articles | Rahala Through History",
    articles_meta_description: "Browse Rahala Through History articles and search by category.",
    books_page_title: "All Books | Rahala Through History",
    books_meta_description: "Browse the Rahala Through History library and search by category.",
    trips_page_title: "All Trips | Rahala Through History",
    trips_meta_description: "Discover published trips and experiences from Rahala Through History.",
    trips_page_heading: "Rahala Trips & Experiences",
    content_search_label: "Search content",
    content_search_placeholder: "Search titles or content...",
    content_load_more: "Load more",
    content_back_home: "Back to home",
    content_no_search_results: "No results match your search.",
    content_loading: "Loading content...",
    trips_empty: "There are no published trips right now.",
    blog_tag: "Heritage & Archaeological Articles",
    blog_title: "Rahala Through History Articles",
    blog_subtitle: "Specialized articles categorized across main eras and language topics defining Egyptian and European identity and history.",
    cat_all: "All Articles",
    cat_ancient: "Ancient Egypt",
    cat_islamic: "Islamic Egypt",
    cat_coptic: "Coptic Egypt",
    cat_modern: "Modern & Contemporary History",
    cat_europe: "European History",
    cat_language: "Language Articles",
    btn_publish_article: "+ Publish New Article",
    book_blog_tag: "Books & Written Content",
    book_blog_nav: "Books",
    book_blog_title: "Knowledge Worth Reading",
    book_blog_subtitle: "Published books and articles organized by subject for deeper reading across history, science, and culture.",
    book_blog_all: "All Books",
    book_blog_scientific: "Scientific Books",
    book_blog_history: "Civilizations & History Books",
    book_blog_miscellaneous: "Miscellaneous Books",
    book_blog_encyclopedia: "Encyclopedias",
    encyclopedia_authors: "Encyclopedia Authors",
    encyclopedia_back: "Back to Authors",
    encyclopedia_books_title: "All Books by {author}",
    encyclopedia_books_count: "Books ordered by the official encyclopedia sequence",
    book_blog_publish: "Publish a Book or Article",
    book_blog_category: "Category *",
    book_blog_publish_title: "Publish a New Book or Article",
    book_blog_publish_sub: "Add your content and it will appear in its category once published.",
    book_blog_publish_submit: "Publish Content",
    book_pdf_upload: "Book PDF File",
    book_pdf_upload_hint: "Upload a PDF file for the book (max ~5MB)",
    book_pdf_download: "Download PDF",
    book_pdf_open: "Open in new tab",
    book_pdf_read: "Read",
    book_pdf_no_file: "No PDF file uploaded",
    book_pdf_loading: "Loading book...",
    book_pdf_error: "This book could not be opened for reading in this window. Open it in a new tab or download it.",
    btn_read_post: "Read Full Article",
    article_share_label: "Share or Inquire about this Article:",
    article_share_btn: "Connect with Us on WhatsApp",
    pub_modal_title: "Add & Publish New Article to Blog",
    pub_modal_sub: "Fill in the article details to publish instantly to the articles and latest posts.",
    pub_label_title: "Article Title *",
    pub_label_cat: "Historical Category *",
    pub_label_author: "Author Name",
    pub_label_image: "Cover Image URL *",
    pub_presets_label: "Or pick a preset image:",
    pub_label_excerpt: "Article Excerpt (shown on card) *",
    pub_label_content: "Full Article Content *",
    pub_btn_submit: "Publish Article Now",
    toast_publish_success: "Article published successfully and added to the Articles!",
    cat_opt_ancient: "🏛️ Ancient Egypt (تاريخ مصري قديم)",
    cat_opt_islamic: "🕌 Islamic Egypt (تاريخ اسلامي)",
    cat_opt_coptic: "⛪ Coptic Egypt (تاريخ قبطي)",
    cat_opt_modern: "🏙️ Modern & Contemporary History (تاريخ الحديث و المعاصر)",
    cat_opt_europe: "🏰 European History (تاريخ أوروبا)",
    cat_opt_language: "🗣️ Language Articles (مقالات اللغة)",

    // Hero
    hero_badge: "Tourism Company & Archaeological Awareness • Est. 2023",
    hero_title: "Discover Egypt Through History",
    hero_desc: "Rahala Through History creates unique tourism experiences that connect people with Egypt's history, archaeology, culture, and heritage.",
    hero_cta_primary: "Explore Our Experiences",
    hero_cta_secondary_text: "Contact Us",
    stat_1_title: "Archaeological Awareness",
    stat_1_sub: "Deepening Historical Knowledge",
    stat_2_title: "Exploration & Discovery",
    stat_2_sub: "Unique Egyptian Destinations",
    stat_3_title: "Established Sept 25, 2023",
    stat_3_sub: "Driven by Heritage & Passion",

    // About Us
    about_tag: "About Rahala Through History",
    about_title: "A Journey Beyond Destinations.. Living the Story",
    about_lead: "Rahala Through History is a tourism company established on September 25, 2023, dedicated to creating memorable journeys across Egypt while promoting awareness of the country's archaeological, historical, and cultural heritage.",
    about_text_p1: "Founded on the core belief that travel is more than visiting landmarks; it is a vital bridge connecting people to the richness of history. We merge genuine passion for exploration with authentic historical accuracy and archaeological appreciation.",
    about_badge_label: "Date of Establishment",
    pillar_1_title: "Passion for Egyptian History",
    pillar_1_desc: "Studying and narrating civilizational stories from authentic sources.",
    pillar_2_title: "Archaeological Awareness",
    pillar_2_desc: "Fostering awareness and appreciation for ancient monuments and relics.",
    pillar_3_title: "Authentic Cultural Discovery",
    pillar_3_desc: "Immersing visitors into Egyptian traditions, folklore, and timeless architecture.",
    pillar_4_title: "Educational & Recreational Balance",
    pillar_4_desc: "Harmonizing profound knowledge with delightful adventure and comfort.",
    about_quote_text: '"Travel is more than reaching a destination. It is discovering the story behind it."',

    // Services
    services_tag: "Our Specialized Services",
    services_title: "Curated Travel & Heritage Experiences",
    services_subtitle: "We offer an integrated suite of tourism and cultural programs tailored for history enthusiasts, explorers, and curious travelers.",
    service_btn_inquire: "Inquire Now",
    service_1_title: "Historical Tours",
    service_1_desc: "Professional experiences exploring Egypt's iconic historical landmarks, ancient pyramids, and majestic fortresses through captivating storytelling.",
    service_1_f1: "Visits to major archaeological landmarks & museums",
    service_1_f2: "Documented, precise historical narratives",
    service_1_f3: "Customized routes for individuals and groups",

    service_2_title: "Archaeological Awareness",
    service_2_desc: "Specialized initiatives designed to introduce visitors to Egypt's archaeological heritage, hieroglyphs, architectural marvels, and preservation values.",
    service_2_f1: "Deciphering symbols & ancient inscriptions",
    service_2_f2: "On-site awareness and educational briefings",
    service_2_f3: "Promoting preservation culture for Egypt's antiquities",

    service_3_title: "Cultural Tours",
    service_3_desc: "Discover Egyptian culture, traditions, folk arts, and architecture across the historic alleys of Cairo, Alexandria, and picturesque Nubia.",
    service_3_f1: "Living heritage & traditional craftsmanship",
    service_3_f2: "Guided walks through historic markets and alleys",
    service_3_f3: "Direct immersion with diverse local communities",

    service_4_title: "Educational Trips",
    service_4_desc: "Educational tourism experiences tailored for learning through field exploration, crafted for students, researchers, and knowledge seekers.",
    service_4_f1: "Structured academic and historical curricula",
    service_4_f2: "Interactive field tasks and exploratory sessions",
    service_4_f3: "Tailored for schools, universities, and institutions",

    service_5_title: "Heritage Experiences",
    service_5_desc: "Unique experiences bringing travelers closer to historic places, human stories, and timeless folklore handed down over generations.",
    service_5_f1: "Reliving tales of historical figures and locations",
    service_5_f2: "Unconventional, off-the-beaten-path heritage tracks",
    service_5_f3: "Vibrant documentation of folk and historical memory",

    service_6_title: "Recreational Trips",
    service_6_desc: "Enjoyable travel experiences combining relaxation, adventure, and exploration across Egyptian oases, pristine coasts, and golden deserts.",
    service_6_f1: "Desert safaris, camping, and scenic retreats",
    service_6_f2: "Blending pristine nature with ancient history",
    service_6_f3: "Seamless organization and tailored comfort",

    // Destinations
    destinations_tag: "Our Destinations in Egypt",
    destinations_title: "Stories & Wonders Across the Land of the Nile",
    destinations_subtitle: "Explore an extensive spectrum of historic, natural, and coastal destinations spanning Egypt's rich geographic landscape.",
    filter_all: "All Destinations",
    filter_history: "Cairo & Heritage",
    filter_upper: "Upper Egypt & Nile",
    filter_coastal: "Coast & Suez Canal",
    filter_desert: "Oases & Reserves",
    dest_btn_explore: "Explore Destination",
    dest_tag_historic: "Historic & Cultural",
    dest_tag_heritage: "Architecture & Heritage",
    dest_tag_interfaith: "Interfaith Complex",
    dest_tag_mediterranean: "Pearl of the Mediterranean",
    dest_tag_open_museum: "World's Greatest Open Museum",
    dest_tag_nile: "Tranquil Nile Magic",
    dest_tag_heritage_culture: "Heritage & Colors",
    dest_tag_oasis: "Oasis of Legends",
    dest_tag_nature_fossil: "Nature & Fossils",
    dest_tag_red_sea: "Red Sea & Sinai",
    dest_tag_coastal_resort: "City of Peace",
    dest_tag_serenity: "Pristine Serenity",
    dest_tag_canal: "Northern Gateway of Suez Canal",
    dest_tag_green: "The Garden City of Egypt",
    dest_tag_protected: "Geological Reserve",

    dest_cairo_title: "Cairo",
    dest_cairo_desc: "The city of a thousand minarets, cradle of civilizations, and home to national museums and the eternal Pyramids of Giza.",
    dest_islamic_cairo_title: "Islamic Cairo",
    dest_islamic_cairo_desc: "Al-Mu'izz Street, Khan el-Khalili, and historic gates where the masterpieces of Islamic architecture shine.",
    dest_old_cairo_title: "Old Cairo",
    dest_old_cairo_desc: "The Interfaith Complex, Hanging Church, Amr ibn al-Aas Mosque, and the Roman Babylon Fortress in unique harmony.",
    dest_alex_title: "Alexandria",
    dest_alex_desc: "The Pearl of the Mediterranean, Bibliotheca Alexandrina, Citadel of Qaitbay, and fascinating sunken antiquities.",
    dest_luxor_title: "Luxor",
    dest_luxor_desc: "Ancient Thebes, Karnak and Luxor temples, and the Valley of the Kings and Queens where pharaohs rest in glory.",
    dest_aswan_title: "Aswan",
    dest_aswan_desc: "Egypt's southern gateway, Philae Temple, the Unfinished Obelisk, and breathtaking Nile cataracts by the High Dam.",
    dest_nubia_title: "Nubia",
    dest_nubia_desc: "Vibrant colored homes, authentic Nubian hospitality, ancient language, and customs along the serene Aswan Nile.",
    dest_siwa_title: "Siwa Oasis",
    dest_siwa_desc: "Temple of the Oracle, Shali Fortress, natural Cleopatra springs, and surreal turquoise salt lakes in the Western Desert.",
    dest_fayoum_title: "Fayoum",
    dest_fayoum_desc: "Wadi Al-Hitan UNESCO World Heritage site, Lake Qarun, Wadi El-Rayan waterfalls, and the artisan Tunis Pottery Village.",
    dest_dahab_title: "Dahab",
    dest_dahab_desc: "The laid-back diving capital, Blue Hole, the Canyon, and natural reserves set between the Sinai mountains and Gulf of Aqaba.",
    dest_sharm_title: "Sharm El Sheikh",
    dest_sharm_desc: "Ras Mohammed National Park, Naama Bay, and world-renowned coral reefs paired with luxury recreational experiences.",
    dest_nuweiba_title: "Nuweiba",
    dest_nuweiba_desc: "Tranquil pristine beaches, the Colored Canyon, and authentic Bedouin desert camping under starlit skies.",
    dest_portsaid_title: "Port Said",
    dest_portsaid_desc: "The heroic Mediterranean city, French colonial architecture, Suez Canal Authority building, and monumental maritime history.",
    dest_ismailia_title: "Ismailia",
    dest_ismailia_desc: "Lake Timsah, lush French gardens, the Ismailia Archaeology Museum, and the historic story of the Suez Canal.",
    dest_degla_title: "Wadi Degla",
    dest_degla_desc: "A stunning natural reserve in the heart of Maadi, Cairo, featuring 50-million-year-old limestone canyons and scenic hiking trails.",

    // Experiences
    experiences_tag: "Our Experience Character",
    experiences_title: "We Don't Just Organize Trips.. We Create Experiences",
    experiences_subtitle: "Every journey with Rahala Through History is crafted to unlock the story behind the destination, blending exploration with deep cultural meaning.",
    exp_1_title: "In-Depth Historical Exploration",
    exp_1_desc: "Delving into authentic records to comprehend the historical context behind every monument you encounter.",
    exp_2_title: "Specialized Archaeological Tours",
    exp_2_desc: "On-site expert guidance unveiling the architectural techniques, hieroglyphs, and symbols of ancient Egypt.",
    exp_3_title: "Living Cultural Immersion",
    exp_3_desc: "Experiencing traditional folklore, local gastronomy, craftsmanship, and community heritage firsthand.",
    exp_4_title: "Curated One-Day Trips",
    exp_4_desc: "Carefully structured full-day itineraries designed to maximize discovery with utmost comfort and punctuality.",
    exp_5_title: "Educational & Research Visits",
    exp_5_desc: "Purposeful programs for students and researchers fostering archaeological awareness and academic rigor.",
    exp_6_title: "Heritage Walking Trails",
    exp_6_desc: "Immersive walking tours through historic alleys uncovering intricate architectural details invisible by vehicle.",
    exp_7_title: "Desert & Oasis Adventures",
    exp_7_desc: "Thrilling desert safaris across fossil valleys, natural springs, and unforgettable stargazing under clear skies.",
    exp_8_title: "Coastal & Maritime Journeys",
    exp_8_desc: "Relaxing retreats along the Red and Mediterranean Seas combined with rich maritime canal history.",
    exp_9_title: "Overnight & Extended Stays",
    exp_9_desc: "Multi-day journeys providing complete immersion into the destination's day and night rhythm.",

    // Why Rahala
    why_us_tag: "Why Choose Us",
    why_us_title: "What Sets Rahala Through History Apart?",
    why_us_subtitle: "We believe true travel begins when you understand the meaning and connect with the spirit of the place.",
    why_1_title: "Genuine Passion for Egyptian Heritage",
    why_1_desc: "Our team is driven by genuine love for Egyptian civilization and a commitment to representing it with honor.",
    why_2_title: "Distinctive Travel Programs",
    why_2_desc: "We avoid generic itineraries, designing immersive journeys that broaden perspectives and stimulate curiosity.",
    why_3_title: "Deep-Rooted Archaeological Awareness",
    why_3_desc: "We prioritize documented historical facts that elevate respect for ancient monuments and historical treasures.",
    why_4_title: "Engaging Storytelling Approach",
    why_4_desc: "We transform complex archaeological concepts into captivating, accessible narratives for all ages.",
    why_5_title: "Meticulously Crafted Itineraries",
    why_5_desc: "Precision planning of schedules, comfortable transport, and tailored amenities for a seamless journey.",
    why_6_title: "Uncompromising Authenticity",
    why_6_desc: "A genuine reflection of Egypt's true spirit, humanity, and living culture free of artificiality.",
    why_banner_tag: "Our Core Motto",
    why_banner_title: '"Travel is more than reaching a destination. It is discovering the story behind it."',

    // Timeline
    timeline_tag: "Company Milestones",
    timeline_title: "Firm Steps & Forward-Looking Vision",
    timeline_subtitle: "From our official launch in Cairo, we are steadily advancing toward leadership in cultural and archaeological tourism.",
    tl_date_1: "September 25, 2023",
    tl_1_title: "Official Foundation of Rahala Through History",
    tl_1_desc: "Rahala Through History was established as a tourism and archaeological awareness company based in Nasr City, Cairo, to connect travelers with Egypt's heritage.",
    tl_date_future: "Upcoming Milestone",
    tl_2_title: "Expansion of Tourism & Historical Destinations",
    tl_2_desc: "Introducing newly mapped cultural itineraries covering undiscovered archaeological gems across Egyptian deserts, oases, and the Nile.",
    tl_3_title: "Launch of Cultural Events & Educational Programs",
    tl_3_desc: "Hosting interactive workshops, awareness seminars, and community field walks to strengthen public engagement with national heritage.",
    tl_4_title: "Future Growth in Exploratory Expeditions",
    tl_4_desc: "Developing integrated expeditions to welcome history lovers and explorers from across the globe to the heart of Egypt.",

    // Call to Action
    cta_tag: "Start Your Next Adventure",
    cta_title: "Your Next Journey Has a Story",
    cta_desc: "Join Rahala Through History and discover Egypt from a different perspective.. where history comes alive with every step.",
    cta_btn_contact: "Contact Us",
    cta_btn_destinations_text: "Explore Destinations",

    // Contact
    contact_tag: "Contact Us",
    contact_title: "We Are Delighted to Answer Your Inquiries",
    contact_subtitle: "Reach out to us directly via Phone or WhatsApp, or visit our office in Nasr City, Cairo.",
    contact_company_label: "Company Name",
    contact_company_val: "Rahala Through History (رحّالة عبر التاريخ)",
    contact_activity_val: "Tourism Company and Archaeological Awareness",
    contact_address_label: "Headquarters Address",
    contact_address_val: "73 Abu Dawoud Al-Zahery Street, Next to Al Ahly Club, Nasr City, Cairo, Egypt",
    contact_phone_label: "Phone / WhatsApp",
    contact_phone_val: "01016643479",
    contact_whatsapp_btn: "Chat on WhatsApp Instantly",
    contact_call_btn: "Direct Phone Call",
    contact_social_label: "Social Media Identity",
    contact_social_val: "Rahala Through History | رحّالة عبر التاريخ",

    // Contact Form
    form_title: "Send Your Inquiry or Book a Trip",
    form_subtitle: "Fill in your details and our team will connect with you via WhatsApp with full details.",
    form_name_label: "Full Name *",
    form_name_placeholder: "Enter your full name",
    form_phone_label: "Phone / WhatsApp *",
    form_service_label: "Service or Destination of Interest",
    opt_historical: "Historical Tours",
    opt_archaeological: "Archaeological Awareness",
    opt_cultural: "Cultural Tours",
    opt_educational: "Educational Trips",
    opt_heritage: "Heritage Experiences",
    opt_recreational: "Recreational Trips",
    opt_custom: "Custom Trip Coordination / General Inquiry",
    form_message_label: "Message / Inquiry Details",
    form_msg_placeholder: "Provide any preferences, group size, preferred dates, or special requests...",
    form_submit_btn: "Send Inquiry via WhatsApp",
    cta_whatsapp_now: "Chat via WhatsApp",
    float_wa_tooltip: "Chat with us on WhatsApp",

    // Footer
    footer_desc: "A tourism company and archaeological awareness organization dedicated to creating exploratory journeys connecting people with Egypt's history, monuments, and heritage.",
    footer_social_label: "Follow us on social media:",
    footer_links_title: "Quick Links",
    footer_services_title: "Our Services",
    footer_contact_title: "Contact Info",
    footer_est: "Established: September 25, 2023",
    footer_rights: "All Rights Reserved.",
    footer_slogan: "Rahala Through History — Travel, Discover, Experience the Story.",

    // Modal
    modal_highlights_title: "Destination Highlights & Key Experiences:",
    modal_book_btn: "Book Your Trip to this Destination via WhatsApp",

    // Ad
    ad_skip: "Skip Ad",
    ad_close: "Close Ad"
  }
};

// --------------------------------------------------------------------------
// 2. DESTINATION DETAILS DATA STORE (For Interactive Modals)
// --------------------------------------------------------------------------
const destinationDetails = {
  cairo: {
    titleAr: "القاهرة | عاصمة التاريخ والتراث",
    titleEn: "Cairo | Capital of History & Heritage",
    img: "https://images.unsplash.com/photo-1572252009286-268acec5ca0a?auto=format&fit=crop&w=1000&q=80",
    tagAr: "تاريخي وثقافي",
    tagEn: "Historic & Cultural",
    descAr: "مدينة الألف مئذنة، مهد الحضارات، وموطن المتاحف القومية وأهرامات الجيزة الخالدة. تجمع القاهرة بين عبق التاريخ الفرعوني والإسلامي ونبض الحياة العصرية.",
    descEn: "The city of a thousand minarets, cradle of civilizations, and home to national museums and the eternal Pyramids of Giza, seamlessly blending ancient heritage with vibrant modern life.",
    highlightsAr: [
      "جولات أهرامات الجيزة وهضبة الأهرام مع شروحات أثرية معمقة",
      "زيارات المتحف المصري بالتحرير والمتحف القومي للحضارة المصرية",
      "جولات قلعة صلاح الدين الأيوبي وجامع محمد علي",
      "استكشاف أحياء القاهرة التاريخية وأسواقها التراثية"
    ],
    highlightsEn: [
      "Giza Pyramids and Plateau expeditions with detailed archaeological briefings",
      "Visits to the Egyptian Museum in Tahrir and the National Museum of Egyptian Civilization (NMEC)",
      "Exploration of the Citadel of Saladin and the Mosque of Muhammad Ali",
      "Heritage walks through Cairo's historic quarters and vibrant bazaars"
    ]
  },
  "islamic-cairo": {
    titleAr: "القاهرة الإسلامية | جوهرة العمارة والتراث",
    titleEn: "Islamic Cairo | Jewel of Medieval Architecture",
    img: "images/islamic-cairo.jpg",
    tagAr: "عمارة وتراث",
    tagEn: "Architecture & Heritage",
    descAr: "شارع المعز لدين الله الفاطمي وخان الخليلي، حيث تتجمع أعظم مجموعة من الآثار الإسلامية في العالم، من مساجد ومضائف ومدارس وبوابات أثرية تعود للعصور الفاطمية والمملوكية.",
    descEn: "Al-Mu'izz Street and Khan el-Khalili, home to the greatest concentration of medieval Islamic architectural treasures, including Fatimid, Ayyubid, and Mamluk mosques, schools, and gates.",
    highlightsAr: [
      "مسار شارع المعز من باب الفتوح إلى باب زويلة",
      "مجموعة السلطان قلاوون ومسجد الحاكم بأمر الله",
      "جولة خان الخليلي وحي الصاغة ومقاهي التراث",
      "التعرف على فنون الأرابيسك والعمارة والمشربيات"
    ],
    highlightsEn: [
      "Al-Mu'izz historic corridor walk from Bab al-Futuh to Bab Zuweila",
      "Sultan Qalawun complex and Al-Hakim bi-Amr Allah Mosque",
      "Khan el-Khalili artisan market tour and historical coffeehouses",
      "Study of Arabesque woodcraft, mashrabiya architecture, and stone carvings"
    ]
  },
  "old-cairo": {
    titleAr: "مجمع الأديان | التلاقي والتاريخ المشترك",
    titleEn: "Old Cairo | The Interfaith Complex & Historic Fort",
    img: "images/religious-complex.jpg",
    tagAr: "مجمع الأديان",
    tagEn: "Interfaith Heritage",
    descAr: "منطقة مجمع الأديان وحصن بابليون الروماني، حيث تتجاور أقدم الكنائس القبطية وجامع عمرو بن العاص أول جامع في إفريقيا ومعبد بن عزرا، في نموذج فريد للتسامح والتاريخ المشترك.",
    descEn: "The Roman Babylon Fortress and Religious Complex, where ancient Coptic churches, the Mosque of Amr ibn al-Aas, and Ben Ezra Synagogue stand side-by-side in unique peaceful coexistence.",
    highlightsAr: [
      "الكنيسة المعلقة وكنيسة أبي سرجة (مغارة العائلة المقدسة)",
      "جامع عمرو بن العاص، أول مسجد شُيّد في إفريقيا",
      "المتحف القبطي وحصن بابليون الروماني",
      "معبد بن عزرا وتاريخ الطوائف القديمة في مصر"
    ],
    highlightsEn: [
      "The Hanging Church and Church of St. Sergius (Holy Family crypt)",
      "Mosque of Amr ibn al-Aas, the first mosque built in Africa",
      "The Coptic Museum and surviving towers of the Roman Babylon Fortress",
      "Ben Ezra Synagogue and centuries of shared cultural history"
    ]
  },
  alexandria: {
    titleAr: "الإسكندرية | عروس البحر المتوسط",
    titleEn: "Alexandria | Pearl of the Mediterranean",
    img: "images/alexandria.jpg",
    tagAr: "عروس المتوسط",
    tagEn: "Mediterranean Heritage",
    descAr: "مدينة الإسكندر الأكبر، منارة الفكر القديم، وعاصمة مصر الهيلينستية والرومانية. تشتهر بقلعة قايتباي المقامة على أطلال الفنار القديم ومكتبة الإسكندرية الحديثة والآثار الغارقة.",
    descEn: "Founded by Alexander the Great, the beacon of ancient knowledge and capital of Greco-Roman Egypt, famous for Qaitbay Citadel, Bibliotheca Alexandrina, and sunken coastal antiquities.",
    highlightsAr: [
      "مكتبة الإسكندرية ومتاحفها وصروحها الثقافية",
      "قلعة قايتباي وموقع منارة الإسكندرية الأسطورية",
      "مقابر كوم الشقافة الرومانية وعمود السواري",
      "جولة الكورنيش التاريخي والمسرح الروماني بكوم الدكة"
    ],
    highlightsEn: [
      "Bibliotheca Alexandrina and its specialized historical museums",
      "Citadel of Qaitbay overlooking the site of the ancient Pharos Lighthouse",
      "Catacombs of Kom El Shoqafa and Pompey's Pillar",
      "Corniche heritage walk and the Roman Amphitheatre at Kom El Dikka"
    ]
  },
  luxor: {
    titleAr: "الأقصر | طيبة عاصمة الفراعنة العظام",
    titleEn: "Luxor | Ancient Thebes & The Open-Air Museum",
    img: "images/luxor.jpg",
    tagAr: "أعظم متحف مفتوح",
    tagEn: "World's Greatest Open Museum",
    descAr: "عاصمة مصر في عصر الدولة الحديثة، تضم ثلث آثار العالم. معابد الكرنك العظيمة ومعبد الأقصر بالبر الشرقي، ومقابر وادي الملوك ومعبد حتشبسوت بالبر الغربي.",
    descEn: "The ancient capital of the New Kingdom holding a vast portion of world antiquities. Featuring the majestic Karnak & Luxor Temples, Valley of the Kings, and Hatshepsut Temple.",
    highlightsAr: [
      "مجمع معابد الكرنك وطريق الكباش الملحمي",
      "معبد الأقصر وتجربة الإضاءة الليلية الساحرة",
      "مقابر وادي الملوك والملكات ومعبد الدير البحري",
      "تجربة المنطاد الطائر فوق آثار البر الغربي مع شروق الشمس"
    ],
    highlightsEn: [
      "Karnak Temple complex and the monumental Avenue of Sphinxes",
      "Luxor Temple and its breathtaking illuminated night vista",
      "Tombs of the Valley of the Kings, Queens, and Deir el-Bahari",
      "Sunrise hot air balloon flight over West Bank archaeological wonders"
    ]
  },
  aswan: {
    titleAr: "أسوان | بوابة النيل وسحر الجنوب",
    titleEn: "Aswan | Southern Gateway & Nile Cataracts",
    img: "images/aswan.jpg",
    tagAr: "سحر النيل الهادئ",
    tagEn: "Tranquil Nile Magic",
    descAr: "مدينة الجرانيت ومعبد إيزيس في جزيرة فيلة، وسد أسوان العالي، والجزر النيلية المحاطة بالصخور الطبيعية في مشهد بانورامي هادئ ومبهر.",
    descEn: "The jewel of southern Egypt, famed for Philae Island Temple, the Unfinished Obelisk, the High Dam, and tranquil Nile felucca sailing around granite cataracts.",
    highlightsAr: [
      "معبد فيلة ومسلة الجرانيت الناقصة",
      "جولة الفلوكة النيلية ومحمية سالوجا وغزال",
      "متحف النوبة التراثي والقرى المحيطة",
      "السد العالي وبحيرة ناصر الشاسعة"
    ],
    highlightsEn: [
      "Philae Temple of Isis and the ancient Unfinished Granite Obelisk",
      "Nile felucca cruise around Saluga and Ghazal protected islands",
      "The Nubian Museum and surrounding cultural monuments",
      "The Aswan High Dam and the expanse of Lake Nasser"
    ]
  },
  nubia: {
    titleAr: "النوبة | أرض الذهب والتراث الحي",
    titleEn: "Nubia | Land of Gold & Living Traditions",
    img: "images/nubia.jpg",
    tagAr: "تراث وألوان",
    tagEn: "Heritage & Living Culture",
    descAr: "قرى غرب سهيل وسهل النوبة، حيث المنازل النوبية الملونة بزخارفها المستوحاة من الطبيعة والبيئة، والتقاليد واللغة النوبية الأصيلة وكرم الضيافة الفريد.",
    descEn: "Gharb Soheil and authentic Nubian villages, distinguished by colorful domed architecture, vibrant natural motifs, traditional heritage, and heartwarming southern hospitality.",
    highlightsAr: [
      "زيارة قرية غرب سهيل والبيوت النوبية التقليدية",
      "التعرف على التراث والموسيقى واللغة النوبية",
      "سوق المنتجات والحرف اليدوية النوبية والتوابل",
      "تجارب الشاي والضيافة النوبية على ضفاف النيل"
    ],
    highlightsEn: [
      "Visits to Gharb Soheil village and authentic decorated Nubian homes",
      "Introduction to Nubian music, folklore, and indigenous language",
      "Artisan markets for handmade Nubian crafts, woven baskets, and spices",
      "Traditional tea gatherings on the tranquil banks of the Nile"
    ]
  },
  siwa: {
    titleAr: "واحة سيوة | سحر الصحراء وتاريخ الإسكندر",
    titleEn: "Siwa Oasis | Desert Magic & Oracle Temple",
    img: "images/siwa.jpg",
    tagAr: "واحة الأساطير",
    tagEn: "Oasis of Legends",
    descAr: "واحة منعزلة في قلب الصحراء الغربية تحتفظ بهويتها الأمازيغية الفريدة، وتضم معبد الوحي حيث توج الإسكندر الأكبر، وقلعة شالي التاريخية، وبحيرات الملح الطبيعية.",
    descEn: "A secluded oasis in the Western Desert preserving its unique Amazigh heritage, home to the Temple of the Oracle where Alexander the Great was crowned, Shali Fortress, and salt lakes.",
    highlightsAr: [
      "معبد آمون (الوحي) وجبل الموتى التاريخي",
      "قلعة شالي المبنية من مادة الكرشيف العتيقة",
      "السباحة في بحيرات الملح وعين كليوباترا الطبيعية",
      "سفاري بحر الرمال الأعظم والتخييم البدوي في الصحراء"
    ],
    highlightsEn: [
      "Temple of the Oracle (Amun) and the historic Mountain of the Dead",
      "Shali Fortress constructed from ancient kershef salt-clay bricks",
      "Floating in therapeutic crystal-clear salt lakes and Cleopatra's Spring",
      "Great Sand Sea 4x4 desert safari and Bedouin starry camping"
    ]
  },
  fayoum: {
    titleAr: "الفيوم | وادي الحيتان والطبيعة الساحرة",
    titleEn: "Fayoum | Wadi Al-Hitan & Scenic Lakes",
    img: "images/fayoum.jpg",
    tagAr: "طبيعة وحفريات",
    tagEn: "Nature & Fossil Heritage",
    descAr: "أقدم وأقرب واحة للقاهرة، تجمع بين التاريخ والحفريات الجيولوجية النادرة في وادي الحيتان المصنف من اليونسكو، وبحيرة قارون، وشلالات وادي الريان، وقرية تونس للفخار.",
    descEn: "The closest oasis to Cairo, combining 40-million-year-old prehistoric marine fossils at UNESCO-listed Wadi Al-Hitan, Lake Qarun, Wadi El-Rayan waterfalls, and Tunis Pottery Village.",
    highlightsAr: [
      "محمية وادي الحيتان ومتحف الحفريات والتغير المناخي",
      "شلالات وادي الريان وبحيرة قارون وسواقي الهدير",
      "قرية تونس وورش صناعة الفخار اليدوي والأنشطة البيئية",
      "رحلات التزحلق على الرمال بجوار بحيرة ماجيك ليك"
    ],
    highlightsEn: [
      "Wadi Al-Hitan fossil reserve and Climate Change Open Museum",
      "Wadi El-Rayan waterfalls, Lake Qarun, and ancient waterwheels",
      "Tunis artisan village and pottery workshop experiences",
      "Sandboarding down dunes beside the Magic Lake"
    ]
  },
  dahab: {
    titleAr: "دهب | جنة الغوص وجبال سيناء",
    titleEn: "Dahab | Diving Haven & Sinai Mountain Vistas",
    img: "images/dahab.jpg",
    tagAr: "البحر الأحمر وسينا",
    tagEn: "Red Sea & Sinai",
    descAr: "مدينة الاسترخاء والمغامرة على خليج العقبة، تشتهر بموقع البلو هول والكانيون ومحمية أبو جالوم وراس أبو جالوم وبلو لاجون، وسط طبيعة سيناء الخلابة.",
    descEn: "A relaxed coastal town on the Gulf of Aqaba, world-famous for the Blue Hole, the Canyon diving sites, Abu Galum marine reserve, and the Blue Lagoon.",
    highlightsAr: [
      "موقع البلو هول العالمي ومحمية راس أبو جالوم",
      "رحلة البلو لاجون بالقارب والتخييم البحري",
      "مسارات المشي في الكانيون وجبال سيناء الملونة",
      "الأجواء البدوية والاستجمام على الممشى السياحي الهادئ"
    ],
    highlightsEn: [
      "World-famous Blue Hole diving and snorkeling sanctuary",
      "Boat excursion to Abu Galum reserve and the Blue Lagoon",
      "Canyon hiking and colorful rock valley explorations",
      "Authentic Bedouin evenings along the tranquil seaside promenade"
    ]
  },
  sharm: {
    titleAr: "شرم الشيخ | مدينة السلام والشعاب المرجانية",
    titleEn: "Sharm El Sheikh | Marine Reserves & Red Sea Luxury",
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80",
    tagAr: "مدينة السلام",
    tagEn: "Marine Paradise",
    descAr: "درة شواطئ البحر الأحمر، تضم محمية رأس محمد ذات الشهرة العالمية ومحمية نبق والشعاب المرجانية الساحرة، وتجمع بين الفخامة والأنشطة البحرية.",
    descEn: "The premier resort hub of the southern Sinai peninsula, featuring the world-renowned Ras Mohammed National Park, Nabq Reserve, and world-class coral reefs.",
    highlightsAr: [
      "محمية رأس محمد وبحيرة المسحورة وغابات المانجروف",
      "رحلات الغوص والسنوركلينج في مضيق تيران",
      "سفاري صحراء سيناء بالدراجات الرباعية وسهرات البدو",
      "خليج نعمة والسوق القديم ومسجد الصحابة المعماري"
    ],
    highlightsEn: [
      "Ras Mohammed National Park, the Magic Lake, and mangrove forests",
      "Scuba diving and snorkeling expeditions around the Straits of Tiran",
      "Sinai desert quad biking and starry Bedouin dinner evenings",
      "Naama Bay, the Old Market, and the iconic Al-Sahaba Mosque"
    ]
  },
  nuweiba: {
    titleAr: "نويبع | سحر الهدوء والشواطئ البكر",
    titleEn: "Nuweiba | Untamed Tranquility & Colored Canyons",
    img: "images/nuweiba.jpg",
    tagAr: "هدوء وطبيعة بكر",
    tagEn: "Pristine Serenity",
    descAr: "شواطئ بكر هادئة ومخيمات بيئية على شاطئ خليج العقبة، مع قلاع تاريخية كقلعة نويبع، وقربها من الكانيون الملون ووادي الوشواشي الأسطوري.",
    descEn: "A peaceful coastal haven with eco-camps on the Gulf of Aqaba, near historic fortresses, the Colored Canyon, and the freshwater rock pools of Wadi Wishwashi.",
    highlightsAr: [
      "جولة الكانيون الملون بتكويناته الصخرية البديعة",
      "رحلة وادي الوشواشي وعيون المياه العذبة بين الجبال",
      "الإقامة في مخيمات الشاطئ البيئية الهادئة",
      "قلعة نويبع التاريخية وتاريخ قوافل الحج القديمة"
    ],
    highlightsEn: [
      "Colored Canyon trek with dramatic natural geological formations",
      "Wadi Wishwashi hidden freshwater mountain pools",
      "Relaxed eco-lodge beach camping away from city noise",
      "Historic Nuweiba Fortress along ancient pilgrimage routes"
    ]
  },
  portsaid: {
    titleAr: "بورسعيد | المدينة الباسلة وبوابة القناة",
    titleEn: "Port Said | Heroic Port & Suez Canal Gateway",
    img: "images/portsaid.jpg",
    tagAr: "المدخل الشمالي للقناة",
    tagEn: "Suez Canal Gateway",
    descAr: "المدينة التاريخية الواقعة على المدخل الشمالي لقناة السويس، بطرازها المعماري الكولونيالي الإيطالي والفرنسي الخشبي، ومعديات القناة المجانية وتاريخ نضالها الوطني.",
    descEn: "The heroic Mediterranean port at the northern gateway of the Suez Canal, marked by 19th-century French colonial wooden architecture, historic ferries, and proud national history.",
    highlightsAr: [
      "مبنى هيئة قناة السويس التاريخي والممشى السياحي المطل على السفن",
      "ركوب المعدية بين بورسعيد وبورفؤاد ورؤية جبال الملاحات",
      "متحف بورسعيد الحربي ومتحف النصر للفن الحديث",
      "جولة العمارة التاريخية والتسوق في الأسواق الحرة"
    ],
    highlightsEn: [
      "Historic Suez Canal Authority headquarters and ship-viewing walkway",
      "Canal ferry ride between Port Said and Port Fouad & the Salt Mountains",
      "Port Said Military Museum and Victory Modern Art Museum",
      "Colonial architectural walk and traditional coastal markets"
    ]
  },
  ismailia: {
    titleAr: "الإسماعيلية | مدينة الحدائق وعبق القناة",
    titleEn: "Ismailia | Garden City & Canal History",
    img: "images/ismailia.jpg",
    tagAr: "مدينة السحر والجمال",
    tagEn: "The Garden City",
    descAr: "مدينة الحدائق الغناء والشوارع المشجرة على ضفاف بحيرة التمساح، شُيدت إبان حفر قناة السويس وتضم منزل دي لسبس ومتحف آثار الإسماعيلية العريق.",
    descEn: "The tranquil Garden City on the shores of Lake Timsah, established during the Suez Canal construction, featuring historic French villas, De Lesseps House, and archaeological treasures.",
    highlightsAr: [
      "متحف آثار الإسماعيلية وفسيفساء العصور القديمة",
      "منزل فرديناند دي لسبس وحي الإفرنج بطرازه الفرنسي",
      "بحيرة التمساح وشواطئ الفيروز الهادئة",
      "طريق نمرة 6 والمجرى الملاحي لقناة السويس الجديدة"
    ],
    highlightsEn: [
      "Ismailia Museum of Antiquities and ancient Greco-Roman mosaics",
      "Ferdinand de Lesseps historic residence and French colonial district",
      "Lake Timsah shoreline and tranquil coastal promenades",
      "Number 6 crossing point overlooking the Suez Canal maritime waterway"
    ]
  },
  wadidegla: {
    titleAr: "وادي دجلة | محمية جيولوجية في قلب القاهرة",
    titleEn: "Wadi Degla | Prehistoric Canyon in Cairo",
    img: "images/wadidegla.jpg",
    tagAr: "محمية جيولوجية",
    tagEn: "Geological Canyon",
    descAr: "محمية طبيعية فريدة تقع في منطقة المعادي بالقاهرة، تمتد لأكثر من 60 كيلومتراً وتضم تكوينات جيرية يعود عمرها لملايين السنين، ومسارات هايكنج مميزة.",
    descEn: "A pristine geological canyon reserve located in Maadi, Cairo, boasting 50-million-year-old limestone rock formations, desert wildlife, and popular hiking/biking trails.",
    highlightsAr: [
      "مسارات الهايكنج والمشي في قلب الكانيون الجيري",
      "جولات الدراجات الجبلية (Mountain Biking)",
      "جلسات تأمل وتخييم نهاري وسط سكون الطبيعة",
      "دراسة التكوينات الجيولوجية وحفريات العصر الأيوسيني"
    ],
    highlightsEn: [
      "Scenic hiking and trekking through winding limestone canyon cliffs",
      "Mountain biking across natural desert tracks",
      "Daytime nature relaxation and peaceful outdoor gatherings",
      "Geological field observation of 50-million-year-old Eocene fossils"
    ]
  }
};

// --------------------------------------------------------------------------
// 3. APPLICATION STATE & INITIALIZATION
// --------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  seedBlogCachesFromLocal();
  initTheme();
  initLanguage();
  initNavigation();
  initScrollAnimations();
  initDestinationFilters();
  initDestinationModal();
  if (document.getElementById('trips-summary') || document.getElementById('trips-page-grid')) loadPublicTrips();
  initBlogEngine();
  initStandaloneContentPage();
  initContactForm();
  initScrollTop();
  initCurrentYear();
  initNewsTicker();
  handleOpenBookLink();
  initInterstitialAd();
  if (document.getElementById('blog-featured') || document.getElementById('blog-grid')) {
    loadBlogData();
  }
});

// Current active language state ('ar' or 'en')
let currentLang = 'ar';

// --------------------------------------------------------------------------
// WHATSAPP CONFIG — single source of truth for every WhatsApp button on the site.
// The number must be in full international format WITH the country code and
// WITHOUT any "+", spaces, or leading zeros of the country code.
//   Local number: 01016643479
//   International: +20 10 1664 3479  ->  wa.me number = 201016643479
// Real UAE/Egypt 20-prefixed numbers go here; keep it identical everywhere so
// the same standard link opens a normal chat for BOTH regular WhatsApp and
// WhatsApp Business users, on mobile and desktop.
// --------------------------------------------------------------------------
let RAHALA_WHATSAPP_NUMBER = '201016643479';

// Standard WhatsApp chat link. `wa.me` is the canonical, device-compatible
// format that opens the regular chat for both WhatsApp and WhatsApp Business
// recipients. Optional ?text= pre-fills a message.
function buildWhatsAppLink(text) {
  const base = 'https://wa.me/' + RAHALA_WHATSAPP_NUMBER;
  if (text) return base + '?text=' + encodeURIComponent(text);
  return base;
}

// --------------------------------------------------------------------------
// 4. THEME CONTROLLER (Dark / Light Mode)
// --------------------------------------------------------------------------
function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const metaThemeColor = document.querySelector('meta[name="theme-color"]');
  
  // Default is dark mode unless user previously chose light mode
  const savedTheme = localStorage.getItem('rahala_theme') || 'dark';
  applyTheme(savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(newTheme);
      localStorage.setItem('rahala_theme', newTheme);
    });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', theme === 'dark' ? '#0a0e17' : '#ffffff');
    }
  }
}

// --------------------------------------------------------------------------
// 5. LANGUAGE & i18n CONTROLLER (Arabic / English)
// --------------------------------------------------------------------------
function initLanguage() {
  const langToggleBtn = document.getElementById('lang-toggle');
  const langLabel = document.getElementById('lang-label');

  applySiteSettings();

  // Check saved language preference or default to Arabic
  const requestedLang = new URLSearchParams(window.location.search).get('lang');
  const savedLang = localStorage.getItem('rahala_lang');
  setLanguage(requestedLang === 'ar' || requestedLang === 'en' ? requestedLang : (savedLang || 'ar'));

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      const nextLang = currentLang === 'ar' ? 'en' : 'ar';
      setLanguage(nextLang);
      localStorage.setItem('rahala_lang', nextLang);
    });
  }

  function setLanguage(lang) {
    currentLang = lang;
    const isAr = lang === 'ar';
    const dict = translations[lang];

    // 1. Update HTML tag direction and language attributes
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', isAr ? 'rtl' : 'ltr');

    // 2. Update language switcher button label (shows alternate target)
    if (langLabel) {
      langLabel.textContent = isAr ? 'EN' : 'عربي';
    }

    // 3. Update all data-i18n elements
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    // 4. Update data-i18n-attr elements (for placeholders, meta, etc.)
    document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      const spec = el.getAttribute('data-i18n-attr');
      const [attrName, key] = spec.split(':');
      if (attrName && key && dict[key]) {
        el.setAttribute(attrName, dict[key]);
      }
    });

    // 5. Update browser document title
    const pageTitleKey = document.body.dataset.pageTitleKey || 'meta_title';
    if (dict[pageTitleKey]) document.title = dict[pageTitleKey];

    // 6. Refresh Blog & Latest Posts rendering in the selected language
    if (typeof renderLatestPosts === 'function') {
      renderLatestPosts();
    }
    if (typeof renderHomeBookShelf === 'function') renderHomeBookShelf();
    if (typeof renderBlogGrid === 'function') {
      const activeFilterBtn = document.querySelector('.blog-filter-btn.active');
      const activeCat = activeFilterBtn ? activeFilterBtn.getAttribute('data-blog-category') : 'all';
      renderBlogGrid(activeCat);
    }
    if (typeof renderBookBlogGrid === 'function') renderBookBlogGrid(document.querySelector('[data-book-category].active')?.dataset.bookCategory || 'all');
    if (typeof renderPublicTrips === 'function') renderPublicTrips(publicTripsCache);
    // 7. Refresh news ticker in the selected language
    if (typeof window.__tickerLangCallback === 'function') {
      window.__tickerLangCallback(lang);
    }
  }

  window.__setLanguage = setLanguage;
}

// --------------------------------------------------------------------------
// 6. NAVIGATION & HEADER CONTROLLER
// --------------------------------------------------------------------------
function initNavigation() {
  const header = document.getElementById('header');
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileOverlay = document.getElementById('mobile-overlay');
  const mobileClose = document.getElementById('mobile-close');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav__link');
  const navLinks = document.querySelectorAll('.nav__link');
  const sections = document.querySelectorAll('section[id], header[id="hero"]');

  // Sticky header background transition
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
    highlightActiveNavLink();
  }, { passive: true });

  // Highlight active link on scroll
  function highlightActiveNavLink() {
    let currentId = '';
    const scrollPos = window.scrollY + 180;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  }

  // Mobile Drawer Toggle Actions
  function openMobileMenu() {
    mobileDrawer.classList.add('is-open');
    mobileOverlay.classList.add('is-open');
    mobileToggle.classList.add('is-active');
    mobileToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    mobileDrawer.classList.remove('is-open');
    mobileOverlay.classList.remove('is-open');
    mobileToggle.classList.remove('is-active');
    mobileToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (mobileToggle) mobileToggle.addEventListener('click', openMobileMenu);
  if (mobileClose) mobileClose.addEventListener('click', closeMobileMenu);
  if (mobileOverlay) mobileOverlay.addEventListener('click', closeMobileMenu);

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // Escape key closes mobile menu
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
      closeMobileMenu();
    }
  });
}

// --------------------------------------------------------------------------
// 7. SCROLL REVEAL ANIMATIONS (IntersectionObserver)
// --------------------------------------------------------------------------
function initScrollAnimations() {
  const revealElements = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = entry.target.getAttribute('data-delay') || 0;
          setTimeout(() => {
            entry.target.classList.add('is-revealed');
          }, delay);
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
  } else {
    // Fallback for older browsers
    revealElements.forEach(el => el.classList.add('is-revealed'));
  }
}

// --------------------------------------------------------------------------
// 8. DESTINATIONS CATEGORY FILTERS
// --------------------------------------------------------------------------
function initDestinationFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const destCards = document.querySelectorAll('.dest-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active from all buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      destCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.classList.remove('is-hidden');
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });
}

// --------------------------------------------------------------------------
// 9. DESTINATION DETAIL MODAL (Interactive Exploration)
// --------------------------------------------------------------------------
function initDestinationModal() {
  const modal = document.getElementById('destination-modal');
  const modalOverlay = document.getElementById('modal-overlay');
  const modalClose = document.getElementById('modal-close');
  const modalImg = document.getElementById('modal-img');
  const modalTag = document.getElementById('modal-tag');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalWhatsAppBtn = document.getElementById('modal-whatsapp-btn');

  // Attach click listeners to all open-modal buttons
  document.querySelectorAll('[data-open-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const destId = btn.getAttribute('data-open-modal');
      openModal(destId);
    });
  });

  function openModal(destId) {
    const data = destinationDetails[destId];
    if (!data) return;

    const isAr = currentLang === 'ar';

    modalImg.src = data.img;
    modalImg.alt = isAr ? data.titleAr : data.titleEn;
    modalTag.textContent = isAr ? data.tagAr : data.tagEn;
    modalTitle.textContent = isAr ? data.titleAr : data.titleEn;
    modalDesc.textContent = isAr ? data.descAr : data.descEn;

    // Populate Highlights
    modalHighlights.innerHTML = '';
    const highlights = isAr ? data.highlightsAr : data.highlightsEn;
    highlights.forEach(item => {
      const li = document.createElement('li');
      li.textContent = item;
      modalHighlights.appendChild(li);
    });

    // Formulate pre-filled WhatsApp link
    const destinationName = isAr ? data.titleAr : data.titleEn;
    const waText = isAr 
      ? `مرحباً، أود الاستفسار وحجز رحلة إلى وجهة: ${destinationName} مع رحّالة عبر التاريخ.`
      : `Hello, I would like to inquire and book a journey to: ${destinationName} with Rahala Through History.`;
    
    modalWhatsAppBtn.href = buildWhatsAppLink(waText);

    // Display modal
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalOverlay) modalOverlay.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });
}

// --------------------------------------------------------------------------
// 10. CONTACT / INQUIRY FORM TO WHATSAPP DISPATCHER
// --------------------------------------------------------------------------
function initContactForm() {
  const form = document.getElementById('inquiry-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('form-name').value.trim();
    const phone = document.getElementById('form-phone').value.trim();
    const serviceSelect = document.getElementById('form-service');
    const serviceText = serviceSelect.options[serviceSelect.selectedIndex].text;
    const message = document.getElementById('form-message').value.trim();

    if (!name || !phone) {
      alert(currentLang === 'ar' ? 'يرجى إدخال الاسم ورقم الهاتف للمتابعة.' : 'Please enter your name and phone number to continue.');
      return;
    }

    // Format Structured WhatsApp Inquiry Message
    let waMessage = '';
    if (currentLang === 'ar') {
      waMessage = `*استفسار جديد من موقع رحّالة عبر التاريخ*\n\n` +
                  `👤 *الاسم:* ${name}\n` +
                  `📱 *الهاتف:* ${phone}\n` +
                  `🏛 *الخدمة / الوجهة:* ${serviceText}\n` +
                  (message ? `📝 *التفاصيل:* ${message}\n\n` : `\n`) +
                  `يرجى تزويدي بكافة التفاصيل والبرامج المتاحة. شكراً لكم!`;
    } else {
      waMessage = `*New Inquiry from Rahala Through History Website*\n\n` +
                  `👤 *Name:* ${name}\n` +
                  `📱 *Phone:* ${phone}\n` +
                  `🏛 *Service / Destination:* ${serviceText}\n` +
                  (message ? `📝 *Details:* ${message}\n\n` : `\n`) +
                  `Please provide me with full itinerary details and availability. Thank you!`;
    }

    // Official WhatsApp URL for official phone: 01016643479 (+201016643479)
    const targetUrl = buildWhatsAppLink(waMessage);
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  });
}

// --------------------------------------------------------------------------
// 11. SCROLL TO TOP BUTTON
// --------------------------------------------------------------------------
function initScrollTop() {
  const scrollTopBtn = document.getElementById('scroll-top');
  if (!scrollTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add('is-visible');
    } else {
      scrollTopBtn.classList.remove('is-visible');
    }
  }, { passive: true });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// --------------------------------------------------------------------------
// 12. DYNAMIC YEAR
// --------------------------------------------------------------------------
function initCurrentYear() {
  const yearElement = document.getElementById('current-year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

// --------------------------------------------------------------------------
// 12b. INTERSTITIAL AD — TWO SEPARATE STAGES, NEVER SIMULTANEOUS
// Stage 1 (Video ONLY popup): plays 30s total. The Supabase ad row controls when
// skipping becomes available; untouched, the video runs the full 30s. Just
// before the image stage, the entire video modal is hidden and its
// video stopped.
// Stage 2 (Image ONLY popup): launched as a brand-new popup after the video
// modal is gone. Shows just the image for 15s; first 5s are mandatory with no
// close control, then the X button appears. Untouched, it auto-closes after
// the full 15s. Overlay / Escape never bypass the mandatory periods.
// The two stages never coexist on screen: Video alone -> gone -> Image alone.
// --------------------------------------------------------------------------
function initInterstitialAd() {
  let adVideoEnabled = false;
  let adImageEnabled = true;

  const videoModal = document.getElementById('ad-modal');
  const imageModal = document.getElementById('ad-image-modal');
  if (!videoModal || !imageModal) return;

  const video = document.getElementById('ad-video');
  if (video) video.preload = 'none';
  const skipBtn = document.getElementById('ad-modal-skip');
  const imgCountdownEl = document.getElementById('ad-img-countdown');
  const imgCountdownNum = document.getElementById('ad-img-countdown-num');
  const imgCloseBtn = document.getElementById('ad-img-close');

  const VIDEO_TOTAL_SECONDS = 30;
  let videoSkipAfterSeconds = 10;
  const IMAGE_TOTAL_SECONDS = 15;
  const IMAGE_CLOSE_AFTER_SECONDS = 5;

  let timer = null;
  let phaseTimeoutId = null;
  let videoAd = null;
  let imageAd = null;
  // True only once the image's mandatory 5 seconds have passed, so overlay /
  // Escape / X can dismiss. Forces viewing otherwise.
  let canDismiss = false;

  function clearCountdown() {
    if (timer) { clearInterval(timer); timer = null; }
  }

  function clearPhaseTimeout() {
    if (phaseTimeoutId) { clearTimeout(phaseTimeoutId); phaseTimeoutId = null; }
  }

  function clearAllTimers() {
    clearCountdown();
    clearPhaseTimeout();
  }

  // Stage 1 helpers — video modal only.
  function showVideoModal() {
    videoModal.classList.add('is-open');
    videoModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function hideVideoModal() {
    videoModal.classList.remove('is-open');
    videoModal.setAttribute('aria-hidden', 'true');
  }

  // Stage 2 helpers — separate image modal only.
  function showImageModal() {
    imageModal.classList.add('is-open');
    imageModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function hideImageModal() {
    imageModal.classList.remove('is-open');
    imageModal.setAttribute('aria-hidden', 'true');
  }

  function unlockBodyScroll() {
    document.body.style.overflow = '';
  }

  function finishVideoStage() {
    hideVideoModal();
    clearAllTimers();
    if (video) video.pause();
    unlockBodyScroll();
  }

  // Stage 2 — Image ONLY, launched as a brand-new popup after the video modal
  // has been fully closed. Image stays 15s: 5s mandatory, then close (X).
  function startImageStage() {
    // Remove any trace of the video stage first.
    hideVideoModal();
    clearAllTimers();
    if (video) video.pause();
    canDismiss = false;

    // Start the separate image popup.
    skipBtn.hidden = true;
    imgCloseBtn.hidden = true;
    imgCountdownEl.hidden = false;
    imgCountdownNum.textContent = IMAGE_CLOSE_AFTER_SECONDS;
    showImageModal();

    // First 5 seconds mandatory (no close control).
    let remaining = IMAGE_CLOSE_AFTER_SECONDS;
    timer = setInterval(() => {
      remaining -= 1;
      if (remaining > 0) {
        imgCountdownNum.textContent = remaining;
        return;
      }
      clearCountdown();
      imgCountdownEl.hidden = true;
      imgCloseBtn.hidden = false;
      canDismiss = true;
    }, 1000);

    // Auto-close after the full 15 seconds.
    phaseTimeoutId = setTimeout(() => {
      hideImageModal();
      clearAllTimers();
      unlockBodyScroll();
      if (video) video.pause();
    }, IMAGE_TOTAL_SECONDS * 1000);
  }

  // Stage 1 — Video ONLY. Plays 30s; the configured delay controls Skip Ad.
  function openAd() {
    // Disabled stage: skip straight past it without touching the stage code.
    if (!adVideoEnabled) {
      if (adImageEnabled) { startImageStage(); return; }
      unlockBodyScroll();
      return;
    }
    clearAllTimers();
    skipBtn.hidden = true;
    imgCloseBtn.hidden = true;
    canDismiss = false;
    if (video) {
      video.hidden = false;
      video.play().catch(() => {});
    }
    showVideoModal();

    const showSkipButton = () => {
      skipBtn.hidden = false;
    };
    if (videoSkipAfterSeconds === 0) {
      showSkipButton();
    } else {
      let remaining = videoSkipAfterSeconds;
      timer = setInterval(() => {
        remaining -= 1;
        if (remaining > 0) return;
        clearCountdown();
        showSkipButton();
      }, 1000);
    }

    phaseTimeoutId = setTimeout(() => {
      if (adImageEnabled) startImageStage();
      else finishVideoStage();
    }, VIDEO_TOTAL_SECONDS * 1000);
  }

  // Dismiss the image stage only (canDismiss is true after the 5s).
  function dismissImage() {
    if (!canDismiss) return;
    hideImageModal();
    clearAllTimers();
    unlockBodyScroll();
    if (video) video.pause();
  }

  if (skipBtn) {
    skipBtn.addEventListener('click', () => {
      if (adImageEnabled) startImageStage();
      else finishVideoStage();
    });
  }
  if (imgCloseBtn) imgCloseBtn.addEventListener('click', dismissImage);
  document.getElementById('ad-image-modal-overlay')?.addEventListener('click', dismissImage);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && imageModal.classList.contains('is-open') && canDismiss) {
      dismissImage();
    }
  });

  function applyRemoteAds(rows) {
    videoAd = rows.find(row => row.type === 'video' && row.active);
    imageAd = rows.find(row => row.type === 'image' && row.active);
    adVideoEnabled = Boolean(videoAd);
    adImageEnabled = Boolean(imageAd);

    if (videoAd) {
      const skipAfter = Number(videoAd.skip_after_seconds);
      videoSkipAfterSeconds = Number.isFinite(skipAfter)
        ? Math.min(VIDEO_TOTAL_SECONDS, Math.max(0, skipAfter))
        : videoSkipAfterSeconds;
      video.src = videoAd.media_url;
      video.load();
    }
    if (imageAd) {
      const image = document.getElementById('ad-stage-image');
      if (image) image.src = imageAd.media_url;
    }
  }

  const adRequest = typeof DataService !== 'undefined' && DataService.getAds
    ? DataService.getAds()
    : Promise.resolve(null);
  const adTimeout = new Promise(resolve => setTimeout(() => resolve(undefined), 1500));
  Promise.race([adRequest, adTimeout]).then(rows => {
    if (Array.isArray(rows)) applyRemoteAds(rows);
    if (video) video.preload = adVideoEnabled ? 'auto' : 'none';
    if (!adVideoEnabled && !adImageEnabled) return;

    const sessionKey = 'rahala_ad_seen_session';
    try {
      if (sessionStorage.getItem(sessionKey)) return;
      sessionStorage.setItem(sessionKey, '1');
    } catch (error) {}
    setTimeout(openAd, 800);
  }).catch(error => {
    console.warn('[Ads] Could not configure interstitial ad:', error.message);
  });
}

// --------------------------------------------------------------------------
// 13. BLOG & ARCHAEOLOGICAL AWARENESS ENGINE
// --------------------------------------------------------------------------

// Default Rich Articles Data across 4 Categories
const defaultBlogPosts = [
  {
    id: "egyptian-army-old-kingdom",
    category: "ancient",
    date: "2024-05-15",
    authorAr: "عفاف محمد البقاشي",
    authorEn: "Afaf Mohamed El-Bakashi",
    readTimeAr: "8 دقائق قراءة",
    readTimeEn: "8 min read",
    img: "images/army-egypt-article.jpg",
    titleAr: "الحروب والجيش في مصر القديمة — حكاية القوة والصمود عبر التاريخ (عصر الدولة القديمة)",
    titleEn: "Wars and the Army in Ancient Egypt — A Tale of Power and Resilience (Old Kingdom Era)",
    excerptAr: "تُعد الحضارة المصرية القديمة واحدة من أقدم الحضارات التي عرفت نظاماً سياسياً وإدارياً وعسكرياً متطوراً. لم يكن الجيش المصري مجرد قوة تُستخدم في الحروب، بل كان مؤسسة مهمة من مؤسسات الدولة؛ حيث ارتبط بحماية حدود البلاد والدفاع عنها.",
    excerptEn: "The ancient Egyptian civilization stands as one of the earliest to develop an advanced political, administrative and military system. The Egyptian army was not merely a force used in warfare, but an important institution of the state linked to protecting and defending the nation's borders.",
    contentAr: `
      <p><strong>بقلم: عفاف محمد البقاشي</strong></p>
      <p>تُعد الحضارة المصرية القديمة واحدة من أقدم الحضارات التي عرفت نظاماً سياسياً وإدارياً وعسكرياً متطوراً. لم يكن الجيش المصري مجرد قوة تُستخدم في الحروب، بل كان مؤسسة مهمة من مؤسسات الدولة؛ حيث ارتبط بحماية حدود البلاد والدفاع عنها، ثم تطور مع الوقت ليصبح أداة رئيسة لتأمين المصالح المصرية وتوسيع نفوذ الدولة خارج وادي النيل.</p>
      <p>وقد اختلفت طبيعة الجيش المصري باختلاف الظروف السياسية والتاريخية التي مرت بها البلاد؛ ففي الفترات التي تمتعت فيها مصر بالاستقرار الداخلي، اعتمد الجيش بدقة على حماية الحدود وتأمين المناطق الحيوية، بينما زاد دوره بصورة كبيرة خلال فترات الصراع والتوسع.</p>
      <h3>نشأة الجيش المصري وتطوره</h3>
      <p>لم يظهر الجيش المصري بصورة منتظمة فجأة، وإنما مر بمراحل تطور ارتبطت بنشأة الدولة المصرية نفسها. فمع توحيد البلاد وقيم الدولة المركزية، أصبح من الضروري وجود قوة قادرة على حماية السلطة وتأمين الحدود. وكانت جغرافية مصر عاملاً مهماً في تشكيل نظامها العسكري، مما جعل حماية المداخل الطبيعية للبلاد أمراً أساسياً.</p>
      <h3>العناصر الرئيسية في الجيش:</h3>
      <ul>
        <li>جنود التعبئة الذين يتم استدعاؤهم عند الحاجة.</li>
        <li>القوات المرتبطة بحكام الأقاليم لحفظ الأمن المحلي.</li>
      </ul>
      <p>ومع تطور الإدارة المركزية، ازدادت قدرة الدولة على تنظيم القوات وتوفير الأسلحة والمؤن. ولم تكن الحروب ظاهرة ثابتة في كل العصور، بل كانت تزداد أو تقل وفقاً لحالة الدولة وعلاقتها بجيرانها.</p>
      <h3>تنظيم الجيش والقيادة العسكرية</h3>
      <p>كان الملك في قمة السلطة العسكرية في الدولة، والمسؤول الأول عن اتخاذ القرارات المتعلقة بالحملات العسكرية، بينما تولى كبار القادة والموظفين تنفيذ هذه الأوامر. وقد ظهر عدد من المناصب والألقاب العسكرية التي تدل على مستوى عالٍ من التنظيم الإداري.</p>
      <p>ولم يكن الجيش منفصلاً عن مؤسسات الدولة الأخرى، بل كان مرتبطاً بالوزير والإدارة الملكية. وكان "بيت الأسلحة" من المؤسسات المهمة في الإدارة العسكرية منذ الأسرة الثالثة؛ حيث تولى الشؤون الإمدادية للجيش. وفي الأسرة الخامسة، ظهر تنظيم عسكري يراعي تقسيم الوجهين البحري والقبلي لتنظيم الموارد. كما كان بناء السفن جزءاً أصيلاً من النشاط العسكري لنقل الجنود والمعدات عبر النيل، وقد أسند الملوك — مثل الملك بيبي الأول — إدارة هذه الحملات وتجهيزها إلى حكام الأقاليم والقادة الموثوقين (مثل القائد "وني")، مما يوضح ارتباط النشاط العسكري بالخبرات الإدارية في الأقاليم.</p>
      <h3>الأسلحة ووسائل النقل</h3>
      <p>استخدم الجيش المصري في عصر الدولة القديمة مجموعة من الأسلحة التي تناسبت مع طبيعة القتال آنذاك، ومن أهمها:</p>
      <ul>
        <li>القوس والسهام: من أهم أسلحة الرماية للقتال من مسافات بعيدة.</li>
        <li>الرماح: استخدمت في القتال المباشر واختراق صفوف الأعداء.</li>
        <li>العصي والمشاوك: أسلحة بسيطة للقتال القريب.</li>
        <li>الفؤوس والخناجر: استخدمت في الاشتباكات التلاحمية.</li>
        <li>الدروع: خشبية أو مغطاة بالجلود لحماية الجنود.</li>
        <li>السفن الحربية والنهرية: لعبت دوراً محورياً في نقل القوات، والمؤن، والذخائر.</li>
      </ul>
      <h3>دور الجيش في حماية حدود مصر</h3>
      <p>كان الهدف الأساسي للجيش هو حماية حدود البلاد. ورغم أن الموقع الجغرافي وفر حماية طبيعية بالصحاري والبحر المتوسط، إلا أن التهديدات الحدودية كانت قائمة، وتجلت في ثلاث مناطق رئيسية:</p>
      <ul>
        <li>الحدود الجنوبية: مناطق النوبة وتأمين الشلالات.</li>
        <li>الحدود الشرقية: المناطق الصحراوية وسيناء لتأمين مناجم التلبيس والمواد الخام.</li>
        <li>الحدود الغربية: المناطق التي تسكنها الجماعات الليبية.</li>
      </ul>
      <h3>الحملات في بلاد النوبة</h3>
      <p>كانت بلاد النوبة من أهم المناطق التي ارتبطت بالنشاط العسكري المصري في عصر الدولة القديمة؛ لنفوذها الجغرافي ولأنها طريق للتجارة والوصول إلى مناجم الذهب والموارد الطبيعية. لم تهدف الحملات المصرية حينها إلى الاحتلال الاستيطاني، بل إلى تأمين الطرق التجارية، وتأديب الجماعات الثائرة، والحفاظ على الهيبة المصرية. كما شارك عناصر من النوبيين أنفسهم ضمن صفوف القوات المصرية، مما يوضح أن العلاقة لم تكن مجرد صراع عسكري بل شملت التجارة والتحالفات العسكرية.</p>
      <h3>الجيش في أواخر الدولة القديمة</h3>
      <p>بلغ النشاط العسكري أوجَه في الأسرة السادسة، وتحديداً في عهدي الملكين (بيبي الأول) و(مرنـرع)، وظهرت شخصيات قيادية بارزة مثل القائد (وني). ومع ذلك، بدأت الدولة القديمة في أواخر هذه الفترة تعاني من مشكلات الاقتصاد وتراجع السلطة المركزية، مما أدى إلى زيادة نفوذ حكام الأقاليم وتحديات جسيمة واجهها الجيش لحماية البلاد داخلياً وخارجياً.</p>
      <h3>خاتمة</h3>
      <p>كانت المؤسسة العسكرية جزءاً أساسياً من هيكل الدولة المصرية القديمة، ورغم أنها لم تكن دولة توسعية امبراطورية في هذا العصر كما أصبحت لاحقاً في الدولة الحديثة، إلا أن تنظيمها العسكري واللوجستي وضع اللبنات الأولى لواحد من أعظم جيوش العالم القديم.</p>
      <h3>المراجع:</h3>
      <p>سليم حسن: موسوعة مصر القديمة (الجزء الثاني)، مؤسسة هنداوي.<br>عبد الرحمن زكي: الجيش في مصر القديمة، الهيئة المصرية العامة للكتاب، مصر، 2015.<br>مُرَاجعة تاريخيّة وتدقيق لُغوي: محمد محمود الرف<br>وذلك تحت إشراف مبادرة رحّالة عبر التاريخ والنقابة المهنية للسياحيين في مصر لنشر الوعي الثقافي والأثري.<br>مؤسس المبادرة: أ. سميحة محمود.</p>
    `,
    contentEn: `
      <p>The ancient Egyptian civilization is one of the earliest civilizations to develop an advanced political, administrative and military system. The Egyptian army was not merely a force used in warfare but an important state institution linked to protecting the nation's borders, evolving over time into a key instrument for securing Egyptian interests and extending state influence beyond the Nile Valley.</p>
      <p>The nature of the Egyptian army varied according to the political and historical circumstances the country passed through; during periods of internal stability the army focused on border protection, while its role increased significantly during periods of conflict and expansion.</p>
    `
  },
];

// LocalStorage Helper for Blog Posts
function getBlogPosts() {
  const stored = localStorage.getItem('rahala_blog_posts');
  let storedPosts = [];
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) storedPosts = parsed;
    } catch (e) {
      console.warn('Could not parse stored blog posts, using defaults.');
    }
  }
  // The default posts are the authoritative source for the public blog. Their stored
  // copies are rebuilt/reset to the canonical data (so stale images/text never return),
  // while any stored post not present in the defaults is dropped permanently.
  const defaultIds = new Set(defaultBlogPosts.map(p => p && p.id));
  const rebuilt = defaultBlogPosts.map(d => {
    const existing = storedPosts.find(p => p && p.id === d.id);
    return existing ? Object.assign({}, existing, d) : d;
  });
  // Persist the cleaned, canonical list so deleted articles never reappear.
  localStorage.setItem('rahala_blog_posts', JSON.stringify(rebuilt));
  return rebuilt;
}

function saveBlogPosts(posts) {
  localStorage.setItem('rahala_blog_posts', JSON.stringify(posts));
}

const bookBlogStorageKey = 'rahala_book_blog_posts';

// Books published via the Admin "إضافة 6 كتب" batch publisher. Kept separate from
// the default Library books and from the single-book "publish" flow so that existing
// books are never overwritten or cleared. All batch books are history-category.
const batchBooksStorageKey = 'rahala_batch_book_books';

function getBatchBooks() {
  try {
    const arr = JSON.parse(localStorage.getItem(batchBooksStorageKey) || '[]');
    return Array.isArray(arr) ? arr : [];
  } catch (e) { return []; }
}

function saveBatchBooks(books) {
  localStorage.setItem(batchBooksStorageKey, JSON.stringify(books || []));
}

// Default Library books — always available to every visitor, even if Supabase is off.
const defaultLibraryBooks = [
  {
    id: 'book-sharh-al-ajrumiyyah',
    category: 'miscellaneous',
    date: '2026-08-28',
    authorAr: 'العلامة محمد بن محمد بن داود الصنهاجي (نظم)',
    authorEn: 'Ibn Ajurrum (Author) - Al-Ajrumiyyah',
    img: 'images/ajrumiyyah-cover.jpg',
    titleAr: 'شرح نظم الآجرومية',
    titleEn: 'Explanation of the Ajrumiyyah Verses',
    excerptAr: 'شرح منظوم في قواعد النحو والصرف على متن الآجرومية، يقدّم قواعد اللغة العربية بأسلوب نظمي واضح وميسّر للدارسين.',
    excerptEn: 'A versified explanation of Ajurrumiyyah covering Arabic grammar rules in a clear, easy-to-follow poetic form for learners.',
    contentAr: '<p>هذا الكتاب شرح نظمي لمتن الآجرومية في قواعد النحو العربي، يقدّم أبجديات الإعراب وأقسام الكلام بأسلوب منظوم يسهل الحفظ والفهم.</p>',
    contentEn: '<p>This book is a versified explanation of the Ajurrumiyyah text on Arabic grammar, presenting the basics of syntax in an easy poetic form.</p>',
    pdfUrl: 'books/sharh-al-ajrumiyyah.pdf'
  },
  {
    id: 'book-ancient-egypt',
    category: 'history',
    date: '2026-08-29',
    authorAr: 'احمد صالح',
    authorEn: 'احمد صالح',
    img: 'images/ancient-egypt-cover.jpg',
    titleAr: 'التحنيط فلسفة الخلود في مصر القديمة',
    titleEn: 'التحنيط فلسفة الخلود في مصر القديمة',
    excerptAr: 'دراسة في فن التحنيط عند قدماء المصريين، أسراره وأساليبه ومدلوله الديني والحضاري في مصر الفرعونية.',
    excerptEn: 'A study of the art of mummification among the ancient Egyptians: its secrets, techniques, and its religious and civilizational significance in Pharaonic Egypt.',
    contentAr: '<p>كتاب يستعرض فن التحنيط في مصر القديمة، من الأساليب العملية المستخدمة إلى المعتقدات الدينية التي جعلت من حفظ الجسد أساساً لرحلة الخلود في الحضارة المصرية.</p>',
    contentEn: '<p>A book exploring the art of mummification in ancient Egypt, from the practical techniques used to the religious beliefs that made preserving the body essential to the journey of eternity in Egyptian civilization.</p>',
    pdfUrl: 'books/ancient-egypt-book.pdf'
  },
  {
    id: 'book-theban-tombs',
    category: 'history',
    date: '2026-08-30',
    authorAr: 'ديتهلم آيجنر (ترجمة حسين نصر الدين)',
    authorEn: 'Diethelm Eigner (translated by Hussein Nasr El-Din)',
    img: 'images/ancient-egypt-book2-cover.jpg',
    titleAr: 'مقابر طيبة في العصر المتأخر',
    titleEn: 'Theban Tombs in the Late Period',
    excerptAr: 'دراسة أثرية في مقابر طيبة في العصر المتأخر، تأليف ديتهلم آيجنر وترجمة حسين نصر الدين، تستعرض العمارة الجنائزية والمدافن الطيبية وأسرارها الحضارية.',
    excerptEn: 'An archaeological study of the Theban tombs in the Late Period, by Diethelm Eigner and translated by Hussein Nasr El-Din, exploring the funerary architecture and heritage of the Theban necropolis.',
    contentAr: '<p>مقابر طيبة في العصر المتأخر — دراسة أثرية متخصصة للمؤلف ديتهلم آيجنر، من ترجمة حسين نصر الدين، تستعرض مقابر مدينة طيبة وخصائصها المعمارية والجنائزية خلال العصر المتأخر من الحضارة المصرية.</p>',
    contentEn: '<p>Theban Tombs in the Late Period — a specialized archaeological study by Diethelm Eigner, translated by Hussein Nasr El-Din, examining the tombs of Thebes and their funerary and architectural features in the Late Period of Egyptian civilization.</p>',
    pdfUrl: 'books/ancient-egypt-book2.pdf'
  },
  {
    id: 'book-ancient-egypt-3',
    category: 'history',
    date: '2026-08-30',
    authorAr: 'إيمان أحمد أبو بكر',
    authorEn: 'Eman Ahmed Abo Bakr',
    img: 'images/ancient-egypt-book3-cover.jpg',
    titleAr: 'النظافة في الحياة اليومية عند المصريين القدماء',
    titleEn: 'Hygiene in the Daily Life of the Ancient Egyptians',
    excerptAr: 'كتاب يدرس ممارسات النظافة في الحياة اليومية عند المصريين القدماء، من تأليف إيمان أحمد أبو بكر، ويسلط الضوء على العادات والسلوكيات الصحية في الحضارة المصرية القديمة.',
    excerptEn: 'A book studying hygiene practices in the daily life of the ancient Egyptians, by Eman Ahmed Abo Bakr, shedding light on the cleanliness habits and health practices of ancient Egyptian civilization.',
    contentAr: '<p>النظافة في الحياة اليومية عند المصريين القدماء — دراسة تأليف إيمان أحمد أبو بكر تستعرض ممارسات وعادات النظافة في الحياة اليومية للمصريين القدماء وأثرها على صحتهم وثقافتهم.</p>',
    contentEn: '<p>Hygiene in the Daily Life of the Ancient Egyptians — a study by Eman Ahmed Abo Bakr examining the cleanliness habits and practices in the daily life of the ancient Egyptians and their impact on health and culture.</p>',
    pdfUrl: 'books/ancient-egypt-book3.pdf'
  },
  {
    id: 'book-ancient-egypt-4',
    category: 'history',
    date: '2026-08-30',
    authorAr: 'سليم حسن',
    authorEn: 'Salim Hassan',
    img: 'images/ancient-egypt-book4-cover.jpg',
    titleAr: 'أقسام مصر الجغرافية في العهد الفرعوني',
    titleEn: 'Geographical Regions of Egypt in the Pharaonic Era',
    excerptAr: 'دراسة للمؤرخ الكبير سليم حسن تعرض أقسام مصر الجغرافية في العهد الفرعوني، وتسلط الضوء على توزيع الأقاليم وخصائصها الطبيعية في الحضارة المصرية القديمة.',
    excerptEn: 'A study by the great historian Salim Hassan presenting the geographical regions of Egypt in the Pharaonic era, highlighting the distribution of the provinces and their natural features in ancient Egyptian civilization.',
    contentAr: '<p>أقسام مصر الجغرافية في العهد الفرعوني — دراسة للمؤرخ والأثري سليم حسن تستعرض التقسيمات الجغرافية لمصر في العصر الفرعوني وأثرها في حياة الدولة المصرية القديمة واقتصادها وإدارتها.</p>',
    contentEn: '<p>Geographical Regions of Egypt in the Pharaonic Era — a study by the historian and archaeologist Salim Hassan examining the geographical divisions of Egypt in the Pharaonic age and their impact on the life, economy and administration of the ancient Egyptian state.</p>',
    pdfUrl: 'books/ancient-egypt-book4.pdf'
  },
  {
    id: 'book-m3-muhammad-ali',
    category: 'history',
    date: '2026-08-31',
    authorAr: 'د.سليمان الغنام',
    authorEn: 'Dr. Suleiman Al-Ghannam',
    img: 'images/m3.jpg',
    titleAr: 'سياسة محمد علي باشا التوسعية',
    titleEn: 'The Expansionist Policy of Muhammad Ali Pasha',
    excerptAr: 'دراسة تاريخية عن سياسة محمد علي باشا التوسعية وأهدافها وآثارها على مصر والمنطقة، من تأليف د.سليمان الغنام.',
    excerptEn: 'A historical study of the expansionist policy of Muhammad Ali Pasha, its aims and its impact on Egypt and the region, by Dr. Suleiman Al-Ghannam.',
    contentAr: '<p>سياسة محمد علي باشا التوسعية — دراسة تاريخية تحلل أهداف محمد علي باشا التوسعية ومراحلها ونتائجها على مصر ودول المنطقة خلال العصر الحديث.</p>',
    contentEn: '<p>The Expansionist Policy of Muhammad Ali Pasha — a historical study analysing the aims, phases and consequences of Muhammad Ali\'s expansionist policy on Egypt and the surrounding states in the modern era.</p>',
    pdfUrl: 'books/m3.pdf'
  },
  {
    id: 'book-m4-assyrian-torture',
    category: 'history',
    date: '2026-08-31',
    authorAr: 'د.نعيم عوده',
    authorEn: 'Dr. Naeem Awdah',
    img: 'images/m4.jpg',
    titleAr: 'سياسة التعذيب والموت في التاريخ الاشوري',
    titleEn: 'The Policy of Torture and Death in Assyrian History',
    excerptAr: 'دراسة في التاريخ الأشوري تتناول سياسة التعذيب والموت وأساليبها ودلالاتها في حضارة آشور، من تأليف د.نعيم عوده.',
    excerptEn: 'A study in Assyrian history examining the policy of torture and death, its methods and significance in Assyrian civilisation, by Dr. Naeem Awdah.',
    contentAr: '<p>سياسة التعذيب والموت في التاريخ الاشوري — دراسة تاريخية تبين ممارسات التعذيب والموت في الدولة الآشورية ودورها في السياسة والمجتمع.</p>',
    contentEn: '<p>The Policy of Torture and Death in Assyrian History — a historical study showing the practices of torture and death in the Assyrian state and their role in politics and society.</p>',
    pdfUrl: 'books/m4.pdf'
  },
  {
    id: 'book-m5-burji-mamluks',
    category: 'history',
    date: '2026-08-31',
    authorAr: 'د.عصام علي أحمد',
    authorEn: 'Dr. Essam Ali Ahmed',
    img: 'images/m5.jpg',
    titleAr: 'سلطنة المماليك البرجية',
    titleEn: 'The Burji Mamluk Sultanate',
    excerptAr: 'دراسة حول سلطنة المماليك البرجية وأحوالها السياسية والعسكرية والاقتصادية، من تأليف د.عصام علي أحمد.',
    excerptEn: 'A study of the Burji Mamluk Sultanate and its political, military and economic conditions, by Dr. Essam Ali Ahmed.',
    contentAr: '<p>سلطنة المماليك البرجية — دراسة تاريخية عن نشأة السلطنة البرجية وأبرز سلاطينها وتطورها السياسي والاقتصادي في تاريخ مصر الإسلامية.</p>',
    contentEn: '<p>The Burji Mamluk Sultanate — a historical study of the rise of the Burji sultanate, its most prominent sultans and its political and economic development in the Islamic history of Egypt.</p>',
    pdfUrl: 'books/m5.pdf'
  },
  {
    id: 'book-m6-islamic-conquest',
    category: 'history',
    date: '2026-08-31',
    authorAr: 'د.صلاح الدين محمد',
    authorEn: 'Dr. Salah El-Din Mohamed',
    img: 'images/m6.jpg',
    titleAr: 'قراءة جديدة في الفتح الاسلامى لمصر وموقف الاقباط واليهود منه',
    titleEn: 'A New Reading of the Islamic Conquest of Egypt and the Position of the Copts and Jews toward It',
    excerptAr: 'قراءة جديدة تحليلية في الفتح الإسلامي لمصر وموقف الأقباط واليهود منه، من تأليف د.صلاح الدين محمد.',
    excerptEn: 'A new analytical reading of the Islamic conquest of Egypt and the position of the Copts and Jews toward it, by Dr. Salah El-Din Mohamed.',
    contentAr: '<p>قراءة جديدة في الفتح الاسلامى لمصر وموقف الاقباط واليهود منه — دراسة تحليلية تعيد النظر في أحداث الفتح الإسلامي لمصر وفي مواقف الأقباط واليهود خلال تلك الفترة.</p>',
    contentEn: '<p>A New Reading of the Islamic Conquest of Egypt and the Position of the Copts and Jews toward It — an analytical study reconsidering the events of the Islamic conquest of Egypt and the positions of the Copts and Jews during that period.</p>',
    pdfUrl: 'books/m6.pdf'
  },
  {
    id: 'book-m7-beni-hassan',
    category: 'history',
    date: '2026-08-31',
    authorAr: 'عبد الغفار شديد',
    authorEn: 'Abdel Ghaffar Shadid',
    img: 'images/m7.jpg',
    titleAr: 'مقابر بني حسن في مصر الوسطى',
    titleEn: 'The Beni Hassan Necropolis in Middle Egypt',
    excerptAr: 'دراسة أثرية عن مقابر بني حسن في مصر الوسطى ومميزاتها المعمارية والفنية، من تأليف عبد الغفار شديد.',
    excerptEn: 'An archaeological study of the Beni Hassan necropolis in Middle Egypt and its architectural and artistic features, by Abdel Ghaffar Shadid.',
    contentAr: '<p>مقابر بني حسن في مصر الوسطى — دراسة أثرية تستعرض مقابر بني حسن ومواقعها وعمارتها الجنائزية ورسومها ودلالاتها الحضارية.</p>',
    contentEn: '<p>The Beni Hassan Necropolis in Middle Egypt — an archaeological study presenting the Beni Hassan tombs, their sites, funerary architecture, paintings and cultural significance.</p>',
    pdfUrl: 'books/m7.pdf'
  },
  {
    id: 'book-m8-beni-hassan-image',
    category: 'history',
    date: '2026-08-31',
    authorAr: 'مركز تسجيل الاثار',
    authorEn: 'The Center for Documentation of Antiquities',
    img: 'images/m8.jpg',
    titleAr: 'مقابر بني حسن الصورة والدلالة',
    titleEn: 'The Beni Hassan Tomb: Image and Significance',
    excerptAr: 'دراسة توثق مقابر بني حسن من حيث الصورة والدلالة الفنية والحضارية، من إصدار مركز تسجيل الآثار.',
    excerptEn: 'A documentary study of the Beni Hassan tombs in terms of image and artistic and cultural significance, published by the Center for Documentation of Antiquities.',
    contentAr: '<p>مقابر بني حسن الصورة والدلالة — دراسة من مركز تسجيل الآثار تتناول مشاهد مقابر بني حسن وما تحمله من دلالات فنية وحضارية في مصر القديمة.</p>',
    contentEn: '<p>The Beni Hassan Tomb: Image and Significance — a study by the Center for Documentation of Antiquities exploring the scenes of the Beni Hassan tombs and their artistic and cultural meanings in ancient Egypt.</p>',
    pdfUrl: 'books/m8.pdf'
  },
  {
    id: 'book-antiquities-paper-currency',
    category: 'miscellaneous',
    date: '2026-08-31',
    authorAr: 'TiGo',
    authorEn: 'TiGo',
    img: 'images/antiquities-paper-currency-cover.png',
    titleAr: 'الاثار الموجودة على العملات الورقية',
    titleEn: 'The Antiquities Found on Paper Currency',
    excerptAr: 'كتاب يعرض الآثار المصرية التي ظهرت على العملات الورقية، من تأليف TiGo، ويسلط الضوء على المعالم الأثرية والفرعونية الموثقة في تصميم الأوراق النقدية.',
    excerptEn: 'A book presenting the Egyptian antiquities that appeared on paper currency, by TiGo, highlighting the archaeological and Pharaonic landmarks documented in the design of banknotes.',
    contentAr: '<p>الاثار الموجودة على العملات الورقية — دراسة لعرض الآثار والمعالم المصرية التي جُسدت على العملات الورقية عبر تاريخها، من تأليف TiGo، وتبرز المكانة الحضارية للآثار الفرعونية في الرموز الوطنية المطبوعة على النقود الورقية.</p>',
    contentEn: '<p>The Antiquities Found on Paper Currency — a presentation of the Egyptian antiquities and landmarks depicted on paper currency throughout its history, by TiGo, highlighting the civilizational status of Pharaonic antiquities among the national symbols printed on banknotes.</p>',
    pdfUrl: 'books/antiquities-paper-currency.pdf'
  },
  {
    id: 'book-mamluks-islamic-civilization',
    category: 'history',
    date: '2026-08-31',
    authorAr: 'د. عصام علي أحمد',
    authorEn: 'Dr. Essam Ali Ahmed',
    img: 'images/mamluks-islamic-civilization-cover.jpg',
    titleAr: 'المماليك وحضارة الاسلام',
    titleEn: 'The Mamluks and Islamic Civilization',
    excerptAr: 'كتاب يدرس دور المماليك ومساهمتهم في الحضارة الإسلامية عبر العصور، من تأليف د. عصام علي أحمد.',
    excerptEn: 'A book studying the role of the Mamluks and their contribution to Islamic civilisation across the ages, by Dr. Essam Ali Ahmed.',
    contentAr: '<p>المماليك وحضارة الاسلام — دراسة تاريخية حول دولة المماليك ودورها الحضاري في التاريخ الإسلامي السياسي والثقافي، من تأليف د. عصام علي أحمد.</p>',
    contentEn: '<p>The Mamluks and Islamic Civilization — a historical study of the Mamluk state and its civilisational role in the political and cultural history of Islam, by Dr. Essam Ali Ahmed.</p>',
    pdfUrl: 'books/mamluks-islamic-civilization.pdf'
  },
  {
    id: 'book-mosques-egypt-saints-1',
    category: 'history',
    date: '2026-08-31',
    authorAr: 'د. سعاد ماهر',
    authorEn: 'Dr. Souad Maher',
    img: 'images/mosques-egypt-saints-1-cover.webp',
    titleAr: 'مساجد مصر و أولياء الصالحون (ج1)',
    titleEn: 'Mosques of Egypt and the Righteous Saints (Part 1)',
    excerptAr: 'كتاب يعرض مساجد مصر التاريخية وتراث أولياء الله الصالحين (الجزء الأول)، من تأليف د. سعاد ماهر.',
    excerptEn: 'A book presenting the historic mosques of Egypt and the heritage of the righteous saints (Part One), by Dr. Souad Maher.',
    contentAr: '<p>مساجد مصر و أولياء الصالحون (ج1) — دراسة تتناول أشهر مساجد مصر وأعلام الأولياء الصالحين المرتبطة بها، من تأليف د. سعاد ماهر.</p>',
    contentEn: '<p>Mosques of Egypt and the Righteous Saints (Part 1) — a study of the most famous mosques of Egypt and the righteous saints associated with them, by Dr. Souad Maher.</p>',
    pdfUrl: 'books/mosques-egypt-saints-1.pdf'
  },
  {
    id: 'book-features-modern-contemporary-history',
    category: 'history',
    date: '2026-08-31',
    authorAr: 'جاد طه',
    authorEn: 'Gad Taha',
    img: 'images/features-modern-contemporary-history-cover.webp',
    titleAr: 'معالم التاريخ الحديث والمعاصر',
    titleEn: 'Features of Modern and Contemporary History',
    excerptAr: 'كتاب يستعرض أبرز معالم التاريخ الحديث والمعاصر وتطوراته، من تأليف جاد طه.',
    excerptEn: 'A book presenting the most prominent features and developments of modern and contemporary history, by Gad Taha.',
    contentAr: '<p>معالم التاريخ الحديث والمعاصر — دراسة تاريخية تعرض أهم الأحداث والتحولات في العصر الحديث والمعاصر، من تأليف جاد طه.</p>',
    contentEn: '<p>Features of Modern and Contemporary History — a historical study presenting the most important events and transformations of the modern and contemporary era, by Gad Taha.</p>',
    pdfUrl: 'books/features-modern-contemporary-history.pdf'
  },
  {
    id: 'book-jewelry-ancient-egypt',
    category: 'history',
    date: '2026-08-31',
    authorAr: 'رحّالة عبر التاريخ',
    authorEn: 'Rahala Through History',
    img: 'images/jewelry-ancient-egypt-cover.jpg',
    titleAr: 'الحلي في مصر القديمة',
    titleEn: 'Jewelry in Ancient Egypt',
    excerptAr: 'كتاب يتناول فنون الحلي والزينة وأشكالها ودلالاتها في مصر القديمة.',
    excerptEn: 'A book exploring the art of jewelry and adornment, its forms and significance in ancient Egypt.',
    contentAr: '<p>الحلي في مصر القديمة — دراسة عن الحلي والزينة المصنوعة في مصر القديمة وأنواعها وخاماتها ودلالاتها الثقافية والدينية.</p>',
    contentEn: '<p>Jewelry in Ancient Egypt — a study of the jewelry and adornments crafted in ancient Egypt, their types, materials and cultural and religious significance.</p>',
    pdfUrl: 'books/jewelry-ancient-egypt.pdf'
  },
  {
    id: 'book-crusades-political-preludes',
    category: 'history',
    date: '2026-08-31',
    authorAr: 'د. علية الجنزوري',
    authorEn: 'Dr. Aliya Al-Ganzouri',
    img: 'images/logo.jpg',
    titleAr: 'الحروب الصليبية: المقدمات السياسية',
    titleEn: 'The Crusades: The Political Preludes',
    excerptAr: 'كتاب يدرس المقدمات السياسية للحروب الصليبية وأسبابها وخلفياتها الدولية، من تأليف د. علية الجنزوري.',
    excerptEn: 'A book studying the political preludes of the Crusades, their causes and international background, by Dr. Aliya Al-Ganzouri.',
    contentAr: '<p>الحروب الصليبية: المقدمات السياسية — دراسة تحليلية للمقدمات السياسية والدولية التي سبقت الحروب الصليبية، من تأليف د. علية الجنزوري.</p>',
    contentEn: '<p>The Crusades: The Political Preludes — an analytical study of the political and international preludes that preceded the Crusades, by Dr. Aliya Al-Ganzouri.</p>',
    pdfUrl: 'books/crusades-political-preludes.pdf'
  }
];

function getBookBlogPosts() {
  // Only the default Library books are shown. Any previously stored/published books
  // other than the defaults are ignored and cleared from storage.
  const acceptedIds = new Set(defaultLibraryBooks.map(b => b && b.id));
  try {
    const stored = JSON.parse(localStorage.getItem(bookBlogStorageKey) || '[]');
    const base = Array.isArray(stored) ? stored : [];
    // Keep only the default book(s); merge their canonical data back in.
    const rebuilt = defaultLibraryBooks.map(d => {
      const existing = base.find(b => b && b.id === d.id);
      // Prefer the canonical default PDF path when one exists: an uploaded
      // inline base64/data blob must never override a working server file,
      // otherwise the Read button points to a broken/oversized URL.
      let merged = existing ? Object.assign({}, d, existing) : d;
      if (d && d.pdfUrl && d.pdfUrl.length > 0 && d.pdfUrl.indexOf('data:') !== 0) {
        merged = Object.assign({}, merged, { pdfUrl: d.pdfUrl });
      }
      return merged;
    });
    // If storage still holds non-default books, rewrite it to only the defaults.
    if (base.length !== rebuilt.length || base.some(b => !acceptedIds.has(b && b.id))) {
      localStorage.setItem(bookBlogStorageKey, JSON.stringify(rebuilt));
    }
    // Append books published via the Admin "إضافة 6 كتب" batch publisher so that
    // they appear publicly and immediately, without touching the default Library.
    const batch = getBatchBooks();
    if (batch.length) {
      return rebuilt.concat(batch);
    }
    return rebuilt;
  } catch (error) {
    return defaultLibraryBooks.concat(getBatchBooks());
  }
}

function saveBookBlogPosts(posts) {
  localStorage.setItem(bookBlogStorageKey, JSON.stringify(posts));
}

// --------------------------------------------------------------------------
// ENCYCLOPEDIA SECTION — Library → Encyclopedias → Author → Author's Books
// --------------------------------------------------------------------------
const encyclopediaStorageKey = 'rahala_encyclopedia_books';

// Encyclopedia author registry. Each author has a stable key; books reference
// it via `authorKey` and are displayed in the exact order they are stored.
const encyclopediaAuthors = [
  { key: 'selim-hassan', nameAr: 'د. سليم حسن', nameEn: 'Dr. Salim Hassan', img: 'images/selim-hassan.jpg' },
  { key: 'will-ariel-durant', nameAr: 'ول وآريل ديورانت', nameEn: 'Will & Ariel Durant', img: 'images/will-ariel-durant.jpg' }
];

// Default Encyclopedia books — always available to every visitor, even before any
// book is published via the Admin panel. Books reference the author registry via
// `authorKey` and carry an `order` value so they display in the exact sequence.
const defaultEncyclopediaBooks = [
  {
    id: 'enc-ancient-egypt-part1',
    authorKey: 'selim-hassan',
    order: 1,
    category: 'encyclopedia',
    authorAr: 'د. سليم حسن',
    authorEn: 'Dr. Salim Hassan',
    img: 'images/ancient-egypt-encyclopedia-part1-cover.jpg',
    titleAr: 'موسوعة مصر القديمة - الجزء الأول',
    titleEn: 'Encyclopedia of Ancient Egypt - Part One',
    excerptAr: 'الجزء الأول من موسوعة مصر القديمة للمؤرخ والأثري د. سليم حسن، يستعرض تاريخ مصر الفرعونية وحضارتها العريقة في أولى حلقات هذه الموسوعة العلمية الرائدة.',
    excerptEn: 'Part One of the Encyclopedia of Ancient Egypt by the historian and archaeologist Dr. Salim Hassan, presenting the history and heritage of Pharaonic Egypt in the first volume of this pioneering scholarly encyclopedia.',
    contentAr: '<p>موسوعة مصر القديمة — الجزء الأول، من تأليف المؤرخ والأثري الكبير الدكتور سليم حسن، يقدّم فيه دراسة متأنية لتاريخ مصر في العصور الفرعونية، مسلطاً الضوء على الأسرة الأولى وما ارتبط بها من أصول الحضارة المصرية القديمة.</p>',
    contentEn: '<p>Encyclopedia of Ancient Egypt — Part One, by the great historian and archaeologist Dr. Salim Hassan, offering a thorough study of Egyptian history in the Pharaonic ages, focusing on the First Dynasty and the origins of ancient Egyptian civilization.</p>',
    pdfUrl: 'books/ancient-egypt-encyclopedia-part1.pdf'
  },
  {
    id: 'enc-ancient-egypt-part2',
    authorKey: 'selim-hassan',
    order: 2,
    category: 'encyclopedia',
    authorAr: 'د. سليم حسن',
    authorEn: 'Dr. Salim Hassan',
    img: 'images/ancient-egypt-encyclopedia-part2-cover.jpg',
    titleAr: 'موسوعة مصر القديمة - الجزء الثاني',
    titleEn: 'Encyclopedia of Ancient Egypt - Part Two',
    excerptAr: 'الجزء الثاني من موسوعة مصر القديمة للمؤرخ والأثري د. سليم حسن، متابعةً تاريخ مصر الفرعونية وحضارتها العريقة في حلقات هذه الموسوعة العلمية الرائدة.',
    excerptEn: 'Part Two of the Encyclopedia of Ancient Egypt by the historian and archaeologist Dr. Salim Hassan, continuing the history and heritage of Pharaonic Egypt in this pioneering scholarly encyclopedia.',
    contentAr: '<p>موسوعة مصر القديمة — الجزء الثاني، من تأليف المؤرخ والأثري الكبير الدكتور سليم حسن، يقدّم فيه دراسة متأنية لتاريخ مصر في العصور الفرعونية التالية، مسلطاً الضوء على ما تلته من أسرات وما ارتبط بها من تطورات سياسية وحضارية.</p>',
    contentEn: '<p>Encyclopedia of Ancient Egypt — Part Two, by the great historian and archaeologist Dr. Salim Hassan, offering a thorough study of the following Pharaonic ages, focusing on the successive dynasties and their political and civilizational developments.</p>',
    pdfUrl: 'books/ancient-egypt-encyclopedia-part2.pdf'
  },
  {
    id: 'enc-ancient-egypt-part3',
    authorKey: 'selim-hassan',
    order: 3,
    category: 'encyclopedia',
    authorAr: 'د. سليم حسن',
    authorEn: 'Dr. Salim Hassan',
    img: 'images/ancient-egypt-encyclopedia-part3-cover.jpg',
    titleAr: 'موسوعة مصر القديمة - الجزء الثالث',
    titleEn: 'Encyclopedia of Ancient Egypt - Part Three',
    excerptAr: 'الجزء الثالث من موسوعة مصر القديمة للمؤرخ والأثري د. سليم حسن، متابعةً تاريخ مصر الفرعونية وحضارتها العريقة في حلقات هذه الموسوعة العلمية الرائدة.',
    excerptEn: 'Part Three of the Encyclopedia of Ancient Egypt by the historian and archaeologist Dr. Salim Hassan, continuing the history and heritage of Pharaonic Egypt in this pioneering scholarly encyclopedia.',
    contentAr: '<p>موسوعة مصر القديمة — الجزء الثالث، من تأليف المؤرخ والأثري الكبير الدكتور سليم حسن، يقدّم فيه دراسة متأنية لتاريخ مصر في العصور الفرعونية المتتابعة، مسلطاً الضوء على ما حملته من تطورات سياسية وحضارية ودينية.</p>',
    contentEn: '<p>Encyclopedia of Ancient Egypt — Part Three, by the great historian and archaeologist Dr. Salim Hassan, offering a thorough study of the successive Pharaonic ages, highlighting their political, civilizational and religious developments.</p>',
    pdfUrl: 'books/ancient-egypt-encyclopedia-part3.pdf'
  },
  {
    id: 'enc-ancient-egypt-part4',
    authorKey: 'selim-hassan',
    order: 4,
    category: 'encyclopedia',
    authorAr: 'د. سليم حسن',
    authorEn: 'Dr. Salim Hassan',
    img: 'images/ancient-egypt-encyclopedia-part4-cover.jpg',
    titleAr: 'موسوعة مصر القديمة - الجزء الرابع: عهد الهكسوس وتأسيس الإمبراطورية',
    titleEn: 'Encyclopedia of Ancient Egypt - Part Four: The Hyksos Era and the Founding of the Empire',
    excerptAr: 'الجزء الرابع من موسوعة مصر القديمة للمؤرخ والأثري د. سليم حسن، يستعرض عهد الهكسوس وتأسيس الإمبراطورية المصرية، متابعةً تاريخ مصر الفرعونية في واحدة من أخصب مراحلها السياسية والحضارية.',
    excerptEn: 'Part Four of the Encyclopedia of Ancient Egypt by the historian and archaeologist Dr. Salim Hassan, covering the Hyksos era and the founding of the Egyptian empire in one of the richest political and civilizational phases of Pharaonic history.',
    contentAr: '<p>موسوعة مصر القديمة — الجزء الرابع: عهد الهكسوس وتأسيس الإمبراطورية، من تأليف المؤرخ والأثري الكبير الدكتور سليم حسن، يتناول فيه عصر دخول الهكسوس لمصر وطردهم، وقيام الدولة الحديثة وتأسيس الإمبراطورية المصرية العريقة.</p>',
    contentEn: '<p>Encyclopedia of Ancient Egypt — Part Four: The Hyksos Era and the Founding of the Empire, by the great historian and archaeologist Dr. Salim Hassan, covering the Hyksos entry into Egypt, their expulsion, and the rise of the New Kingdom with the founding of the ancient Egyptian empire.</p>',
    pdfUrl: 'books/ancient-egypt-encyclopedia-part4.pdf'
  },
  {
    id: 'enc-ancient-egypt-part5',
    authorKey: 'selim-hassan',
    order: 5,
    category: 'encyclopedia',
    authorAr: 'د. سليم حسن',
    authorEn: 'Dr. Salim Hassan',
    img: 'images/ancient-egypt-encyclopedia-part5-cover.jpg',
    titleAr: 'موسوعة مصر القديمة - الجزء الخامس: السيادة العالمية والتوحيد',
    titleEn: 'Encyclopedia of Ancient Egypt - Part Five: World Supremacy and Unification',
    excerptAr: 'الجزء الخامس من موسوعة مصر القديمة للمؤرخ والأثري د. سليم حسن، يبين كيف بلغت مصر أوج السيادة العالمية في الدولة الحديثة ورسّخت الوحدة السياسية والحضارية للإمبراطورية المصرية.',
    excerptEn: 'Part Five of the Encyclopedia of Ancient Egypt by the historian and archaeologist Dr. Salim Hassan, showing how Egypt reached the height of world supremacy in the New Kingdom and consolidated the political and civilizational unity of the Egyptian empire.',
    contentAr: '<p>موسوعة مصر القديمة — الجزء الخامس: السيادة العالمية والتوحيد، من تأليف المؤرخ والأثري الكبير الدكتور سليم حسن، يتناول مرحلة بلوغ مصر السيادة العالمية خلال الدولة الحديثة، وسعي ملوكها إلى توحيد البلاد وتأكيد الهيمنة المصرية في الشرق الأدنى القديم.</p>',
    contentEn: '<p>Encyclopedia of Ancient Egypt — Part Five: World Supremacy and Unification, by the great historian and archaeologist Dr. Salim Hassan, covering Egypt\u2019s attainment of world supremacy during the New Kingdom and the efforts of its kings to unify the country and assert Egyptian dominance across the ancient Near East.</p>',
    pdfUrl: 'books/ancient-egypt-encyclopedia-part5.pdf'
  },
  {
    id: 'enc-ancient-egypt-part6',
    authorKey: 'selim-hassan',
    order: 6,
    category: 'encyclopedia',
    authorAr: 'د. سليم حسن',
    authorEn: 'Dr. Salim Hassan',
    img: 'images/ancient-egypt-encyclopedia-part6-cover.jpg',
    titleAr: 'موسوعة مصر القديمة - الجزء السادس: عصر رعمسيس الثاني وقيام الإمبراطورية الثانية',
    titleEn: 'Encyclopedia of Ancient Egypt - Part Six: The Age of Ramesses II and the Rise of the Second Empire',
    excerptAr: 'الجزء السادس من موسوعة مصر القديمة للمؤرخ والأثري د. سليم حسن، يتناول عصر رعمسيس الثاني وقيام الإمبراطورية المصرية الثانية، موثقاً أزهى عصور الدولة الحديثة وأبعدها أثراً.',
    excerptEn: 'Part Six of the Encyclopedia of Ancient Egypt by the historian and archaeologist Dr. Salim Hassan, covering the age of Ramesses II and the rise of the second Egyptian empire, documenting one of the most brilliant and influential eras of the New Kingdom.',
    contentAr: '<p>موسوعة مصر القديمة — الجزء السادس: عصر رعمسيس الثاني وقيام الإمبراطورية الثانية، من تأليف المؤرخ والأثري الكبير الدكتور سليم حسن، يسلط الضوء على عصر رعمسيس الثاني ودوره في قيام الإمبراطورية الثانية، وما شهدته الدولة الحديثة من بناء ومجد عسكري وحضاري.</p>',
    contentEn: '<p>Encyclopedia of Ancient Egypt — Part Six: The Age of Ramesses II and the Rise of the Second Empire, by the great historian and archaeologist Dr. Salim Hassan, highlighting the age of Ramesses II and his role in the rise of the second empire, and the military and civilizational splendor of the New Kingdom.</p>',
    pdfUrl: 'books/ancient-egypt-encyclopedia-part6.pdf'
  },
  {
    id: 'enc-ancient-egypt-part7',
    authorKey: 'selim-hassan',
    order: 7,
    category: 'encyclopedia',
    authorAr: 'د. سليم حسن',
    authorEn: 'Dr. Salim Hassan',
    img: 'images/ancient-egypt-encyclopedia-part7-cover.jpg',
    titleAr: 'موسوعة مصر القديمة - الجزء السابع: عصر أسرة مرنبتاح ورعمسيس الثالث ولمحة في تاريخ لوبية',
    titleEn: 'Encyclopedia of Ancient Egypt - Part Seven: The Age of the Merenptah Dynasty and Ramesses III, with a Glimpse into the History of Libya',
    excerptAr: 'الجزء السابع من موسوعة مصر القديمة للمؤرخ والأثري د. سليم حسن، يتناول عصر أسرة مرنبتاح ورعمسيس الثالث، مع لمحة مخصصة في تاريخ لوبية وعلاقاتها بمصر الفرعونية.',
    excerptEn: 'Part Seven of the Encyclopedia of Ancient Egypt by the historian and archaeologist Dr. Salim Hassan, covering the age of the Merenptah dynasty and Ramesses III, with a dedicated glimpse into the history of Libya and its relations with Pharaonic Egypt.',
    contentAr: '<p>موسوعة مصر القديمة — الجزء السابع: عصر أسرة مرنبتاح ورعمسيس الثالث ولمحة في تاريخ لوبية، من تأليف المؤرخ والأثري الكبير الدكتور سليم حسن، يتناول فيه عصر خلفاء رعمسيس الثاني، وأعمال رعمسيس الثالث الدفاعية والحضارية، ويلقي الضوء على تاريخ لوبية وصلاتها بمصر.</p>',
    contentEn: '<p>Encyclopedia of Ancient Egypt — Part Seven: The Age of the Merenptah Dynasty and Ramesses III, with a Glimpse into the History of Libya, by the great historian and archaeologist Dr. Salim Hassan, covering the successors of Ramesses II, the defensive and civilizational achievements of Ramesses III, and shedding light on the history of Libya and its ties to Egypt.</p>',
    pdfUrl: 'books/ancient-egypt-encyclopedia-part7.pdf'
  },
  {
    id: 'enc-ancient-egypt-part8',
    authorKey: 'selim-hassan',
    order: 8,
    category: 'encyclopedia',
    authorAr: 'د. سليم حسن',
    authorEn: 'Dr. Salim Hassan',
    img: 'images/ancient-egypt-encyclopedia-part8-cover.jpg',
    titleAr: 'موسوعة مصر القديمة - الجزء الثامن: نهاية عصر الرعامسة وقيام دولة الكهنة بطيبة في عهد الأسرة الواحدة والعشرين',
    titleEn: 'Encyclopedia of Ancient Egypt - Part Eight: The End of the Ramesside Age and the Rise of the Priest-Kings of Thebes in the Twenty-First Dynasty',
    excerptAr: 'الجزء الثامن من موسوعة مصر القديمة للمؤرخ والأثري د. سليم حسن، يتناول نهاية عصر الرعامسة وقيام دولة الكهنة بطيبة في عهد الأسرة الواحدة والعشرين، مسلطاً الضوء على تحول مراكز السلطة في مصر القديمة.',
    excerptEn: 'Part Eight of the Encyclopedia of Ancient Egypt by the historian and archaeologist Dr. Salim Hassan, covering the end of the Ramesside age and the rise of the priest-kings of Thebes during the Twenty-First Dynasty, highlighting the shift of power centers in ancient Egypt.',
    contentAr: '<p>موسوعة مصر القديمة — الجزء الثامن: نهاية عصر الرعامسة وقيام دولة الكهنة بطيبة في عهد الأسرة الواحدة والعشرين، من تأليف المؤرخ والأثري الكبير الدكتور سليم حسن، يتناول تراجع سلطة الرعامسة وبروز كهنوت آمون بطيبة كقوة سياسية، وما رافق ذلك من تحولات في بنية الدولة المصرية القديمة.</p>',
    contentEn: '<p>Encyclopedia of Ancient Egypt — Part Eight: The End of the Ramesside Age and the Rise of the Priest-Kings of Thebes in the Twenty-First Dynasty, by the great historian and archaeologist Dr. Salim Hassan, covering the decline of Ramesside authority and the emergence of the Amun priesthood of Thebes as a political power, along with the resulting transformations in the structure of the ancient Egyptian state.</p>',
    pdfUrl: 'books/ancient-egypt-encyclopedia-part8.pdf'
  },
  {
    id: 'enc-ancient-egypt-part9',
    authorKey: 'selim-hassan',
    order: 9,
    category: 'encyclopedia',
    authorAr: 'د. سليم حسن',
    authorEn: 'Dr. Salim Hassan',
    img: 'images/ancient-egypt-encyclopedia-part9-cover.jpg',
    titleAr: 'موسوعة مصر القديمة - الجزء التاسع: نهاية الأسرة الواحدة والعشرين وحكم دولة اللوبيين لمصر حتى بداية العهد الأثيوبي ولمحة في تاريخ العبرانيين',
    titleEn: 'Encyclopedia of Ancient Egypt - Part Nine: The End of the Twenty-First Dynasty, the Libyan Rule of Egypt until the Beginning of the Ethiopian Era, and a Glimpse into the History of the Hebrews',
    excerptAr: 'الجزء التاسع من موسوعة مصر القديمة للمؤرخ والأثري د. سليم حسن، يستعرض نهاية الأسرة الواحدة والعشرين وحكم دولة اللوبيين لمصر حتى بداية العهد الأثيوبي، مع لمحة في تاريخ العبرانيين.',
    excerptEn: 'Part Nine of the Encyclopedia of Ancient Egypt by the historian and archaeologist Dr. Salim Hassan, covering the end of the Twenty-First Dynasty and the Libyan rule of Egypt until the beginning of the Ethiopian era, with a glimpse into the history of the Hebrews.',
    contentAr: '<p>موسوعة مصر القديمة — الجزء التاسع: نهاية الأسرة الواحدة والعشرين وحكم دولة اللوبيين لمصر حتى بداية العهد الأثيوبي ولمحة في تاريخ العبرانيين، من تأليف المؤرخ والأثري الكبير الدكتور سليم حسن، يتابع فيه مرحلة حكم الملوك اللوبيين لمصر، تمهيداً لقيام العهد الأثيوبي، مع عرض مستقل لتاريخ العبرانيين.</p>',
    contentEn: '<p>Encyclopedia of Ancient Egypt — Part Nine: The End of the Twenty-First Dynasty, the Libyan Rule of Egypt until the Beginning of the Ethiopian Era, and a Glimpse into the History of the Hebrews, by the great historian and archaeologist Dr. Salim Hassan, following the period of Libyan kings over Egypt before the rise of the Ethiopian era, together with an independent account of the history of the Hebrews.</p>',
    pdfUrl: 'books/ancient-egypt-encyclopedia-part9.pdf'
  },
  {
    id: 'enc-ancient-egypt-part10',
    authorKey: 'selim-hassan',
    order: 10,
    category: 'encyclopedia',
    authorAr: 'د. سليم حسن',
    authorEn: 'Dr. Salim Hassan',
    img: 'images/ancient-egypt-encyclopedia-part10-cover.jpg',
    titleAr: 'موسوعة مصر القديمة - الجزء العاشر: تاريخ السودان المقارن إلى أوائل عهد بيعنخي',
    titleEn: 'Encyclopedia of Ancient Egypt - Part Ten: A Comparative History of Sudan up to the Early Reign of Piankhy',
    excerptAr: 'الجزء العاشر من موسوعة مصر القديمة للمؤرخ والأثري د. سليم حسن، يقدّم تاريخاً مقارناً للسودان حتى أوائل عهد الملك بيعنخي، رابطاً بين سير الحضارة في وادي النيل صعيده ودلتاه وكوش.',
    excerptEn: 'Part Ten of the Encyclopedia of Ancient Egypt by the historian and archaeologist Dr. Salim Hassan, presenting a comparative history of Sudan up to the early reign of King Piankhy, connecting the course of civilization along the Nile Valley, Upper Egypt, the Delta and Kush.',
    contentAr: '<p>موسوعة مصر القديمة — الجزء العاشر: تاريخ السودان المقارن إلى أوائل عهد بيعنخي، من تأليف المؤرخ والأثري الكبير الدكتور سليم حسن، يتناول فيه تاريخ السودان في إطار مقارن مع مصر حتى أوائل عهد بيعنخي، مبرزاً أواصر الحضارة والاتصال بين مصر وكوش في وادي النيل.</p>',
    contentEn: '<p>Encyclopedia of Ancient Egypt — Part Ten: A Comparative History of Sudan up to the Early Reign of Piankhy, by the great historian and archaeologist Dr. Salim Hassan, offering a comparative study of the history of Sudan and Egypt until the early reign of Piankhy, highlighting the ties of civilization and contact between Egypt and Kush in the Nile Valley.</p>',
    pdfUrl: 'books/ancient-egypt-encyclopedia-part10.pdf'
  },
  {
    id: 'enc-ancient-egypt-part11',
    authorKey: 'selim-hassan',
    order: 11,
    category: 'encyclopedia',
    authorAr: 'د. سليم حسن',
    authorEn: 'Dr. Salim Hassan',
    img: 'images/ancient-egypt-encyclopedia-part11-cover.jpg',
    titleAr: 'موسوعة مصر القديمة - الجزء الحادي عشر',
    titleEn: 'Encyclopedia of Ancient Egypt - Part Eleven',
    excerptAr: 'الجزء الحادي عشر من موسوعة مصر القديمة للمؤرخ والأثري د. سليم حسن، متابعةً تاريخ مصر القديمة وحضارتها في واحد من أجزاء هذه الموسوعة العلمية الرائدة.',
    excerptEn: 'Part Eleven of the Encyclopedia of Ancient Egypt by the historian and archaeologist Dr. Salim Hassan, continuing the history and heritage of ancient Egypt in this pioneering scholarly encyclopedia.',
    contentAr: '<p>موسوعة مصر القديمة — الجزء الحادي عشر، من تأليف المؤرخ والأثري الكبير الدكتور سليم حسن، يستعرض فيه مرحلة جديدة من تاريخ مصر القديمة، مسلطاً الضوء على ما شهدته من تطورات سياسية وحضارية مواصلاً سلسلة هذه الموسوعة العلمية الرائدة.</p>',
    contentEn: '<p>Encyclopedia of Ancient Egypt — Part Eleven, by the great historian and archaeologist Dr. Salim Hassan, presenting a new phase of ancient Egyptian history, highlighting its political and civilizational developments and continuing this pioneering scholarly encyclopedia.</p>',
    pdfUrl: 'books/ancient-egypt-encyclopedia-part11.pdf'
  },
  {
    id: 'enc-ancient-egypt-part12',
    authorKey: 'selim-hassan',
    order: 12,
    category: 'encyclopedia',
    authorAr: 'د. سليم حسن',
    authorEn: 'Dr. Salim Hassan',
    img: 'images/ancient-egypt-encyclopedia-part12-cover.jpg',
    titleAr: 'موسوعة مصر القديمة - الجزء الثاني عشر',
    titleEn: 'Encyclopedia of Ancient Egypt - Part Twelve',
    excerptAr: 'الجزء الثاني عشر من موسوعة مصر القديمة للمؤرخ والأثري د. سليم حسن، متابعةً تاريخ مصر القديمة وحضارتها في واحد من أجزاء هذه الموسوعة العلمية الرائدة.',
    excerptEn: 'Part Twelve of the Encyclopedia of Ancient Egypt by the historian and archaeologist Dr. Salim Hassan, continuing the history and heritage of ancient Egypt in this pioneering scholarly encyclopedia.',
    contentAr: '<p>موسوعة مصر القديمة — الجزء الثاني عشر، من تأليف المؤرخ والأثري الكبير الدكتور سليم حسن، يستعرض فيه مرحلة جديدة من تاريخ مصر القديمة، مسلطاً الضوء على ما شهدته من تطورات سياسية وحضارية مواصلاً سلسلة هذه الموسوعة العلمية الرائدة.</p>',
    contentEn: '<p>Encyclopedia of Ancient Egypt — Part Twelve, by the great historian and archaeologist Dr. Salim Hassan, presenting a new phase of ancient Egyptian history, highlighting its political and civilizational developments and continuing this pioneering scholarly encyclopedia.</p>',
    pdfUrl: 'books/ancient-egypt-encyclopedia-part12.pdf'
  },
  {
    id: 'enc-ancient-egypt-part13',
    authorKey: 'selim-hassan',
    order: 13,
    category: 'encyclopedia',
    authorAr: 'د. سليم حسن',
    authorEn: 'Dr. Salim Hassan',
    img: 'images/ancient-egypt-encyclopedia-part13-cover.jpg',
    titleAr: 'موسوعة مصر القديمة - الجزء الثالث عشر',
    titleEn: 'Encyclopedia of Ancient Egypt - Part Thirteen',
    excerptAr: 'الجزء الثالث عشر من موسوعة مصر القديمة للمؤرخ والأثري د. سليم حسن، متابعةً تاريخ مصر القديمة وحضارتها في واحد من أجزاء هذه الموسوعة العلمية الرائدة.',
    excerptEn: 'Part Thirteen of the Encyclopedia of Ancient Egypt by the historian and archaeologist Dr. Salim Hassan, continuing the history and heritage of ancient Egypt in this pioneering scholarly encyclopedia.',
    contentAr: '<p>موسوعة مصر القديمة — الجزء الثالث عشر، من تأليف المؤرخ والأثري الكبير الدكتور سليم حسن، يستعرض فيه مرحلة جديدة من تاريخ مصر القديمة، مسلطاً الضوء على ما شهدته من تطورات سياسية وحضارية مواصلاً سلسلة هذه الموسوعة العلمية الرائدة.</p>',
    contentEn: '<p>Encyclopedia of Ancient Egypt — Part Thirteen, by the great historian and archaeologist Dr. Salim Hassan, presenting a new phase of ancient Egyptian history, highlighting its political and civilizational developments and continuing this pioneering scholarly encyclopedia.</p>',
    pdfUrl: 'books/ancient-egypt-encyclopedia-part13.pdf'
  },
  {
    id: 'enc-ancient-egypt-part14',
    authorKey: 'selim-hassan',
    order: 14,
    category: 'encyclopedia',
    authorAr: 'د. سليم حسن',
    authorEn: 'Dr. Salim Hassan',
    img: 'images/ancient-egypt-encyclopedia-part14-cover.jpg',
    titleAr: 'موسوعة مصر القديمة - الجزء الرابع عشر: الإسكندر الأكبر وبداية عهد البطالمة في مصر',
    titleEn: 'Encyclopedia of Ancient Egypt - Part Fourteen: Alexander the Great and the Beginning of the Ptolemaic Era in Egypt',
    excerptAr: 'الجزء الرابع عشر من موسوعة مصر القديمة للمؤرخ والأثري د. سليم حسن، يستعرض الإسكندر الأكبر وبداية عهد البطالمة في مصر، ونهاية الحكم الفرعوني المحلي وبداية عصر البطالمة.',
    excerptEn: 'Part Fourteen of the Encyclopedia of Ancient Egypt by the historian and archaeologist Dr. Salim Hassan, covering Alexander the Great and the beginning of the Ptolemaic era in Egypt, marking the end of native Pharaonic rule and the start of the Ptolemaic age.',
    contentAr: '<p>موسوعة مصر القديمة — الجزء الرابع عشر: الإسكندر الأكبر وبداية عهد البطالمة في مصر، من تأليف المؤرخ والأثري الكبير الدكتور سليم حسن، يتناول فيه دخول الإسكندر الأكبر لمصر وتأسيس البطالمة، وما رافقها من تحول في تاريخ البلاد من العصر الفرعوني إلى العصر الإغريقي.</p>',
    contentEn: '<p>Encyclopedia of Ancient Egypt — Part Fourteen: Alexander the Great and the Beginning of the Ptolemaic Era in Egypt, by the great historian and archaeologist Dr. Salim Hassan, covering the entry of Alexander the Great into Egypt and the founding of the Ptolemies, and the accompanying transformation of the country\u2019s history from the Pharaonic to the Greek age.</p>',
    pdfUrl: 'books/ancient-egypt-encyclopedia-part14.pdf'
  },
  {
    id: 'enc-ancient-egypt-part15',
    authorKey: 'selim-hassan',
    order: 15,
    category: 'encyclopedia',
    authorAr: 'د. سليم حسن',
    authorEn: 'Dr. Salim Hassan',
    img: 'images/ancient-egypt-encyclopedia-part15-cover.jpg',
    titleAr: 'موسوعة مصر القديمة - الجزء الخامس عشر: عهد البطالمة',
    titleEn: 'Encyclopedia of Ancient Egypt - Part Fifteen: The Ptolemaic Era',
    excerptAr: 'الجزء الخامس عشر من موسوعة مصر القديمة للمؤرخ والأثري د. سليم حسن، يتناول عهد البطالمة في مصر، وما شهده من تطور سياسي وحضاري حتى نهاية حكمهم.',
    excerptEn: 'Part Fifteen of the Encyclopedia of Ancient Egypt by the historian and archaeologist Dr. Salim Hassan, covering the Ptolemaic era in Egypt and its political and civilizational development until the end of their rule.',
    contentAr: '<p>موسوعة مصر القديمة — الجزء الخامس عشر: عهد البطالمة، من تأليف المؤرخ والأثري الكبير الدكتور سليم حسن، يعرض فيه عصر حكم البطالمة لمصر، وما قاموا به من أعمال عمرانية وحضارية ظلت أثرها حاضراً في تاريخ البلاد.</p>',
    contentEn: '<p>Encyclopedia of Ancient Egypt — Part Fifteen: The Ptolemaic Era, by the great historian and archaeologist Dr. Salim Hassan, presenting the era of Ptolemaic rule over Egypt and the civilizational and urban works whose impact endured in the country\u2019s history.</p>',
    pdfUrl: 'books/ancient-egypt-encyclopedia-part15.pdf'
  },
  {
    id: 'enc-ancient-egypt-part16',
    authorKey: 'selim-hassan',
    order: 16,
    category: 'encyclopedia',
    authorAr: 'د. سليم حسن',
    authorEn: 'Dr. Salim Hassan',
    img: 'images/ancient-egypt-encyclopedia-part16-cover.jpg',
    titleAr: 'موسوعة مصر القديمة - الجزء السادس عشر',
    titleEn: 'Encyclopedia of Ancient Egypt - Part Sixteen',
    excerptAr: 'الجزء السادس عشر من موسوعة مصر القديمة للمؤرخ والأثري د. سليم حسن، متابعةً تاريخ مصر القديمة وحضارتها في واحد من أجزاء هذه الموسوعة العلمية الرائدة.',
    excerptEn: 'Part Sixteen of the Encyclopedia of Ancient Egypt by the historian and archaeologist Dr. Salim Hassan, continuing the history and heritage of ancient Egypt in this pioneering scholarly encyclopedia.',
    contentAr: '<p>موسوعة مصر القديمة — الجزء السادس عشر، من تأليف المؤرخ والأثري الكبير الدكتور سليم حسن، يستعرض فيه مرحلة جديدة من تاريخ مصر القديمة، مسلطاً الضوء على ما شهدته من تطورات سياسية وحضارية مواصلاً سلسلة هذه الموسوعة العلمية الرائدة.</p>',
    contentEn: '<p>Encyclopedia of Ancient Egypt — Part Sixteen, by the great historian and archaeologist Dr. Salim Hassan, presenting a new phase of ancient Egyptian history, highlighting its political and civilizational developments and continuing this pioneering scholarly encyclopedia.</p>',
    pdfUrl: 'books/ancient-egypt-encyclopedia-part16.pdf'
  },
  {
    id: 'enc-ancient-egypt-part17',
    authorKey: 'selim-hassan',
    order: 17,
    category: 'encyclopedia',
    authorAr: 'د. سليم حسن',
    authorEn: 'Dr. Salim Hassan',
    img: 'images/ancient-egypt-encyclopedia-part17-cover.jpg',
    titleAr: 'موسوعة مصر القديمة - الجزء السابع عشر',
    titleEn: 'Encyclopedia of Ancient Egypt - Part Seventeen',
    excerptAr: 'الجزء السابع عشر من موسوعة مصر القديمة للمؤرخ والأثري د. سليم حسن، متابعةً تاريخ مصر القديمة وحضارتها في واحد من أجزاء هذه الموسوعة العلمية الرائدة.',
    excerptEn: 'Part Seventeen of the Encyclopedia of Ancient Egypt by the historian and archaeologist Dr. Salim Hassan, continuing the history and heritage of ancient Egypt in this pioneering scholarly encyclopedia.',
    contentAr: '<p>موسوعة مصر القديمة — الجزء السابع عشر، من تأليف المؤرخ والأثري الكبير الدكتور سليم حسن، يستعرض فيه مرحلة جديدة من تاريخ مصر القديمة، مسلطاً الضوء على ما شهدته من تطورات سياسية وحضارية مواصلاً سلسلة هذه الموسوعة العلمية الرائدة.</p>',
    contentEn: '<p>Encyclopedia of Ancient Egypt — Part Seventeen, by the great historian and archaeologist Dr. Salim Hassan, presenting a new phase of ancient Egyptian history, highlighting its political and civilizational developments and continuing this pioneering scholarly encyclopedia.</p>',
    pdfUrl: 'books/ancient-egypt-encyclopedia-part17.pdf'
  },
  {
    id: 'enc-ancient-egypt-part18',
    authorKey: 'selim-hassan',
    order: 18,
    category: 'encyclopedia',
    authorAr: 'د. سليم حسن',
    authorEn: 'Dr. Salim Hassan',
    img: 'images/ancient-egypt-encyclopedia-part18-cover.jpg',
    titleAr: 'موسوعة مصر القديمة - الجزء الثامن عشر',
    titleEn: 'Encyclopedia of Ancient Egypt - Part Eighteen',
    excerptAr: 'الجزء الثامن عشر من موسوعة مصر القديمة للمؤرخ والأثري د. سليم حسن، متابعةً تاريخ مصر القديمة وحضارتها في واحد من أجزاء هذه الموسوعة العلمية الرائدة.',
    excerptEn: 'Part Eighteen of the Encyclopedia of Ancient Egypt by the historian and archaeologist Dr. Salim Hassan, continuing the history and heritage of ancient Egypt in this pioneering scholarly encyclopedia.',
    contentAr: '<p>موسوعة مصر القديمة — الجزء الثامن عشر، من تأليف المؤرخ والأثري الكبير الدكتور سليم حسن، يستعرض فيه مرحلة جديدة من تاريخ مصر القديمة، مسلطاً الضوء على ما شهدته من تطورات سياسية وحضارية مواصلاً سلسلة هذه الموسوعة العلمية الرائدة.</p>',
    contentEn: '<p>Encyclopedia of Ancient Egypt — Part Eighteen, by the great historian and archaeologist Dr. Salim Hassan, presenting a new phase of ancient Egyptian history, highlighting its political and civilizational developments and continuing this pioneering scholarly encyclopedia.</p>',
pdfUrl: 'books/ancient-egypt-encyclopedia-part18.pdf'
  },
  {
    id: 'enc-story-of-civilization-part01',
    authorKey: 'will-ariel-durant',
    order: 1,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part01-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد الأول - الجزء الأول: نشأة الحضارة',
    titleEn: 'The Story of Civilization - Vol. I (Our Oriental Heritage), Part One',
    excerptAr: 'أحد أجزاء (الجزء 1 من المجلد الأول) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: نشأة الحضارة، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part One of Volume I) of The Story of Civilization by Will and Ariel Durant: نشأة الحضارة, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد الأول - الجزء الأول: نشأة الحضارة، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. I (Our Oriental Heritage), Part One, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part01.pdf'
  },
  {
    id: 'enc-story-of-civilization-part02',
    authorKey: 'will-ariel-durant',
    order: 2,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part02-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد الأول - الجزء الثاني: الشرق الأدنى',
    titleEn: 'The Story of Civilization - Vol. I (Our Oriental Heritage), Part Two',
    excerptAr: 'أحد أجزاء (الجزء 2 من المجلد الأول) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: الشرق الأدنى، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part Two of Volume I) of The Story of Civilization by Will and Ariel Durant: الشرق الأدنى, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد الأول - الجزء الثاني: الشرق الأدنى، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. I (Our Oriental Heritage), Part Two, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part02.pdf'
  },
  {
    id: 'enc-story-of-civilization-part03',
    authorKey: 'will-ariel-durant',
    order: 3,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part03-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد الأول - الجزء الثالث: الهند وجيرانها',
    titleEn: 'The Story of Civilization - Vol. I (Our Oriental Heritage), Part Three',
    excerptAr: 'أحد أجزاء (الجزء 3 من المجلد الأول) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: الهند وجيرانها، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part Three of Volume I) of The Story of Civilization by Will and Ariel Durant: الهند وجيرانها, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد الأول - الجزء الثالث: الهند وجيرانها، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. I (Our Oriental Heritage), Part Three, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part03.pdf'
  },
  {
    id: 'enc-story-of-civilization-part04',
    authorKey: 'will-ariel-durant',
    order: 4,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part04-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد الأول - الجزء الرابع: الشرق الأقصى - الصين',
    titleEn: 'The Story of Civilization - Vol. I (Our Oriental Heritage), Part Four',
    excerptAr: 'أحد أجزاء (الجزء 4 من المجلد الأول) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: الشرق الأقصى - الصين، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part Four of Volume I) of The Story of Civilization by Will and Ariel Durant: الشرق الأقصى - الصين, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد الأول - الجزء الرابع: الشرق الأقصى - الصين، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. I (Our Oriental Heritage), Part Four, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part04.pdf'
  },
  {
    id: 'enc-story-of-civilization-part05',
    authorKey: 'will-ariel-durant',
    order: 5,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part05-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد الأول - الجزء الخامس: الشرق الأقصى - اليابان',
    titleEn: 'The Story of Civilization - Vol. I (Our Oriental Heritage), Part Five',
    excerptAr: 'أحد أجزاء (الجزء 5 من المجلد الأول) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: الشرق الأقصى - اليابان، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part Five of Volume I) of The Story of Civilization by Will and Ariel Durant: الشرق الأقصى - اليابان, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد الأول - الجزء الخامس: الشرق الأقصى - اليابان، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. I (Our Oriental Heritage), Part Five, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part05.pdf'
  },
  {
    id: 'enc-story-of-civilization-part06',
    authorKey: 'will-ariel-durant',
    order: 6,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part06-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد الثاني - الجزء الأول: حياة اليونان',
    titleEn: 'The Story of Civilization - Vol. II (The Life of Greece), Part One',
    excerptAr: 'أحد أجزاء (الجزء 1 من المجلد الثاني) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: حياة اليونان، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part One of Volume II) of The Story of Civilization by Will and Ariel Durant: حياة اليونان, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد الثاني - الجزء الأول: حياة اليونان، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. II (The Life of Greece), Part One, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part06.pdf'
  },
  {
    id: 'enc-story-of-civilization-part07',
    authorKey: 'will-ariel-durant',
    order: 7,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part07-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد الثاني - الجزء الثاني: حياة اليونان',
    titleEn: 'The Story of Civilization - Vol. II (The Life of Greece), Part Two',
    excerptAr: 'أحد أجزاء (الجزء 2 من المجلد الثاني) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: حياة اليونان، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part Two of Volume II) of The Story of Civilization by Will and Ariel Durant: حياة اليونان, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد الثاني - الجزء الثاني: حياة اليونان، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. II (The Life of Greece), Part Two, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part07.pdf'
  },
  {
    id: 'enc-story-of-civilization-part08',
    authorKey: 'will-ariel-durant',
    order: 8,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part08-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد الثاني - الجزء الثالث: حياة اليونان',
    titleEn: 'The Story of Civilization - Vol. II (The Life of Greece), Part Three',
    excerptAr: 'أحد أجزاء (الجزء 3 من المجلد الثاني) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: حياة اليونان، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part Three of Volume II) of The Story of Civilization by Will and Ariel Durant: حياة اليونان, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد الثاني - الجزء الثالث: حياة اليونان، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. II (The Life of Greece), Part Three, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part08.pdf'
  },
  {
    id: 'enc-story-of-civilization-part09',
    authorKey: 'will-ariel-durant',
    order: 9,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part09-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد الثالث - الجزء الأول: قيصر والمسيح أو الحضارة الرومانية',
    titleEn: 'The Story of Civilization - Vol. III (Caesar and Christ), Part One',
    excerptAr: 'أحد أجزاء (الجزء 1 من المجلد الثالث) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: قيصر والمسيح أو الحضارة الرومانية، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part One of Volume III) of The Story of Civilization by Will and Ariel Durant: قيصر والمسيح أو الحضارة الرومانية, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد الثالث - الجزء الأول: قيصر والمسيح أو الحضارة الرومانية، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. III (Caesar and Christ), Part One, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part09.pdf'
  },
  {
    id: 'enc-story-of-civilization-part10',
    authorKey: 'will-ariel-durant',
    order: 10,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part10-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد الثالث - الجزء الثاني: قيصر والمسيح أو الحضارة الرومانية',
    titleEn: 'The Story of Civilization - Vol. III (Caesar and Christ), Part Two',
    excerptAr: 'أحد أجزاء (الجزء 2 من المجلد الثالث) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: قيصر والمسيح أو الحضارة الرومانية، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part Two of Volume III) of The Story of Civilization by Will and Ariel Durant: قيصر والمسيح أو الحضارة الرومانية, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد الثالث - الجزء الثاني: قيصر والمسيح أو الحضارة الرومانية، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. III (Caesar and Christ), Part Two, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part10.pdf'
  },
  {
    id: 'enc-story-of-civilization-part11',
    authorKey: 'will-ariel-durant',
    order: 11,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part11-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد الثالث - الجزء الثالث: قيصر والمسيح أو الحضارة الرومانية',
    titleEn: 'The Story of Civilization - Vol. III (Caesar and Christ), Part Three',
    excerptAr: 'أحد أجزاء (الجزء 3 من المجلد الثالث) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: قيصر والمسيح أو الحضارة الرومانية، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part Three of Volume III) of The Story of Civilization by Will and Ariel Durant: قيصر والمسيح أو الحضارة الرومانية, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد الثالث - الجزء الثالث: قيصر والمسيح أو الحضارة الرومانية، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. III (Caesar and Christ), Part Three, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part11.pdf'
  },
  {
    id: 'enc-story-of-civilization-part12',
    authorKey: 'will-ariel-durant',
    order: 12,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part12-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد الرابع - الجزء الأول: عصر الإيمان',
    titleEn: 'The Story of Civilization - Vol. IV (The Age of Faith), Part One',
    excerptAr: 'أحد أجزاء (الجزء 1 من المجلد الرابع) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: عصر الإيمان، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part One of Volume IV) of The Story of Civilization by Will and Ariel Durant: عصر الإيمان, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد الرابع - الجزء الأول: عصر الإيمان، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. IV (The Age of Faith), Part One, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part12.pdf'
  },
  {
    id: 'enc-story-of-civilization-part13',
    authorKey: 'will-ariel-durant',
    order: 13,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part13-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد الرابع - الجزء الثاني: عصر الإيمان',
    titleEn: 'The Story of Civilization - Vol. IV (The Age of Faith), Part Two',
    excerptAr: 'أحد أجزاء (الجزء 2 من المجلد الرابع) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: عصر الإيمان، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part Two of Volume IV) of The Story of Civilization by Will and Ariel Durant: عصر الإيمان, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد الرابع - الجزء الثاني: عصر الإيمان، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. IV (The Age of Faith), Part Two, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part13.pdf'
  },
  {
    id: 'enc-story-of-civilization-part14',
    authorKey: 'will-ariel-durant',
    order: 14,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part14-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد الرابع - الجزء الثالث: عصر الإيمان',
    titleEn: 'The Story of Civilization - Vol. IV (The Age of Faith), Part Three',
    excerptAr: 'أحد أجزاء (الجزء 3 من المجلد الرابع) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: عصر الإيمان، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part Three of Volume IV) of The Story of Civilization by Will and Ariel Durant: عصر الإيمان, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد الرابع - الجزء الثالث: عصر الإيمان، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. IV (The Age of Faith), Part Three, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part14.pdf'
  },
  {
    id: 'enc-story-of-civilization-part15',
    authorKey: 'will-ariel-durant',
    order: 15,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part15-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد الرابع - الجزء الرابع: عصر الإيمان',
    titleEn: 'The Story of Civilization - Vol. IV (The Age of Faith), Part Four',
    excerptAr: 'أحد أجزاء (الجزء 4 من المجلد الرابع) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: عصر الإيمان، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part Four of Volume IV) of The Story of Civilization by Will and Ariel Durant: عصر الإيمان, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد الرابع - الجزء الرابع: عصر الإيمان، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. IV (The Age of Faith), Part Four, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part15.pdf'
  },
  {
    id: 'enc-story-of-civilization-part16',
    authorKey: 'will-ariel-durant',
    order: 16,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part16-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد الرابع - الجزء الخامس: عصر الإيمان',
    titleEn: 'The Story of Civilization - Vol. IV (The Age of Faith), Part Five',
    excerptAr: 'أحد أجزاء (الجزء 5 من المجلد الرابع) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: عصر الإيمان، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part Five of Volume IV) of The Story of Civilization by Will and Ariel Durant: عصر الإيمان, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد الرابع - الجزء الخامس: عصر الإيمان، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. IV (The Age of Faith), Part Five, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part16.pdf'
  },
  {
    id: 'enc-story-of-civilization-part17',
    authorKey: 'will-ariel-durant',
    order: 17,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part17-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد الرابع - الجزء السادس: عصر الإيمان',
    titleEn: 'The Story of Civilization - Vol. IV (The Age of Faith), Part Six',
    excerptAr: 'أحد أجزاء (الجزء 6 من المجلد الرابع) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: عصر الإيمان، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part Six of Volume IV) of The Story of Civilization by Will and Ariel Durant: عصر الإيمان, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد الرابع - الجزء السادس: عصر الإيمان، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. IV (The Age of Faith), Part Six, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part17.pdf'
  },
  {
    id: 'enc-story-of-civilization-part18',
    authorKey: 'will-ariel-durant',
    order: 18,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part18-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد الخامس - الجزء الأول: النهضة',
    titleEn: 'The Story of Civilization - Vol. V (The Renaissance), Part One',
    excerptAr: 'أحد أجزاء (الجزء 1 من المجلد الخامس) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: النهضة، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part One of Volume V) of The Story of Civilization by Will and Ariel Durant: النهضة, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد الخامس - الجزء الأول: النهضة، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. V (The Renaissance), Part One, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part18.pdf'
  },
  {
    id: 'enc-story-of-civilization-part19',
    authorKey: 'will-ariel-durant',
    order: 19,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part19-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد الخامس - الجزء الثاني: النهضة',
    titleEn: 'The Story of Civilization - Vol. V (The Renaissance), Part Two',
    excerptAr: 'أحد أجزاء (الجزء 2 من المجلد الخامس) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: النهضة، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part Two of Volume V) of The Story of Civilization by Will and Ariel Durant: النهضة, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد الخامس - الجزء الثاني: النهضة، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. V (The Renaissance), Part Two, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part19.pdf'
  },
  {
    id: 'enc-story-of-civilization-part20',
    authorKey: 'will-ariel-durant',
    order: 20,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part20-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد الخامس - الجزء الثالث: النهضة',
    titleEn: 'The Story of Civilization - Vol. V (The Renaissance), Part Three',
    excerptAr: 'أحد أجزاء (الجزء 3 من المجلد الخامس) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: النهضة، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part Three of Volume V) of The Story of Civilization by Will and Ariel Durant: النهضة, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد الخامس - الجزء الثالث: النهضة، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. V (The Renaissance), Part Three, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part20.pdf'
  },
  {
    id: 'enc-story-of-civilization-part21',
    authorKey: 'will-ariel-durant',
    order: 21,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part21-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد الخامس - الجزء الرابع: النهضة',
    titleEn: 'The Story of Civilization - Vol. V (The Renaissance), Part Four',
    excerptAr: 'أحد أجزاء (الجزء 4 من المجلد الخامس) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: النهضة، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part Four of Volume V) of The Story of Civilization by Will and Ariel Durant: النهضة, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد الخامس - الجزء الرابع: النهضة، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. V (The Renaissance), Part Four, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part21.pdf'
  },
  {
    id: 'enc-story-of-civilization-part22',
    authorKey: 'will-ariel-durant',
    order: 22,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part22-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد السادس - الجزء الأول: الإصلاح الديني',
    titleEn: 'The Story of Civilization - Vol. VI (The Reformation), Part One',
    excerptAr: 'أحد أجزاء (الجزء 1 من المجلد السادس) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: الإصلاح الديني، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part One of Volume VI) of The Story of Civilization by Will and Ariel Durant: الإصلاح الديني, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد السادس - الجزء الأول: الإصلاح الديني، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. VI (The Reformation), Part One, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part22.pdf'
  },
  {
    id: 'enc-story-of-civilization-part23',
    authorKey: 'will-ariel-durant',
    order: 23,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part23-cover.jpg',
    titleAr: 'قصة وتاريخ الحضارات العربية - ج 23',
    titleEn: 'The Story and History of Arab Civilizations - Vol. 23',
    excerptAr: 'الجزء الثالث والعشرون من موسوعة قصة الحضارة بقلم ول وآريل ديورانت، المجلد السادس: الإصلاح الديني، يواصل فيه المؤرخان سردهما الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'Part Twenty-Three of The Story of Civilization by Will and Ariel Durant, Volume VI: The Reformation, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة وتاريخ الحضارات العربية — ج 23، من سلسلة قصة الحضارة بقلم ول ديورانت وزوجته آريل ديورانت. يقدّم هذا الجزء متابعةً سردية لحركة الإصلاح الديني وتطور المجتمعات الأوروبية في القرن السادس عشر، حيث يمزج المؤلفان بين الدقة التاريخية والأسلوب الأدبي السلس في تأريخ الحضارة الإنسانية.</p>',
    contentEn: '<p>The Story and History of Arab Civilizations — Vol. 23, from The Story of Civilization series by Will Durant and his wife Ariel Durant. This part continues the narrative of the Protestant Reformation and the evolution of sixteenth-century European societies, blending scholarly precision with fluent literary style in chronicling human civilization.</p>',
    pdfUrl: 'books/story-of-civilization-part23.pdf'
  },
  {
    id: 'enc-story-of-civilization-part24',
    authorKey: 'will-ariel-durant',
    order: 24,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part24-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد السادس - الجزء الثالث: الإصلاح الديني',
    titleEn: 'The Story of Civilization - Vol. VI (The Reformation), Part Three',
    excerptAr: 'أحد أجزاء (الجزء 3 من المجلد السادس) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: الإصلاح الديني، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part Three of Volume VI) of The Story of Civilization by Will and Ariel Durant: الإصلاح الديني, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد السادس - الجزء الثالث: الإصلاح الديني، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. VI (The Reformation), Part Three, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part24.pdf'
  },
  {
    id: 'enc-story-of-civilization-part25',
    authorKey: 'will-ariel-durant',
    order: 25,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part25-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد السادس - الجزء الرابع: الإصلاح الديني',
    titleEn: 'The Story of Civilization - Vol. VI (The Reformation), Part Four',
    excerptAr: 'أحد أجزاء (الجزء 4 من المجلد السادس) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: الإصلاح الديني، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part Four of Volume VI) of The Story of Civilization by Will and Ariel Durant: الإصلاح الديني, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد السادس - الجزء الرابع: الإصلاح الديني، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. VI (The Reformation), Part Four, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part25.pdf'
  },
  {
    id: 'enc-story-of-civilization-part26',
    authorKey: 'will-ariel-durant',
    order: 26,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part26-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد السادس - الجزء الخامس: الإصلاح الديني',
    titleEn: 'The Story of Civilization - Vol. VI (The Reformation), Part Five',
    excerptAr: 'أحد أجزاء (الجزء 5 من المجلد السادس) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: الإصلاح الديني، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part Five of Volume VI) of The Story of Civilization by Will and Ariel Durant: الإصلاح الديني, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد السادس - الجزء الخامس: الإصلاح الديني، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. VI (The Reformation), Part Five, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part26.pdf'
  },
  {
    id: 'enc-story-of-civilization-part27',
    authorKey: 'will-ariel-durant',
    order: 27,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part27-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد السادس - الجزء السادس: الإصلاح الديني',
    titleEn: 'The Story of Civilization - Vol. VI (The Reformation), Part Six',
    excerptAr: 'أحد أجزاء (الجزء 6 من المجلد السادس) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: الإصلاح الديني، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part Six of Volume VI) of The Story of Civilization by Will and Ariel Durant: الإصلاح الديني, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد السادس - الجزء السادس: الإصلاح الديني، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. VI (The Reformation), Part Six, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part27.pdf'
  },
  {
    id: 'enc-story-of-civilization-part28',
    authorKey: 'will-ariel-durant',
    order: 28,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part28-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد السابع - الجزء الأول: بداية عصر العقل',
    titleEn: 'The Story of Civilization - Vol. VII (The Age of Reason Begins), Part One',
    excerptAr: 'أحد أجزاء (الجزء 1 من المجلد السابع) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: بداية عصر العقل، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part One of Volume VII) of The Story of Civilization by Will and Ariel Durant: بداية عصر العقل, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد السابع - الجزء الأول: بداية عصر العقل، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. VII (The Age of Reason Begins), Part One, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part28.pdf'
  },
  {
    id: 'enc-story-of-civilization-part29',
    authorKey: 'will-ariel-durant',
    order: 29,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part29-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد السابع - الجزء الثاني: بداية عصر العقل',
    titleEn: 'The Story of Civilization - Vol. VII (The Age of Reason Begins), Part Two',
    excerptAr: 'أحد أجزاء (الجزء 2 من المجلد السابع) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: بداية عصر العقل، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part Two of Volume VII) of The Story of Civilization by Will and Ariel Durant: بداية عصر العقل, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد السابع - الجزء الثاني: بداية عصر العقل، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. VII (The Age of Reason Begins), Part Two, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part29.pdf'
  },
  {
    id: 'enc-story-of-civilization-part30',
    authorKey: 'will-ariel-durant',
    order: 30,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part30-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد السابع - الجزء الثالث: بداية عصر العقل',
    titleEn: 'The Story of Civilization - Vol. VII (The Age of Reason Begins), Part Three',
    excerptAr: 'أحد أجزاء (الجزء 3 من المجلد السابع) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: بداية عصر العقل، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part Three of Volume VII) of The Story of Civilization by Will and Ariel Durant: بداية عصر العقل, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد السابع - الجزء الثالث: بداية عصر العقل، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. VII (The Age of Reason Begins), Part Three, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part30.pdf'
  },
  {
    id: 'enc-story-of-civilization-part31',
    authorKey: 'will-ariel-durant',
    order: 31,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part31-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد الثامن - الجزء الأول: عصر لويس الرابع عشر',
    titleEn: 'The Story of Civilization - Vol. VIII (The Age of Louis XIV), Part One',
    excerptAr: 'أحد أجزاء (الجزء 1 من المجلد الثامن) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: عصر لويس الرابع عشر، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part One of Volume VIII) of The Story of Civilization by Will and Ariel Durant: عصر لويس الرابع عشر, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد الثامن - الجزء الأول: عصر لويس الرابع عشر، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. VIII (The Age of Louis XIV), Part One, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part31.pdf'
  },
  {
    id: 'enc-story-of-civilization-part32',
    authorKey: 'will-ariel-durant',
    order: 32,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part32-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد الثامن - الجزء الثاني: عصر لويس الرابع عشر',
    titleEn: 'The Story of Civilization - Vol. VIII (The Age of Louis XIV), Part Two',
    excerptAr: 'أحد أجزاء (الجزء 2 من المجلد الثامن) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: عصر لويس الرابع عشر، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part Two of Volume VIII) of The Story of Civilization by Will and Ariel Durant: عصر لويس الرابع عشر, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد الثامن - الجزء الثاني: عصر لويس الرابع عشر، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. VIII (The Age of Louis XIV), Part Two, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part32.pdf'
  },
  {
    id: 'enc-story-of-civilization-part33',
    authorKey: 'will-ariel-durant',
    order: 33,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part33-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد الثامن - الجزء الثالث: عصر لويس الرابع عشر',
    titleEn: 'The Story of Civilization - Vol. VIII (The Age of Louis XIV), Part Three',
    excerptAr: 'أحد أجزاء (الجزء 3 من المجلد الثامن) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: عصر لويس الرابع عشر، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part Three of Volume VIII) of The Story of Civilization by Will and Ariel Durant: عصر لويس الرابع عشر, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد الثامن - الجزء الثالث: عصر لويس الرابع عشر، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. VIII (The Age of Louis XIV), Part Three, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part33.pdf'
  },
  {
    id: 'enc-story-of-civilization-part34',
    authorKey: 'will-ariel-durant',
    order: 34,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part34-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد الثامن - الجزء الرابع: عصر لويس الرابع عشر',
    titleEn: 'The Story of Civilization - Vol. VIII (The Age of Louis XIV), Part Four',
    excerptAr: 'أحد أجزاء (الجزء 4 من المجلد الثامن) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: عصر لويس الرابع عشر، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part Four of Volume VIII) of The Story of Civilization by Will and Ariel Durant: عصر لويس الرابع عشر, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد الثامن - الجزء الرابع: عصر لويس الرابع عشر، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. VIII (The Age of Louis XIV), Part Four, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part34.pdf'
  },
  {
    id: 'enc-story-of-civilization-part35',
    authorKey: 'will-ariel-durant',
    order: 35,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part35-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد التاسع - الجزء الأول: عصر فولتير',
    titleEn: 'The Story of Civilization - Vol. IX (The Age of Voltaire), Part One',
    excerptAr: 'أحد أجزاء (الجزء 1 من المجلد التاسع) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: عصر فولتير، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part One of Volume IX) of The Story of Civilization by Will and Ariel Durant: عصر فولتير, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد التاسع - الجزء الأول: عصر فولتير، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. IX (The Age of Voltaire), Part One, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part35.pdf'
  },
  {
    id: 'enc-story-of-civilization-part36',
    authorKey: 'will-ariel-durant',
    order: 36,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part36-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد التاسع - الجزء الثاني: عصر فولتير',
    titleEn: 'The Story of Civilization - Vol. IX (The Age of Voltaire), Part Two',
    excerptAr: 'أحد أجزاء (الجزء 2 من المجلد التاسع) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: عصر فولتير، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part Two of Volume IX) of The Story of Civilization by Will and Ariel Durant: عصر فولتير, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد التاسع - الجزء الثاني: عصر فولتير، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. IX (The Age of Voltaire), Part Two, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part36.pdf'
  },
  {
    id: 'enc-story-of-civilization-part37',
    authorKey: 'will-ariel-durant',
    order: 37,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part37-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد التاسع - الجزء الثالث: أوروبا الوسطى',
    titleEn: 'The Story of Civilization - Vol. IX (The Age of Voltaire), Part Three',
    excerptAr: 'أحد أجزاء (الجزء 3 من المجلد التاسع) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: أوروبا الوسطى، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part Three of Volume IX) of The Story of Civilization by Will and Ariel Durant: أوروبا الوسطى, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد التاسع - الجزء الثالث: أوروبا الوسطى، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. IX (The Age of Voltaire), Part Three, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part37.pdf'
  },
  {
    id: 'enc-story-of-civilization-part38',
    authorKey: 'will-ariel-durant',
    order: 38,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part38-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد التاسع - الجزء الرابع: أوروبا الوسطى',
    titleEn: 'The Story of Civilization - Vol. IX (The Age of Voltaire), Part Four',
    excerptAr: 'أحد أجزاء (الجزء 4 من المجلد التاسع) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: أوروبا الوسطى، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part Four of Volume IX) of The Story of Civilization by Will and Ariel Durant: أوروبا الوسطى, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد التاسع - الجزء الرابع: أوروبا الوسطى، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. IX (The Age of Voltaire), Part Four, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part38.pdf'
  },
  {
    id: 'enc-story-of-civilization-part39',
    authorKey: 'will-ariel-durant',
    order: 39,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part39-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد العاشر - الجزء الأول: روسو والثورة',
    titleEn: 'The Story of Civilization - Vol. X (Rousseau and Revolution), Part One',
    excerptAr: 'أحد أجزاء (الجزء 1 من المجلد العاشر) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: روسو والثورة، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part One of Volume X) of The Story of Civilization by Will and Ariel Durant: روسو والثورة, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد العاشر - الجزء الأول: روسو والثورة، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. X (Rousseau and Revolution), Part One, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part39.pdf'
  },
  {
    id: 'enc-story-of-civilization-part40',
    authorKey: 'will-ariel-durant',
    order: 40,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part40-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد العاشر - الجزء الثاني: الجنوب الكاثوليكي',
    titleEn: 'The Story of Civilization - Vol. X (Rousseau and Revolution), Part Two',
    excerptAr: 'أحد أجزاء (الجزء 2 من المجلد العاشر) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: الجنوب الكاثوليكي، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part Two of Volume X) of The Story of Civilization by Will and Ariel Durant: الجنوب الكاثوليكي, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد العاشر - الجزء الثاني: الجنوب الكاثوليكي، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. X (Rousseau and Revolution), Part Two, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part40.pdf'
  },
  {
    id: 'enc-story-of-civilization-part41',
    authorKey: 'will-ariel-durant',
    order: 41,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part41-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد العاشر - الجزء الثالث: الإسلام والشرق السلافي',
    titleEn: 'The Story of Civilization - Vol. X (Rousseau and Revolution), Part Three: Islam and the Slavic East',
    excerptAr: 'الجزء الحادي والأربعون من موسوعة قصة الحضارة بقلم ول وآريل ديورانت، المجلد العاشر: روسو والثورة - الإسلام والشرق السلافي والشمال البروتستانتي.',
    excerptEn: 'Part Forty-One of The Story of Civilization by Will and Ariel Durant, Volume X: Rousseau and Revolution - Islam, the Slavic East and the Protestant North.',
    contentAr: '<p>قصة الحضارة — المجلد العاشر - الجزء الثالث: الإسلام والشرق السلافي، من تأليف ول ديورانت وزوجته آريل ديورانت. يعرض هذا الجزء صورة الإسلام وحضارته وتأثيره في العالمين الشرقي والغربي، إلى جانب أحوال أوروبا الشرقية السلافية والشمال البروتستانتي، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — Volume X, Part Three: Islam and the Slavic East, by Will Durant and his wife Ariel Durant. This part portrays Islam, its civilization and its influence in both the Eastern and Western worlds, alongside the conditions of Slavic Eastern Europe and the Protestant North, in a narrative uniting scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part41.pdf'
  },
  {
    id: 'enc-story-of-civilization-part42',
    authorKey: 'will-ariel-durant',
    order: 42,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part42-cover.jpg',
    titleAr: 'قصة الحضارة - المجلد العاشر - الجزء الرابع: روسو والثورة',
    titleEn: 'The Story of Civilization - Vol. X (Rousseau and Revolution), Part Four',
    excerptAr: 'أحد أجزاء (الجزء 4 من المجلد العاشر) من موسوعة قصة الحضارة بقلم ول وآريل ديورانت: روسو والثورة، حيث يواصل المؤرخان سرده الرائد لتاريخ الحضارة الإنسانية.',
    excerptEn: 'One of the parts (Part Four of Volume X) of The Story of Civilization by Will and Ariel Durant: روسو والثورة, continuing their landmark narrative of human history and culture.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - المجلد العاشر - الجزء الرابع: روسو والثورة، من تأليف ول ديورانت وزوجته آريل ديورانت. في هذا الجزء يواصل المؤلفان مشروعهما الموسوعي الضخم في تأريخ الحضارة الإنسانية، متناولين بعمقٍ وسلاسة قصة حياة البشر وتطور مجتمعاتهم وفنونهم وعلومهم وأديانهم، في سردٍ يجمع بين الدقة العلمية والمتعة الأدبية.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Vol. X (Rousseau and Revolution), Part Four, by Will Durant and his wife Ariel Durant. In this part the authors continue their monumental survey of human civilization, narrating with depth and elegance the story of human life, the growth of societies, arts, sciences and religions, in a style that unites scholarly precision with literary appeal.</p>',
    pdfUrl: 'books/story-of-civilization-part42.pdf'
  },
  {
    id: 'enc-story-of-civilization-part43',
    authorKey: 'will-ariel-durant',
    order: 43,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part43-cover.jpg',
    titleAr: 'قصة الحضارة - الفهارس - الجزء الأول',
    titleEn: 'The Story of Civilization - Index Part One',
    excerptAr: 'الفهارس الموحدة لموسوعة قصة الحضارة بقلم ول وآريل ديورانت، تتضمن الفهارس التفصيلية لأسماء الأعلام والأماكن والموضوعات الواردة في الأجزاء كافة، عوناً للباحث والقارئ على التنقل في هذا التأريخ الجامع للحضارة الإنسانية.',
    excerptEn: 'The comprehensive indexes of The Story of Civilization by Will and Ariel Durant, covering persons, places and subjects across all volumes as a guide for readers and scholars of this monumental survey of human civilization.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - الفهارس - الجزء الأول، بقلم المؤرخين الأمريكيين ول ديورانت وزوجته آريل ديورانت، وهو المجلد التذييلي الذي يجمع الفهارس التفصيلية للموسوعة، فيساعد القارئ والباحث على الوصول السريع إلى أعلام الحضارة وأماكنها وموضوعاتها عبر أجزائها كافة.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Index Part One, by the American historians Will Durant and his wife Ariel Durant. This supplemental volume gathers the detailed indexes of the entire series, enabling readers and scholars to quickly locate the great names, places and subjects across all its parts.</p>',
    pdfUrl: 'books/story-of-civilization-part43.pdf'
  },
  {
    id: 'enc-story-of-civilization-part44',
    authorKey: 'will-ariel-durant',
    order: 44,
    category: 'encyclopedia',
    authorAr: 'ول وآريل ديورانت',
    authorEn: 'Will & Ariel Durant',
    img: 'images/story-of-civilization-part44-cover.jpg',
    titleAr: 'قصة الحضارة - الفهارس - الجزء الثاني',
    titleEn: 'The Story of Civilization - Index Part Two',
    excerptAr: 'الفهارس الموحدة لموسوعة قصة الحضارة بقلم ول وآريل ديورانت، تتضمن الفهارس التفصيلية لأسماء الأعلام والأماكن والموضوعات الواردة في الأجزاء كافة، عوناً للباحث والقارئ على التنقل في هذا التأريخ الجامع للحضارة الإنسانية.',
    excerptEn: 'The comprehensive indexes of The Story of Civilization by Will and Ariel Durant, covering persons, places and subjects across all volumes as a guide for readers and scholars of this monumental survey of human civilization.',
    contentAr: '<p>قصة الحضارة — قصة الحضارة - الفهارس - الجزء الثاني، بقلم المؤرخين الأمريكيين ول ديورانت وزوجته آريل ديورانت، وهو المجلد التذييلي الذي يجمع الفهارس التفصيلية للموسوعة، فيساعد القارئ والباحث على الوصول السريع إلى أعلام الحضارة وأماكنها وموضوعاتها عبر أجزائها كافة.</p>',
    contentEn: '<p>The Story of Civilization — The Story of Civilization - Index Part Two, by the American historians Will Durant and his wife Ariel Durant. This supplemental volume gathers the detailed indexes of the entire series, enabling readers and scholars to quickly locate the great names, places and subjects across all its parts.</p>',
    pdfUrl: 'books/story-of-civilization-part44.pdf'
  }
];

function getEncyclopediaBooks() {
  try {
    const stored = JSON.parse(localStorage.getItem(encyclopediaStorageKey) || '[]');
    const base = Array.isArray(stored) ? stored.filter(b => b && b.category === 'encyclopedia') : [];
    // Always merge the canonical default books back in, so Part 1 is available
    // even on a fresh browser, alongside any books published via the Admin panel.
    const acceptedIds = new Set(defaultEncyclopediaBooks.map(b => b && b.id));
    const rebuilt = defaultEncyclopediaBooks.map(d => {
      const existing = base.find(b => b && b.id === d.id);
      // Prefer the canonical server PDF path over an uploaded data: blob.
      let merged = existing ? Object.assign({}, d, existing) : d;
      if (d && d.pdfUrl && d.pdfUrl.length > 0 && d.pdfUrl.indexOf('data:') !== 0) {
        merged = Object.assign({}, merged, { pdfUrl: d.pdfUrl });
      }
      return merged;
    });
    // Keep any non-default books (admin additions) and persist a clean merged list.
    const extra = base.filter(b => !acceptedIds.has(b.id));
    const combined = rebuilt.concat(extra);
    if (combined.length !== base.length && extra.length === 0) {
      localStorage.setItem(encyclopediaStorageKey, JSON.stringify(combined));
    }
    return combined;
  } catch (error) {
    return defaultEncyclopediaBooks.slice();
  }
}

function saveEncyclopediaBooks(books) {
  const merged = defaultEncyclopediaBooks.map(d => {
    const existing = (books || []).find(b => b && b.id === d.id);
    let out = existing ? Object.assign({}, d, existing) : d;
    if (d && d.pdfUrl && d.pdfUrl.length > 0 && d.pdfUrl.indexOf('data:') !== 0) {
      out = Object.assign({}, out, { pdfUrl: d.pdfUrl });
    }
    return out;
  }).concat((books || []).filter(b => b && !defaultEncyclopediaBooks.some(d => d.id === b.id)));
  localStorage.setItem(encyclopediaStorageKey, JSON.stringify(Array.isArray(merged) ? merged : []));
}

function getEncyclopediaAuthor(key) {
  return encyclopediaAuthors.find(a => a.key === key) || null;
}

function getEncyclopediaBooksByAuthor(authorKey) {
  return getEncyclopediaBooks()
    .filter(b => b.authorKey === authorKey || b.author === authorKey)
    .sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0))
    .map(b => Object.assign({}, b, { category: 'encyclopedia' }));
}

function escapeContentHtml(value) {
  return String(value || '').replace(/[&<>'"]/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[character]));
}

// Build a safe download filename from a book title. Keeps the displayed title
// (including Arabic) but removes characters that are invalid in filenames on
// Windows and other devices, collapses extra whitespace, and truncates overlong
// names. Never modifies the title shown on the site or the stored PDF path.
function sanitizeDownloadFilename(title) {
  let name = String(title || '');
  // Decode any HTML entities in case the title was previously escaped.
  const tmp = document ? document.createElement('textarea') : null;
  if (tmp) { tmp.innerHTML = name; name = tmp.value; }
  // Strip control characters.
  name = name.replace(/[\u0000-\u001f\u007f]/g, '');
  // Replace characters invalid in filenames on Windows and most other systems.
  name = name.replace(/[\\/:*?"<>|]/g, ' ');
  // Trim whitespace and trailing dots/spaces, then collapse repeated spaces.
  name = name.replace(/^\s+|\s+$/g, '').replace(/[. ]+$/g, '');
  name = name.replace(/\s+/g, ' ');
  // Normalize, then cap length so the filename stays within filesystem limits.
  name = name.normalize('NFKC').slice(0, 180).trim();
  if (!name) name = 'book';
  return name;
}

function getBookBlogCategoryInfo(category, lang) {
  const isAr = lang === 'ar';
  const labels = {
    scientific: isAr ? 'كتب علمية' : 'Scientific Books',
    history: isAr ? 'كتب الحضارات والتاريخ' : 'Civilizations & History Books',
    miscellaneous: isAr ? 'كتب متنوعة' : 'Miscellaneous Books',
    encyclopedia: isAr ? 'الموسوعات' : 'Encyclopedias'
  };
  const icons = { scientific: '⚗️', history: '🏛️', miscellaneous: '✦', encyclopedia: '📚' };
  const badges = { encyclopedia: 'cat-badge--encyclopedia' };
  return { label: labels[category] || labels.miscellaneous, icon: icons[category] || '✦', badgeClass: badges[category] || 'cat-badge--modern' };
}

let activeEncyclopediaAuthor = null;
let supabaseBooksCache = [];
let publicBooksLoadPromise = null;

function getMergedBookList(activeCategory) {
  const historyAuthorKeys = new Set(['selim-hassan', 'will-ariel-durant']);
  const encyclopedia = getEncyclopediaBooks();
  const books = getBookBlogPosts().slice();
  const bookIndexes = new Map(books.map((book, index) => [book.id, index]));
  supabaseBooksCache.forEach(book => {
    if (!book || !book.id) return;
    const existingIndex = bookIndexes.get(book.id);
    if (existingIndex === undefined) {
      bookIndexes.set(book.id, books.length);
      books.push(book);
    } else {
      books[existingIndex] = Object.assign({}, books[existingIndex], book);
    }
  });
  if (activeCategory === 'all') {
    return sortNewestFirst(books.concat(encyclopedia));
  }
  if (activeCategory === 'history') {
    return sortNewestFirst(books
      .filter(post => post.category === 'history')
      .concat(encyclopedia.filter(b => historyAuthorKeys.has(b.authorKey))));
  }
  return sortNewestFirst(books.filter(post => post.category === activeCategory));
}

function renderHomeBookShelf() {
  const section = document.getElementById('book-blog');
  const shelf = document.getElementById('book-shelf');
  if (!section || !shelf) return;

  const books = sortNewestFirst(getMergedBookList('all')).slice(0, 4);
  section.hidden = books.length === 0;
  shelf.innerHTML = books.map((book, index) => {
    const category = getBookBlogCategoryInfo(book.category, currentLang);
    const title = currentLang === 'ar' ? book.titleAr : (book.titleEn || book.titleAr);
    return `
      <button type="button" class="home-book-card${index === 0 ? ' home-book-card--featured' : ''}" data-home-book-id="${escapeContentHtml(book.id)}" aria-label="${escapeContentHtml(title)}">
        <span class="home-book-card__cover"><img src="${escapeContentHtml(book.img || 'images/logo.jpg')}" alt="" loading="lazy"></span>
        <span class="home-book-card__body">
          <span class="home-book-card__category">${escapeContentHtml(category.label)}</span>
          <strong>${escapeContentHtml(title)}</strong>
        </span>
      </button>`;
  }).join('');

  shelf.querySelectorAll('[data-home-book-id]').forEach(card => {
    card.addEventListener('click', () => openBookContent(card.getAttribute('data-home-book-id')));
  });
}

function openBookContent(bookId) {
  const books = getMergedBookList('all');
  const book = books.find(item => item.id === bookId);
  if (!book) return;
  if (book.pdfUrl) openPdfReader(bookId);
  else openArticleReader(bookId, books, true);
}

function loadPublicBooks(activeCategory = 'all') {
  if (publicBooksLoadPromise || typeof DataService === 'undefined' || !DataService.getPublishedBooks) return;
  publicBooksLoadPromise = DataService.getPublishedBooks().then(books => {
    if (Array.isArray(books)) supabaseBooksCache = books;
    renderHomeBookShelf();
    const selected = document.querySelector('[data-book-category].active')?.dataset.bookCategory || activeCategory;
    if (document.getElementById('book-blog-grid')) renderBookBlogGrid(selected);
  }).catch(error => {
    console.warn('[Books] Could not load published books:', error.message);
  });
}

function renderBookBlogGrid(activeCategory = 'all') {
  const container = document.getElementById('book-blog-grid');
  const isAr = currentLang === 'ar';
  const isBooksPage = getContentPageType() === 'books';
  const query = isBooksPage ? getContentSearchQuery() : '';
  if (!container) {
    renderHomeBookShelf();
    loadPublicBooks(activeCategory);
    return;
  }
  if (activeCategory === 'encyclopedia') {
    if (isBooksPage && query) {
      const books = getMergedBookList('all')
        .filter(book => book.category === 'encyclopedia' && matchesContentSearch(book, query));
      renderPaginatedBookCards(container, books, isAr);
    } else if (activeEncyclopediaAuthor) {
      renderEncyclopediaAuthorBooks(container, activeEncyclopediaAuthor, isAr);
    } else {
      renderEncyclopediaAuthorsList(container, isAr);
      if (isBooksPage) updateContentLoadMore('books', 0, 0);
    }
    loadPublicBooks(activeCategory);
    return;
  }
  const books = getMergedBookList(activeCategory)
    .filter(book => matchesContentSearch(book, query));
  if (isBooksPage) renderPaginatedBookCards(container, books, isAr);
  else renderBookBlogCards(container, books, isAr);
  loadPublicBooks(activeCategory);
}

function renderPaginatedBookCards(container, books, isAr) {
  const visible = books.slice(0, visibleBookCount);
  renderBookBlogCards(container, visible, isAr);
  updateContentLoadMore('books', books.length, visible.length);
}

function renderEncyclopediaAuthorsList(container, isAr) {
  const dict = translations[currentLang];
  const authors = encyclopediaAuthors.map(author => {
    const bookCount = getEncyclopediaBooksByAuthor(author.key).length;
    const name = isAr ? author.nameAr : author.nameEn;
    const avatar = author.img
      ? `<span class="encyclopedia-author-card__avatar" aria-hidden="true"><img src="${escapeContentHtml(author.img)}" alt="" loading="lazy"></span>`
      : `<span class="encyclopedia-author-card__avatar" aria-hidden="true">📚</span>`;
    return `
      <button type="button" class="encyclopedia-author-card" data-encyclopedia-author="${escapeContentHtml(author.key)}">
        ${avatar}
        <span class="encyclopedia-author-card__body">
          <strong>${escapeContentHtml(name)}</strong>
          <small>${bookCount} ${isAr ? 'كتاب' : 'books'}</small>
        </span>
        <span class="encyclopedia-author-card__arrow" aria-hidden="true">←</span>
      </button>`;
  }).join('');
  container.innerHTML = `
    <div class="encyclopedia-authors" style="grid-column: 1 / -1;">
      <h3 class="encyclopedia-authors__title">${dict.encyclopedia_authors}</h3>
      <div class="encyclopedia-authors__grid">
        ${authors || `<p style="color: var(--text-muted);">${isAr ? 'لا يوجد مؤلفون بعد.' : 'No authors yet.'}</p>`}
      </div>
    </div>`;
  container.querySelectorAll('[data-encyclopedia-author]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeEncyclopediaAuthor = btn.getAttribute('data-encyclopedia-author');
      renderBookBlogGrid('encyclopedia');
    });
  });
}

function renderEncyclopediaAuthorBooks(container, authorKey, isAr) {
  const dict = translations[currentLang];
  const author = getEncyclopediaAuthor(authorKey);
  const name = author ? (isAr ? author.nameAr : author.nameEn) : authorKey;
  const books = getEncyclopediaBooksByAuthor(authorKey);
  const backLabel = dict.encyclopedia_back;
  const title = dict.encyclopedia_books_title.replace('{author}', name);
  container.innerHTML = `
    <div class="encyclopedia-authors" style="grid-column: 1 / -1;">
      <div class="encyclopedia-authors__toolbar">
        <button type="button" class="btn btn--secondary btn--sm" data-encyclopedia-back>← ${backLabel}</button>
      </div>
      <h3 class="encyclopedia-authors__title">${title}</h3>
      <p class="encyclopedia-authors__subtitle">${dict.encyclopedia_books_count}</p>
    </div>`;
  container.querySelector('[data-encyclopedia-back]').addEventListener('click', () => {
    activeEncyclopediaAuthor = null;
    renderBookBlogGrid('encyclopedia');
  });
  const grid = document.createElement('div');
  grid.className = 'blog__grid';
  grid.style.gridColumn = '1 / -1';
  container.appendChild(grid);
  const isBooksPage = getContentPageType() === 'books';
  const query = isBooksPage ? getContentSearchQuery() : '';
  const filtered = books.filter(book => matchesContentSearch(book, query));
  if (isBooksPage) renderPaginatedBookCards(grid, filtered, isAr);
  else renderBookBlogCards(grid, filtered, isAr);
}

function renderBookBlogCards(container, posts, isAr) {
  container.innerHTML = posts.length ? posts.map(post => {
    const category = getBookBlogCategoryInfo(post.category, currentLang);
    const title = isAr ? post.titleAr : (post.titleEn || post.titleAr);
    const hasPdf = post.pdfUrl && post.pdfUrl.length > 10;
    const pdfId = escapeContentHtml(post.id);
    const isRealCover = post.img && post.img.trim() && post.img.trim() !== 'images/logo.jpg';
    const coverThumb = isRealCover
      ? `<div class="book-pdf-card__icon book-pdf-card__icon--cover" aria-hidden="true"><img class="book-pdf-card__cover-img" src="${escapeContentHtml(post.img)}" alt="" loading="lazy"></div>`
      : `<div class="book-pdf-card__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg><span class="book-pdf-card__ext">PDF</span></div>`;
    if (hasPdf) {
      return `<article class="book-pdf-card" data-book-post-id="${pdfId}">${coverThumb}<div class="book-pdf-card__info"><span class="book-pdf-card__badge ${category.badgeClass}"><span>${category.icon}</span> ${category.label}</span><h3 class="book-pdf-card__title">${escapeContentHtml(title)}</h3><p class="book-pdf-card__author">${escapeContentHtml(post.authorAr || (isAr ? 'رحّالة عبر التاريخ' : 'Rahala Through History'))}</p></div><div class="book-pdf-card__actions"><button type="button" class="book-pdf-card__btn book-pdf-card__btn--read" data-pdf-open="${pdfId}" title="${isAr ? 'اقرأ في المتصفح' : 'Read in Browser'}"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg><span>${isAr ? 'قراءة' : 'Read'}</span></button><a class="book-pdf-card__btn book-pdf-card__btn--download" href="${escapeContentHtml(post.pdfUrl)}" download="${escapeContentHtml(sanitizeDownloadFilename(title))}.pdf" title="${isAr ? 'تحميل PDF' : 'Download PDF'}"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg><span>${isAr ? 'تحميل' : 'Download'}</span></a><button type="button" class="book-pdf-card__btn book-pdf-card__btn--share" data-book-share="${pdfId}" title="${isAr ? 'مشاركة الكتاب' : 'Share Book'}"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg><span>${isAr ? 'مشاركة' : 'Share'}</span></button></div></article>`;
    }
    return `<article class="book-pdf-card book-pdf-card--no-pdf" data-book-post-id="${pdfId}"><div class="book-pdf-card__icon book-pdf-card__icon--text"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg></div><div class="book-pdf-card__info"><span class="book-pdf-card__badge ${category.badgeClass}"><span>${category.icon}</span> ${category.label}</span><h3 class="book-pdf-card__title">${escapeContentHtml(title)}</h3><p class="book-pdf-card__author">${escapeContentHtml(post.authorAr || (isAr ? 'رحّالة عبر التاريخ' : 'Rahala Through History'))}</p></div><div class="book-pdf-card__actions"><button type="button" class="book-pdf-card__btn book-pdf-card__btn--read" data-book-post-id="${pdfId}" title="${isAr ? 'اقرأ المحتوى' : 'Read Content'}"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg><span>${isAr ? 'قراءة' : 'Read'}</span></button><button type="button" class="book-pdf-card__btn book-pdf-card__btn--share" data-book-share="${pdfId}" title="${isAr ? 'مشاركة المحتوى' : 'Share Content'}"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg><span>${isAr ? 'مشاركة' : 'Share'}</span></button></div></article>`;
  }).join('') : `<div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; color: var(--text-muted);"><p>${isAr ? 'لا توجد منشورات في هذا التصنيف حالياً.' : 'No published content in this category yet.'}</p></div>`;
  container.querySelectorAll('[data-pdf-open]').forEach(btn => btn.addEventListener('click', e => { e.stopPropagation(); openPdfReader(btn.dataset.pdfOpen); }));
  container.querySelectorAll('.book-pdf-card--no-pdf [data-book-post-id]').forEach(card => card.addEventListener('click', () => { const pid = card.dataset.bookPostId; openArticleReader(pid, getMergedBookList('all'), true); }));
  container.querySelectorAll('[data-book-share]').forEach(btn => btn.addEventListener('click', e => { e.stopPropagation(); shareBook(btn.dataset.bookShare); }));
}

function initBookBlog() {
  if (!document.getElementById('book-blog-grid') && !document.getElementById('book-shelf')) return;
  renderBookBlogGrid('all');
  document.querySelectorAll('[data-book-category]').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('[data-book-category]').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    if (button.dataset.bookCategory !== 'encyclopedia') activeEncyclopediaAuthor = null;
    if (getContentPageType() === 'books') {
      visibleBookCount = CONTENT_PAGE_BATCH_SIZE;
      updateContentLoadMore('books', 0, 0);
    }
    renderBookBlogGrid(button.dataset.bookCategory || 'all');
  }));
  // Book publish controls moved to Admin Dashboard only
}

// Category Helper
function getCategoryInfo(catKey, lang) {
  const isAr = lang === 'ar';
  const mapping = {
    ancient: {
      label: isAr ? 'تاريخ مصري قديم' : 'Ancient Egypt',
      icon: '🏛️',
      badgeClass: 'cat-badge--ancient'
    },
    islamic: {
      label: isAr ? 'تاريخ اسلامي' : 'Islamic Egypt',
      icon: '🕌',
      badgeClass: 'cat-badge--islamic'
    },
    coptic: {
      label: isAr ? 'تاريخ قبطي' : 'Coptic Egypt',
      icon: '⛪',
      badgeClass: 'cat-badge--coptic'
    },
    modern: {
      label: isAr ? 'تاريخ الحديث و المعاصر' : 'Modern & Contemporary History',
      icon: '🏙️',
      badgeClass: 'cat-badge--modern'
    },
    europe: {
      label: isAr ? 'تاريخ أوروبا' : 'European History',
      icon: '🏰',
      badgeClass: 'cat-badge--europe'
    },
    language: {
      label: isAr ? 'مقالات اللغة' : 'Language Articles',
      icon: '🗣️',
      badgeClass: 'cat-badge--language'
    }
  };
  return mapping[catKey] || {
    label: isAr ? 'تاريخ وتراث' : 'History & Heritage',
    icon: '📜',
    badgeClass: 'cat-badge--ancient'
  };
}

// Format Date Helper
function formatArticleDate(dateStr, lang) {
  if (!dateStr) return '';
  // A plain YYYY-MM-DD is treated as a local calendar date. Passing it straight to
  // new Date() makes it UTC midnight, which renders as the previous day for anyone
  // west of Greenwich and would alter the original publication date.
  let dateObj;
  const plain = String(dateStr).trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (plain) {
    dateObj = new Date(Number(plain[1]), Number(plain[2]) - 1, Number(plain[3]));
  } else {
    dateObj = new Date(dateStr);
  }
  if (isNaN(dateObj.getTime())) return dateStr;
  
  if (lang === 'ar') {
    return dateObj.toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' });
  } else {
    return dateObj.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  }
}

// Retained local cache for Facebook articles from the legacy importer.
let fbPublishedPostsCache = [];

// Tracks whether the remote articles are still loading, finished loading,
// or failed. The grid uses this to distinguish "still loading" from a genuinely
// empty category, so it never flashes "No articles found" while data is in flight.
let blogDataState = 'loading'; // 'loading' | 'ready' | 'error'

// The category the visitor currently has selected in the blog filter, so a data
// refresh never yanks them back to the "all" tab.
function currentBlogCategory() {
  const btn = document.querySelector('.blog-filter-btn.active');
  return btn ? (btn.getAttribute('data-blog-category') || 'all') : 'all';
}

const CONTENT_PAGE_BATCH_SIZE = 12;
let visibleArticleCount = CONTENT_PAGE_BATCH_SIZE;
let visibleBookCount = CONTENT_PAGE_BATCH_SIZE;

function getContentPageType() {
  return document.body.dataset.contentPage || '';
}

function getContentSearchQuery() {
  const input = document.getElementById('content-search');
  return input ? input.value.trim().toLocaleLowerCase() : '';
}

function matchesContentSearch(item, query) {
  if (!query) return true;
  const searchable = [
    item.titleAr, item.titleEn, item.excerptAr, item.excerptEn,
    item.contentAr, item.contentEn, item.authorAr, item.authorEn,
    item.author, item.descAr, item.descEn, item.tagAr, item.tagEn
  ].filter(Boolean).join(' ').toLocaleLowerCase();
  return searchable.includes(query);
}

function updateContentLoadMore(type, total, visible) {
  const button = document.getElementById(`${type}-load-more`);
  if (!button) return;
  button.hidden = visible >= total;
  button.textContent = translations[currentLang].content_load_more;
}

function getPublicationTimestamp(item) {
  const publishedAt = Number(item && item.publishedAt);
  if (Number.isFinite(publishedAt) && publishedAt > 0) return publishedAt;
  const date = String(item && item.date || '');
  const timestamp = Date.parse(/^\d{4}-\d{2}-\d{2}$/.test(date) ? `${date}T00:00:00Z` : date);
  return Number.isNaN(timestamp) ? 0 : timestamp;
}

function sortNewestFirst(items) {
  return items.sort((a, b) => getPublicationTimestamp(b) - getPublicationTimestamp(a));
}

// Paint the previous visit's articles straight from localStorage so returning
// visitors see content instantly, before Supabase answers. loadBlogData() then
// replaces them with the fresh copy.
function seedBlogCachesFromLocal() {
  try {
    const fas = JSON.parse(localStorage.getItem('rahala_fas_articles_cache') || '[]');
    if (Array.isArray(fas)) fasPostsCache = fas;
  } catch (e) { /* ignore */ }
  try {
    const fb = JSON.parse(localStorage.getItem('rahala_fb_published_articles_cache') || '[]');
    if (Array.isArray(fb)) fbPublishedPostsCache = fb;
  } catch (e) { /* ignore */ }
}

function getMergedBlogPosts() {
  const defaults = getBlogPosts();
  const fbToArticle = (post) => ({
    id: 'fb-' + post.fbId,
    category: post.category || 'ancient',
    date: post.date || (post.createdTime ? post.createdTime.slice(0, 10) : ''),
    publishedAt: post.publishedAt || 0,
    authorAr: post.authorAr || 'رحّالة عبر التاريخ',
    authorEn: post.authorEn || 'Rahala Through History',
    readTimeAr: post.readTimeAr || '4 دقائق قراءة',
    readTimeEn: post.readTimeEn || '4 min read',
    img: post.img || post.imageUrl || 'images/logo.jpg',
    titleAr: post.titleAr || post.title || 'مقال من فيسبوك',
    titleEn: post.titleEn || post.title || 'Facebook Article',
    excerptAr: post.excerptAr || post.excerpt || '',
    excerptEn: post.excerptEn || post.excerpt || '',
    contentAr: post.contentAr || '',
    contentEn: post.contentEn || '',
    fbId: post.fbId,
    permalink: post.permalink || ''
  });
  const fbArticles = fbPublishedPostsCache
    .filter(p => p && p.status === 'published')
    .map(fbToArticle);
  const seen = new Set(defaults.map(p => p.id));
  const merged = defaults.slice();
  fbArticles.forEach(a => { if (!seen.has(a.id)) { merged.push(a); seen.add(a.id); } });
  // Supabase and legacy "post fas" records are already normalized to site shape.
  fasPostsCache.forEach(a => {
    if (!a || !a.id) return;
    const article = {
      id: a.id,
      category: a.category || 'ancient',
      date: a.date || '',
      dateOriginal: a.dateOriginal || '',
      publishedAt: a.publishedAt || 0,
      authorAr: a.authorAr || 'رحّالة عبر التاريخ',
      authorEn: a.authorEn || 'Rahala Through History',
      readTimeAr: a.readTimeAr || '4 دقائق قراءة',
      readTimeEn: a.readTimeEn || '4 min read',
      img: a.img || 'images/logo.jpg',
      titleAr: a.titleAr || '',
      titleEn: a.titleEn || a.titleAr || '',
      excerptAr: a.excerptAr || '',
      excerptEn: a.excerptEn || a.excerptAr || '',
      contentAr: a.contentAr || '',
      contentEn: a.contentEn || a.contentAr || '',
      source: a.source || 'post-fas'
    };
    const existingIndex = merged.findIndex(post => post.id === article.id);
    if (existingIndex >= 0) merged[existingIndex] = Object.assign({}, merged[existingIndex], article);
    else merged.push(article);
    seen.add(a.id);
  });
  return sortNewestFirst(merged);
}

// Public Supabase posts, with a local cache fallback.
let fasPostsCache = [];

// Wait until DataService initialization has settled (success OR failure). Falls back to
// the old isReady() check for older cached copies of dataService.js, and gives up
// after maxMs so a hung network never leaves the grid stuck on "Loading".
function waitForDataService(maxMs) {
  if (typeof DataService === 'undefined') return Promise.resolve(false);
  if (typeof DataService.ready === 'function') {
    return Promise.race([
      DataService.ready(),
      new Promise(resolve => setTimeout(() => resolve(DataService.isReady ? DataService.isReady() : false), maxMs || 15000))
    ]);
  }
  if (typeof DataService.isReady === 'function') return Promise.resolve(DataService.isReady());
  return Promise.resolve(false);
}

// Fetch one data source with a hard timeout. Never rejects in a way that blocks
// the grid: a failed/timeout source simply leaves its cache untouched.
async function fetchSource(getter) {
  if (typeof DataService === 'undefined' || typeof getter !== 'function') return null;
  try {
    return await Promise.race([
      getter(),
      new Promise(resolve => setTimeout(() => resolve(null), 12000))
    ]);
  } catch (err) {
    console.warn('[Blog] source fetch failed:', err && err.message);
    return null;
  }
}

async function loadFasPosts() {
  const posts = await fetchSource(DataService && DataService.getFasArticles);
  if (Array.isArray(posts)) fasPostsCache = posts;
}

async function loadFbPublishedPosts() {
  const posts = await fetchSource(DataService && DataService.getPublishedFbArticles);
  if (Array.isArray(posts)) fbPublishedPostsCache = posts;
}

// Single entry point for Supabase-backed articles. It shows the loading state,
// waits for Supabase, loads both sources, then flips to ready/error and re-renders
// exactly once. Repeated calls reuse the same in-flight promise (no duplicate reads).
let blogLoadPromise = null;
async function loadBlogData() {
  if (blogLoadPromise) return blogLoadPromise;
  blogLoadPromise = (async () => {
    blogDataState = 'loading';
    const readyReached = await waitForDataService(15000);

    await Promise.all([loadFasPosts(), loadFbPublishedPosts()]);

    const hasCached = (Array.isArray(fasPostsCache) && fasPostsCache.length > 0) ||
                      (Array.isArray(fbPublishedPostsCache) && fbPublishedPostsCache.length > 0);
    // Only treat this as a hard failure when Supabase never became usable AND we
    // have nothing cached to show. Otherwise we consider the data loaded (possibly
    // empty), which is what lets the UI show the real empty state.
    blogDataState = (!readyReached && !hasCached) ? 'error' : 'ready';

    refreshBlogGrid();
    return blogDataState;
  })();
  return blogLoadPromise;
}

function retryBlogData() {
  blogLoadPromise = null;
  blogDataState = 'loading';
  refreshBlogGrid();
  return loadBlogData();
}

// Re-render the blog views without resetting the visitor's chosen category.
function refreshBlogGrid() {
  if (typeof renderLatestPosts === 'function') renderLatestPosts();
  if (typeof renderBlogGrid === 'function') renderBlogGrid(currentBlogCategory());
}

// --------------------------------------------------------------------------
// 14. RENDER LATEST POSTS SECTION
// --------------------------------------------------------------------------
function renderLatestPosts() {
  const section = document.getElementById('blog');
  const featured = document.getElementById('blog-featured');
  const cards = document.getElementById('blog-latest-grid');
  if (!section || !featured || !cards) return;

  const posts = getMergedBlogPosts();
  const isAr = currentLang === 'ar';
  section.hidden = posts.length === 0;
  if (!posts.length) {
    featured.innerHTML = '';
    cards.innerHTML = '';
    return;
  }

  const categoryHtml = post => {
    const category = getCategoryInfo(post.category, currentLang);
    return `<span class="article-badge ${category.badgeClass}"><span>${category.icon}</span><span>${escapeContentHtml(category.label)}</span></span>`;
  };
  const titleOf = post => escapeContentHtml(isAr ? post.titleAr : (post.titleEn || post.titleAr));
  const imageOf = post => escapeContentHtml(post.img || 'images/logo.jpg');

  featured.innerHTML = `
    <button type="button" class="home-feature-card" data-home-article-id="${escapeContentHtml(posts[0].id)}" aria-label="${titleOf(posts[0])}">
      <img src="${imageOf(posts[0])}" alt="" loading="lazy">
      <span class="home-feature-card__overlay">
        <span class="home-feature-card__meta">${categoryHtml(posts[0])}<span>${escapeContentHtml(formatArticleDate(posts[0].date, currentLang))}</span></span>
        <strong>${titleOf(posts[0])}</strong>
      </span>
    </button>`;
  cards.innerHTML = posts.slice(1, 4).map(post => `
    <button type="button" class="home-article-card" data-home-article-id="${escapeContentHtml(post.id)}" aria-label="${titleOf(post)}">
      <img src="${imageOf(post)}" alt="" loading="lazy">
      <span class="home-article-card__body">${categoryHtml(post)}<strong>${titleOf(post)}</strong></span>
    </button>`).join('');

  document.querySelectorAll('[data-home-article-id]').forEach(card => {
    card.addEventListener('click', () => openArticleReader(card.getAttribute('data-home-article-id')));
  });
}

// --------------------------------------------------------------------------
// 15. RENDER MAIN BLOG GRID (With 4 Category Filtering)
// --------------------------------------------------------------------------
// Message shown inside the blog grid when the current filter has no cards. It
// separates the three states: still loading, load failed, and genuinely empty.
function renderBlogStatus() {
  const isAr = currentLang === 'ar';
  if (blogDataState === 'loading') {
    return `
      <div class="blog-status blog-status--loading" style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; color: var(--text-muted);">
        <span class="blog-status__spinner" aria-hidden="true"></span>
        <p style="font-size: 1.05rem; font-weight: 700; margin-top: 0.85rem;">${isAr ? 'جاري تحميل المقالات...' : 'Loading articles…'}</p>
      </div>
    `;
  }
  if (blogDataState === 'error') {
    return `
      <div class="blog-status blog-status--error" style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; color: var(--text-muted);">
        <p style="font-size: 1.1rem; font-weight: 700;">${isAr ? 'تعذّر تحميل المقالات.' : 'Could not load articles.'}</p>
        <p style="font-size: 0.9rem; margin-top: 0.5rem;">${isAr ? 'تأكّد من اتصالك بالإنترنت ثم حاول مرة أخرى.' : 'Please check your connection and try again.'}</p>
        <button type="button" class="btn btn--secondary btn--sm" data-blog-retry style="margin-top: 1rem;">${isAr ? 'إعادة المحاولة' : 'Retry'}</button>
      </div>
    `;
  }
  return `
    <div class="blog-status blog-status--empty" style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; color: var(--text-muted);">
      <p style="font-size: 1.1rem; font-weight: 700;">${isAr ? 'لا توجد مقالات في هذا التصنيف حالياً.' : 'No articles found in this category yet.'}</p>
    </div>
  `;
}

function renderBlogGrid(activeCategory = 'all') {
  const container = document.getElementById('blog-grid');
  if (!container) return;

  const isAr = currentLang === 'ar';
  const isArticlesPage = getContentPageType() === 'articles';
  const query = isArticlesPage ? getContentSearchQuery() : '';
  const posts = getMergedBlogPosts();
  const categoryFiltered = activeCategory === 'all'
    ? posts
    : posts.filter(post => post.category === activeCategory);
  const filtered = isArticlesPage
    ? categoryFiltered.filter(post => matchesContentSearch(post, query))
    : categoryFiltered;
  const visible = isArticlesPage ? filtered.slice(0, visibleArticleCount) : filtered;

  if (filtered.length === 0) {
    container.innerHTML = isArticlesPage && query
      ? `<div class="content-empty" style="grid-column:1/-1">${translations[currentLang].content_no_search_results}</div>`
      : renderBlogStatus();
    const retryBtn = container.querySelector('[data-blog-retry]');
    if (retryBtn) retryBtn.addEventListener('click', () => retryBlogData());
    if (isArticlesPage) updateContentLoadMore('articles', 0, 0);
    return;
  }

  container.innerHTML = visible.map(post => {
    const catInfo = getCategoryInfo(post.category, currentLang);
    const title = isAr ? post.titleAr : (post.titleEn || post.titleAr);
    const excerpt = isAr ? post.excerptAr : (post.excerptEn || post.excerptAr);
    const author = isAr ? (post.authorAr || 'رحّالة عبر التاريخ') : (post.authorEn || 'Rahala Through History');
    const readTime = isAr ? (post.readTimeAr || '5 دقائق قراءة') : (post.readTimeEn || '5 min read');
    const formattedDate = formatArticleDate(post.date, currentLang);

    return `
      <article class="blog-card" data-post-id="${post.id}" data-category="${post.category}">
        <div class="blog-card__media">
          <img src="${post.img}" alt="${title}" loading="lazy">
          <span class="article-badge ${catInfo.badgeClass}">
            <span>${catInfo.icon}</span>
            <span>${catInfo.label}</span>
          </span>
        </div>
        <div class="blog-card__body">
          <div>
            <div class="blog-card__meta">
              <span class="blog-card__meta-item">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <span>${formattedDate}</span>
              </span>
              <span class="blog-card__meta-item">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                <span>${author}</span>
              </span>
            </div>
            <h3 class="blog-card__title">${title}</h3>
            <p class="blog-card__excerpt">${excerpt}</p>
          </div>
          <div class="blog-card__btn">
            <span>${isAr ? 'اقرأ المقال بالكامل' : 'Read Full Article'}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </div>
        </div>
      </article>
    `;
  }).join('');

  // Attach click listeners to cards
  container.querySelectorAll('.blog-card').forEach(card => {
    card.addEventListener('click', () => {
      const postId = card.getAttribute('data-post-id');
      openArticleReader(postId);
    });
  });
  if (isArticlesPage) updateContentLoadMore('articles', filtered.length, visible.length);
}

// --------------------------------------------------------------------------
// 16. BLOG CATEGORIES FILTER CONTROLLER
// --------------------------------------------------------------------------
function initBlogCategories() {
  const filterBtns = document.querySelectorAll('.blog-filter-btn');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const cat = btn.getAttribute('data-blog-category') || 'all';
      if (getContentPageType() === 'articles') visibleArticleCount = CONTENT_PAGE_BATCH_SIZE;
      renderBlogGrid(cat);
    });
  });
}

// --------------------------------------------------------------------------
// 17. ARTICLE READER MODAL (Open, Populate & View Full Post)
// --------------------------------------------------------------------------
function openArticleReader(postId, sourcePosts, isBookBlog = false) {
  const posts = sourcePosts || getMergedBlogPosts();
  const post = posts.find(p => p.id === postId);
  if (!post) return;

  const modal = document.getElementById('article-modal');
  const modalImg = document.getElementById('article-modal-img');
  const modalCat = document.getElementById('article-modal-category');
  const modalDate = document.getElementById('article-modal-date');
  const modalAuthor = document.getElementById('article-modal-author');
  const modalReadTime = document.getElementById('article-modal-readtime');
  const modalTitle = document.getElementById('article-modal-title');
  const modalContent = document.getElementById('article-modal-content');
  const shareWaBtn = document.getElementById('article-share-wa');

  const isAr = currentLang === 'ar';
  const catInfo = isBookBlog ? getBookBlogCategoryInfo(post.category, currentLang) : getCategoryInfo(post.category, currentLang);
  const title = isAr ? post.titleAr : (post.titleEn || post.titleAr);
  const author = isAr ? (post.authorAr || 'رحّالة عبر التاريخ') : (post.authorEn || 'Rahala Through History');
  const readTime = isAr ? (post.readTimeAr || '5 دقائق قراءة') : (post.readTimeEn || '5 min read');
  const content = isAr ? (post.contentAr || post.excerptAr || post.contentEn || post.excerptEn || '') : (post.contentEn || post.excerptEn || post.contentAr || post.excerptAr || '');
  const formattedDate = formatArticleDate(post.date, currentLang);

  modalImg.src = post.img;
  modalImg.alt = title;
  modalCat.className = `article-badge ${catInfo.badgeClass}`;
  modalCat.innerHTML = `<span>${catInfo.icon}</span> <span>${catInfo.label}</span>`;
  modalDate.textContent = formattedDate;
  modalAuthor.textContent = author;
  modalReadTime.textContent = readTime;
  modalTitle.textContent = title;
  modalContent.innerHTML = content;

  // WhatsApp share link for this article
  const waText = isAr
    ? `مرحباً، قرأت مقال "${title}" في مقالات رحّالة عبر التاريخ، وأود الاستفسار عن الجولات والأنشطة المتعلقة به.`
    : `Hello, I read the article "${title}" on Rahala Through History blog and would like to inquire about related tours and experiences.`;
  shareWaBtn.href = buildWhatsAppLink(waText);

  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function initArticleReaderModal() {
  const modal = document.getElementById('article-modal');
  const modalClose = document.getElementById('article-modal-close');
  const modalOverlay = document.getElementById('article-modal-overlay');

  function closeReader() {
    if (modal) {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  }

  if (modalClose) modalClose.addEventListener('click', closeReader);
  if (modalOverlay) modalOverlay.addEventListener('click', closeReader);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) {
      closeReader();
    }
  });
}

// --------------------------------------------------------------------------
// 17b. PDF BOOK READER MODAL
// --------------------------------------------------------------------------
// PDF.js CDN (works on static/GitHub Pages; loaded lazily only when reading)
// PDF.js is served locally (no remote CDN) so the book reader always works even
// when public CDN hosts (e.g. jsdelivr) are slow or blocked on visitor networks.
const PDFJS_URL = 'js/vendor/pdfjs/pdf.min.js';
const PDFJS_WORKER_URL = 'js/vendor/pdfjs/pdf.worker.min.js';

// Module-level reader state shared between openPdfReader and the toolbar wiring.
const PdfReaderState = {
  pdf: null,
  page: 1,
  numPages: 0,
  scale: 1,
  renderTask: null,
  getDocTask: null
};

function loadPdfJs() {
  return new Promise((resolve, reject) => {
    if (window.pdfjsLib) { try { window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER_URL; } catch (e) {} resolve(window.pdfjsLib); return; }
    const existing = document.querySelector('script[src="' + PDFJS_URL + '"]');
    if (existing) { existing.addEventListener('load', () => resolve(window.pdfjsLib)); existing.addEventListener('error', () => reject(new Error('pdfjs load failed'))); return; }
    const s = document.createElement('script');
    s.src = PDFJS_URL;
    s.async = true;
    s.onload = () => { try { window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER_URL; } catch (e) {} resolve(window.pdfjsLib); };
    s.onerror = () => reject(new Error('pdfjs load failed'));
    document.head.appendChild(s);
  });
}

function showPdfFallback(msg, url) {
  const scroll = document.getElementById('pdf-reader-scroll');
  const toolbar = document.getElementById('pdf-reader-toolbar');
  const loading = document.getElementById('pdf-reader-loading');
  const fallback = document.getElementById('pdf-reader-fallback');
  const viewer = document.getElementById('pdf-reader-iframe');
  const fbMsg = document.getElementById('pdf-reader-fallback-msg');
  const fbOpen = document.getElementById('pdf-reader-fallback-open');
  if (scroll) scroll.hidden = true;
  if (toolbar) toolbar.hidden = true;
  if (loading) loading.hidden = true;
  if (viewer) viewer.hidden = true;
  if (fbMsg) fbMsg.textContent = msg;
  if (fbOpen) fbOpen.href = url;
  if (fallback) { fallback.hidden = false; }
}

async function renderCurrentPdfPage() {
  const wrap = document.getElementById('pdf-reader-scroll');
  const canvas = document.getElementById('pdf-reader-canvas');
  const st = PdfReaderState;
  if (!st.pdf || !wrap || !canvas) return;
  if (st.page < 1) st.page = 1;
  if (st.page > st.numPages) st.page = st.numPages;
  try {
    const page = await st.pdf.getPage(st.page);
    if (!st.scale) {
      const base = page.getViewport({ scale: 1 });
      const avail = wrap.clientWidth || 1;
      let fit = avail / base.width;
      const cap = 2;
      st.scale = Math.min(Math.max(fit, 0.25), cap);
      const sorted = [0.5, 0.75, 1, 1.25, 1.5, 2];
      st.scale = sorted.reduce((acc, v) => (Math.abs(v - st.scale) < Math.abs(acc - st.scale) ? v : acc), st.scale);
    }
    const dpr = (window.devicePixelRatio || 1);
    const viewport = page.getViewport({ scale: st.scale });
    canvas.width = Math.floor(viewport.width * dpr);
    canvas.height = Math.floor(viewport.height * dpr);
    canvas.style.width = viewport.width + 'px';
    canvas.style.height = viewport.height + 'px';
    canvas.style.background = '#fff';
    if (st.renderTask) { try { st.renderTask.cancel(); } catch (e) {} }
    let ctx = null;
    try { ctx = canvas.getContext('2d'); } catch (e) { ctx = null; }
    if (ctx && ctx.setTransform) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (ctx) {
      st.renderTask = page.render({ canvasContext: ctx, viewport: viewport });
      try { await st.renderTask.promise; } finally { st.renderTask = null; }
    }
    const pi = document.getElementById('pdf-reader-page');
    const pg = document.getElementById('pdf-reader-pages');
    const zl = document.getElementById('pdf-reader-zoom-label');
    if (pi) pi.value = st.page;
    if (pg) pg.textContent = '/ ' + st.numPages;
    if (zl) zl.textContent = Math.round(st.scale * 100) + '%';
    if (pi) { pi.max = st.numPages; pi.min = 1; }
    const prev = document.getElementById('pdf-reader-prev');
    const next = document.getElementById('pdf-reader-next');
    if (prev) prev.disabled = st.page <= 1;
    if (next) next.disabled = st.page >= st.numPages;
  } catch (err) {
    if (err && (err.name === 'RenderingCancelledException' || /cancel/i.test(String(err && err.message)))) return;
    throw err;
  }
}

async function startPdfJsReader(url) {
  const scroll = document.getElementById('pdf-reader-scroll');
  const toolbar = document.getElementById('pdf-reader-toolbar');
  const loading = document.getElementById('pdf-reader-loading');
  const fallback = document.getElementById('pdf-reader-fallback');
  const viewer = document.getElementById('pdf-reader-iframe');
  const st = PdfReaderState;
  const isAr = currentLang === 'ar';
  if (viewer) viewer.hidden = true;
  if (scroll) scroll.hidden = true;
  if (toolbar) toolbar.hidden = true;
  if (fallback) fallback.hidden = true;
  if (loading) { loading.hidden = false; }
  const loadTimeout = new Promise((_, reject) => setTimeout(() => reject(new Error('pdfjs load timeout')), 12000));
  try {
    await Promise.race([loadPdfJs(), loadTimeout]);
    if (st.getDocTask) { try { st.getDocTask.destroy(); } catch (e) {} }
    if (loading) loading.hidden = true;
    st.getDocTask = window.pdfjsLib.getDocument({ url: url });
    st.pdf = await Promise.race([st.getDocTask.promise, loadTimeout]);
    st.numPages = st.pdf.numPages;
    st.page = 1;
    st.scale = 0;
    if (toolbar) toolbar.hidden = false;
    if (scroll) scroll.hidden = false;
    await renderCurrentPdfPage();
  } catch (err) {
    // Any failure (blocked/slow library, load error, render error): fall back to a
    // native in-page iframe. GitHub Pages serves the PDF as application/pdf so the
    // browser's own viewer renders it — this always opens, including on mobile.
    try { if (st.getDocTask) { st.getDocTask.destroy(); } } catch (e) {}
    st.pdf = null;
    st.numPages = 0;
    if (loading) loading.hidden = true;
    if (scroll) scroll.hidden = true;
    if (toolbar) toolbar.hidden = true;
    if (fallback) fallback.hidden = true;
    if (viewer) { viewer.hidden = false; viewer.src = url; }
  }
}

function openPdfReader(postId) {
  const post = getMergedBookList('all').find(p => p.id === postId);
  if (!post || !post.pdfUrl) return;
  const isAr = currentLang === 'ar';
  const title = isAr ? post.titleAr : (post.titleEn || post.titleAr);
  const modal = document.getElementById('pdf-reader-modal');
  const viewer = document.getElementById('pdf-reader-iframe');
  const scroll = document.getElementById('pdf-reader-scroll');
  const toolbar = document.getElementById('pdf-reader-toolbar');
  const loading = document.getElementById('pdf-reader-loading');
  const fallback = document.getElementById('pdf-reader-fallback');
  const titleEl = document.getElementById('pdf-reader-title');
  const downloadBtn = document.getElementById('pdf-reader-download');
  const openBtn = document.getElementById('pdf-reader-open');
  const fbOpen = document.getElementById('pdf-reader-fallback-open');
  if (!modal || !viewer) return;
  titleEl.textContent = title;
  downloadBtn.href = post.pdfUrl;
  downloadBtn.download = sanitizeDownloadFilename(title) + '.pdf';
  if (openBtn) openBtn.href = post.pdfUrl;
  if (fbOpen) fbOpen.href = post.pdfUrl;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  if (scroll) scroll.scrollTop = 0;
  // data: URLs (admin-published, stored per-browser in localStorage) can only be
  // shown in the iframe that already reads them; real static PDFs use the in-page
  // PDF.js reader so they open and stay readable on mobile (no new tab / auto-download).
  const isDataUrl = post.pdfUrl.indexOf('data:') === 0;
  if (isDataUrl) {
    if (fallback) fallback.hidden = true;
    if (scroll) scroll.hidden = true;
    if (toolbar) toolbar.hidden = true;
    if (loading) loading.hidden = true;
    viewer.hidden = false;
    viewer.src = post.pdfUrl;
  } else {
    startPdfJsReader(post.pdfUrl);
  }
}

function initPdfReaderModal() {
  const modal = document.getElementById('pdf-reader-modal');
  const closeBtn = document.getElementById('pdf-reader-close');
  const overlay = document.getElementById('pdf-reader-overlay');
  function closePdf() {
    if (modal) { modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
    const viewer = document.getElementById('pdf-reader-iframe');
    const scroll = document.getElementById('pdf-reader-scroll');
    const toolbar = document.getElementById('pdf-reader-toolbar');
    const loading = document.getElementById('pdf-reader-loading');
    const fallback = document.getElementById('pdf-reader-fallback');
    const canvas = document.getElementById('pdf-reader-canvas');
    if (viewer) { viewer.src = ''; viewer.hidden = false; }
    if (scroll) scroll.hidden = true;
    if (toolbar) toolbar.hidden = true;
    if (loading) loading.hidden = true;
    if (fallback) fallback.hidden = true;
    if (canvas) { canvas.width = 0; canvas.height = 0; }
    const st = PdfReaderState;
    if (st.renderTask) { try { st.renderTask.cancel(); } catch (e) {} st.renderTask = null; }
    if (st.getDocTask) { try { st.getDocTask.destroy(); } catch (e) {} st.getDocTask = null; }
    st.pdf = null; st.numPages = 0; st.page = 1; st.scale = 1;
  }
  if (closeBtn) closeBtn.addEventListener('click', closePdf);
  if (overlay) overlay.addEventListener('click', closePdf);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) closePdf(); });

  const zoomIn = document.getElementById('pdf-reader-zoom-in');
  const zoomOut = document.getElementById('pdf-reader-zoom-out');
  const prevBtn = document.getElementById('pdf-reader-prev');
  const nextBtn = document.getElementById('pdf-reader-next');
  const pageInput = document.getElementById('pdf-reader-page');
  if (zoomIn) zoomIn.addEventListener('click', () => { const st = PdfReaderState; st.scale = Math.min((st.scale || 1) * 1.2, 4); renderCurrentPdfPage().catch(() => {}); });
  if (zoomOut) zoomOut.addEventListener('click', () => { const st = PdfReaderState; st.scale = Math.max((st.scale || 1) / 1.2, 0.25); renderCurrentPdfPage().catch(() => {}); });
  if (prevBtn) prevBtn.addEventListener('click', () => { const st = PdfReaderState; if (st.page > 1) { st.page -= 1; renderCurrentPdfPage().catch(() => {}); } });
  if (nextBtn) nextBtn.addEventListener('click', () => { const st = PdfReaderState; if (st.page < st.numPages) { st.page += 1; renderCurrentPdfPage().catch(() => {}); } });
  if (pageInput) pageInput.addEventListener('change', () => { const st = PdfReaderState; const v = parseInt(pageInput.value, 10); if (!isNaN(v) && v >= 1 && v <= st.numPages) { st.page = v; renderCurrentPdfPage().catch(() => {}); } });
}

// --------------------------------------------------------------------------
// 17c. BOOK SHARE — direct link to a specific book (native share + copy)
// --------------------------------------------------------------------------
function buildBookShareUrl(postId) {
  const url = new URL(window.location.href);
  url.searchParams.set('book', postId);
  return url.toString();
}

function fallbackCopyText(text, isAr) {
  // Final fallback: show a prompt with the link so the visitor can copy it manually.
  const done = window.prompt(isAr ? 'انسخ رابط الكتاب:' : 'Copy the book link:', text);
  if (done) {
    try { window.prompt(isAr ? 'مكتمل! اضغط Ctrl+C ثم موافق' : 'Done! Press Ctrl+C then OK', text); } catch (e) {}
  }
}

async function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return true;
  }
  // Legacy fallback using a hidden textarea + execCommand.
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.left = '-9999px';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
  document.body.removeChild(ta);
  return ok;
}

async function shareBook(postId) {
  const post = getMergedBookList('all').find(p => p.id === postId);
  if (!post) return;
  const isAr = currentLang === 'ar';
  const title = isAr ? (post.titleAr || post.titleEn) : (post.titleEn || post.titleAr);
  const url = buildBookShareUrl(post.id);

  // 1. Try the device's native Share sheet when available (mobile-friendly).
  if (typeof navigator.share === 'function' && window.isSecureContext !== false) {
    try {
      await navigator.share({ title: title, text: isAr ? 'رابط الكتاب في مكتبة رحّالة' : 'Book link in the Rahala Library', url: url });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return; // user cancelled share sheet
      // otherwise fall through to copy link
    }
  }

  // 2. Copy the direct link to the clipboard.
  try {
    await copyToClipboard(url);
    showToast(isAr ? 'تم نسخ رابط الكتاب' : 'Book link copied');
  } catch (err) {
    fallbackCopyText(url, isAr);
  }
}

// --------------------------------------------------------------------------
// 17d. OPEN SHARED BOOK LINK — ?book=<id> takes visitors directly to a book
// --------------------------------------------------------------------------
function activateBookCategory(category) {
  const tabs = document.querySelectorAll('[data-book-category]');
  let target = null;
  tabs.forEach(t => {
    t.classList.remove('active');
    if (t.dataset.bookCategory === category) target = t;
  });
  if (!target) {
    // No matching tab; fall back to "All"
    tabs.forEach(t => { if (t.dataset.bookCategory === 'all') { t.classList.add('active'); target = t; } });
    category = 'all';
  } else {
    target.classList.add('active');
  }
  return category;
}

function handleOpenBookLink() {
  const params = new URLSearchParams(window.location.search);
  const bookId = params.get('book');
  if (!bookId) return;
  const posts = getMergedBookList('all');
  const post = posts.find(p => p && p.id === bookId);
  if (!post) return;
  const fromEncyclopedia = post.category === 'encyclopedia';

  // Show the book's category so the target card is visible.
  const category = activateBookCategory(post.category);
  if (fromEncyclopedia && post.authorKey) {
    activeEncyclopediaAuthor = post.authorKey;
  }
  renderBookBlogGrid(category);

  // Wait for layout/images to settle, then scroll to the Library and highlight.
  const delay = 350;
  setTimeout(() => {
    const section = document.getElementById('book-blog');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    const card = document.querySelector(`.book-pdf-card[data-book-post-id="${CSS.escape(bookId)}"]`);
    if (card) {
      card.classList.add('book-pdf-card--shared');
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      setTimeout(() => {
        // Optionally open the PDF reader so the visitor lands on the book content.
        if (post.pdfUrl) openPdfReader(post.id);
      }, 450);
    }
  }, delay);
}


// --------------------------------------------------------------------------
// 18. PUBLISH ARTICLE MODAL — ADMIN ONLY (moved to Admin Dashboard)
// --------------------------------------------------------------------------
// Public publish modal removed. Publishing is only available inside the Admin Panel.

// --------------------------------------------------------------------------
// 19. TOAST NOTIFICATION HELPER
// --------------------------------------------------------------------------
function showToast(message) {
  const toast = document.getElementById('toast-notification');
  const toastMsg = document.getElementById('toast-msg');
  if (!toast || !toastMsg) return;

  toastMsg.textContent = message;
  toast.classList.add('is-show');

  setTimeout(() => {
    toast.classList.remove('is-show');
  }, 3500);
}

// --------------------------------------------------------------------------
// 20. INITIALIZE BLOG ENGINE
// --------------------------------------------------------------------------
function initBlogEngine() {
  renderLatestPosts();
  renderBlogGrid('all');
  initBlogCategories();
  initArticleReaderModal();
  initPdfReaderModal();
  initBookBlog();
}

function initStandaloneContentPage() {
  const pageType = getContentPageType();
  const search = document.getElementById('content-search');
  if (search) {
    search.addEventListener('input', () => {
      if (pageType === 'articles') {
        visibleArticleCount = CONTENT_PAGE_BATCH_SIZE;
        renderBlogGrid(currentBlogCategory());
      } else if (pageType === 'books') {
        visibleBookCount = CONTENT_PAGE_BATCH_SIZE;
        const category = document.querySelector('[data-book-category].active')?.dataset.bookCategory || 'all';
        renderBookBlogGrid(category);
      }
    });
  }

  const articleMore = document.getElementById('articles-load-more');
  if (articleMore) {
    articleMore.addEventListener('click', () => {
      visibleArticleCount += CONTENT_PAGE_BATCH_SIZE;
      renderBlogGrid(currentBlogCategory());
    });
  }

  const bookMore = document.getElementById('books-load-more');
  if (bookMore) {
    bookMore.addEventListener('click', () => {
      visibleBookCount += CONTENT_PAGE_BATCH_SIZE;
      const category = document.querySelector('[data-book-category].active')?.dataset.bookCategory || 'all';
      renderBookBlogGrid(category);
    });
  }
}

// --------------------------------------------------------------------------
// 21. NEWS TICKER ENGINE
// --------------------------------------------------------------------------
const tickerStorageKey = 'rahala_ticker_items';
const defaultTickerItems = [
  { id: 'tick-1', textAr: 'مرحباً بكم في رحّالة عبر التاريخ — شركة سياحة وتوعية أثرية', textEn: 'Welcome to Rahala Through History — Tourism & Archaeological Awareness', badgeAr: 'جديد', badgeEn: 'New', badgeType: 'new', enabled: true },
  { id: 'tick-2', textAr: 'استكشف أهرامات الجيزة مع جولاتنا التاريخية المتخصصة', textEn: 'Explore the Pyramids of Giza with our specialized historical tours', badgeAr: '', badgeEn: '', badgeType: '', enabled: true },
  { id: 'tick-3', textAr: 'رحلات تعليمية للمدارس والجامعات — تواصل معنا اليوم', textEn: 'Educational trips for schools & universities — Contact us today', badgeAr: 'ساخن', badgeEn: 'Hot', badgeType: 'hot', enabled: true },
  { id: 'tick-4', textAr: 'أحدث مقالاتنا: اكتشف تاريخ مصر القديم والإسلامي والقبطي والحديث وأوروبا', textEn: 'Latest articles: Ancient, Islamic, Coptic & Modern Egypt, and European history — explore now', badgeAr: '', badgeEn: '', badgeType: '', enabled: true },
  { id: 'tick-5', textAr: 'احجز رحلتك الآن عبر واتساب: 01016643479', textEn: 'Book your trip via WhatsApp: 01016643479', badgeAr: '', badgeEn: '', badgeType: '', enabled: true },
  { id: 'tick-6', textAr: 'جولات ثقافية وأثرية في القاهرة التاريخية وأسوان والأقصر', textEn: 'Cultural & archaeological tours in Historic Cairo, Aswan & Luxor', badgeAr: '', badgeEn: '', badgeType: '', enabled: true },
  { id: 'tick-7', textAr: 'نحن نؤمن أن السفر جسرٌ معرفي يربطك بأعماق الحضارة المصرية', textEn: 'We believe travel is a bridge connecting you to the depths of Egyptian civilization', badgeAr: '', badgeEn: '', badgeType: '', enabled: true },
  { id: 'tick-8', textAr: 'تأسست رحّالة عبر التاريخ في سبتمبر 2023 بشغف أصيل للتراث', textEn: 'Rahala Through History was founded in September 2023 with genuine heritage passion', badgeAr: '', badgeEn: '', badgeType: '', enabled: true },
];
function getTickerItems() {
  try {
    const saved = localStorage.getItem(tickerStorageKey);
    if (saved) {
      const items = JSON.parse(saved);
      if (Array.isArray(items)) return items;
    }
  } catch (error) {
    console.warn('[Ticker] Could not read cached ticker items:', error.message);
  }
  return defaultTickerItems.map(item => ({ ...item }));
}
function saveTickerItems(items) {
  try { localStorage.setItem(tickerStorageKey, JSON.stringify(items)); }
  catch (error) { console.warn('[Ticker] Could not update cached ticker items:', error.message); }
}

function initNewsTicker() {
  const ticker = document.getElementById('news-ticker');
  const track  = document.getElementById('ticker-track');
  const closeBtn = document.getElementById('ticker-close');
  if (!ticker || !track || !closeBtn) return;
  let tickerItems = getTickerItems();

  // Check if dismissed in this session
  if (sessionStorage.getItem('rahala_ticker_dismissed') === '1') {
    ticker.classList.add('is-hidden');
    document.body.classList.add('ticker-dismissed');
    return;
  }

  function getVisibleItems(lang) {
    return tickerItems.filter(i => i.enabled).map(i => ({
      text: lang === 'en' ? i.textEn : i.textAr,
      badge: lang === 'en' ? (i.badgeEn || null) : (i.badgeAr || null),
      badgeType: i.badgeType || undefined,
      link: i.link || '',
      isNew: i.badgeType === 'new',
    }));
  }

  function safeTickerLink(value) {
    if (!value) return '';
    try {
      const url = new URL(value, window.location.href);
      return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : '';
    } catch (error) {
      return '';
    }
  }

  function buildItems(lang) {
    const items = getVisibleItems(lang);
    return items.map(item => {
      const badgeType = /^[a-z0-9_-]+$/i.test(item.badgeType || '') ? item.badgeType : '';
      const badgeHtml = item.badge
        ? `<span class="ticker__item-badge ticker__item-badge--${badgeType}">${escapeContentHtml(item.badge)}</span>`
        : '';
      const newClass = item.isNew ? ' ticker__item--new' : '';
      const text = escapeContentHtml(item.text);
      const link = safeTickerLink(item.link);
      const content = link
        ? `<a href="${escapeContentHtml(link)}" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:none">${text}</a>`
        : text;
      return `<span class="ticker__item${newClass}">${badgeHtml}<span class="ticker__item-dot"></span><span>${content}</span></span>`;
    }).join('');
  }

  function renderTicker(lang) {
    const single = buildItems(lang);
    track.innerHTML = single + single;
  }

  renderTicker(currentLang);
  window.__tickerLangCallback = renderTicker;

  if (typeof DataService !== 'undefined' && DataService.getTickerItems) {
    DataService.getTickerItems().then(items => {
      if (!Array.isArray(items)) return;
      tickerItems = items;
      saveTickerItems(items);
      renderTicker(currentLang);
    }).catch(error => {
      console.warn('[Ticker] Could not load published ticker items:', error.message);
    });
  }

  closeBtn.addEventListener('click', () => {
    ticker.classList.add('is-hidden');
    document.body.classList.add('ticker-dismissed');
    sessionStorage.setItem('rahala_ticker_dismissed', '1');
  });
}

let publicTripsCache = [];
let publicTripsLoadPromise = null;

function renderPublicTrips(trips) {
  const sortedTrips = Array.isArray(trips) ? sortNewestFirst(trips.slice()) : [];
  renderHomeTripsSummary(sortedTrips);
  renderTripsPage(sortedTrips);
}

function getTripImageUrl(trip) {
  try {
    const url = new URL(trip.img || 'images/logo.jpg', window.location.href);
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : 'images/logo.jpg';
  } catch (error) {
    return 'images/logo.jpg';
  }
}

function getTripTitle(trip) {
  return currentLang === 'en' ? (trip.titleEn || trip.titleAr) : trip.titleAr;
}

function renderHomeTripsSummary(trips) {
  const section = document.getElementById('trips-summary');
  const featured = document.getElementById('trips-featured');
  const cards = document.getElementById('trips-latest-grid');
  if (!section || !featured || !cards) return;

  section.hidden = trips.length === 0;
  if (!trips.length) {
    featured.innerHTML = '';
    cards.innerHTML = '';
    return;
  }

  const renderTag = trip => {
    const tag = currentLang === 'en' ? (trip.tagEn || trip.tagAr) : (trip.tagAr || trip.tagEn);
    return tag ? `<span class="article-badge">${escapeContentHtml(tag)}</span>` : '';
  };
  const latest = trips[0];
  const latestTitle = getTripTitle(latest);
  featured.innerHTML = `
    <article class="home-feature-card trip-feature-card">
      <img src="${escapeContentHtml(getTripImageUrl(latest))}" alt="" loading="lazy">
      <span class="home-feature-card__overlay">
        <span class="home-feature-card__meta">${renderTag(latest)}<span>${escapeContentHtml(formatArticleDate(latest.date, currentLang))}</span></span>
        <strong>${escapeContentHtml(latestTitle)}</strong>
        <span class="home-feature-card__description">${escapeContentHtml(currentLang === 'en' ? (latest.descEn || latest.descAr) : latest.descAr)}</span>
      </span>
    </article>`;
  cards.innerHTML = trips.slice(1, 4).map(trip => `
    <article class="home-trip-card">
      <img src="${escapeContentHtml(getTripImageUrl(trip))}" alt="" loading="lazy">
      <span class="home-trip-card__body">${renderTag(trip)}<strong>${escapeContentHtml(getTripTitle(trip))}</strong></span>
    </article>`).join('');
}

function renderTripsPage(trips) {
  const container = document.getElementById('trips-page-grid');
  if (!container) return;
  if (!trips.length) {
    container.innerHTML = `<p class="content-empty">${translations[currentLang].trips_empty}</p>`;
    return;
  }
  container.innerHTML = trips.map(trip => {
    const title = getTripTitle(trip);
    const description = currentLang === 'en' ? (trip.descEn || trip.descAr) : (trip.descAr || trip.descEn);
    const tag = currentLang === 'en' ? (trip.tagEn || trip.tagAr) : (trip.tagAr || trip.tagEn);
    return `<article class="trip-list-card">
      <img src="${escapeContentHtml(getTripImageUrl(trip))}" alt="" loading="lazy">
      <div class="trip-list-card__body">
        ${tag ? `<span class="home-book-card__category">${escapeContentHtml(tag)}</span>` : ''}
        <h2>${escapeContentHtml(title)}</h2>
        <p>${escapeContentHtml(description)}</p>
        <time datetime="${escapeContentHtml(trip.date || '')}">${escapeContentHtml(formatArticleDate(trip.date, currentLang))}</time>
      </div>
    </article>`;
  }).join('');
}

function loadPublicTrips() {
  if (publicTripsLoadPromise || typeof DataService === 'undefined' || !DataService.getTrips) return;
  publicTripsLoadPromise = DataService.getTrips().then(trips => {
    publicTripsCache = Array.isArray(trips) ? sortNewestFirst(trips.slice()) : [];
    renderPublicTrips(publicTripsCache);
  }).catch(error => {
    console.warn('[Trips] Could not load published trips:', error.message);
    publicTripsCache = [];
    renderPublicTrips(publicTripsCache);
  });
}

// --------------------------------------------------------------------------
// 21b. IMAGE UPLOAD HELPERS
// --------------------------------------------------------------------------
function compressImage(file, maxWidth, quality) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let w = img.width, h = img.height;
        if (w > maxWidth) { h = Math.round(h * maxWidth / w); w = maxWidth; }
        canvas.width = w; canvas.height = h;
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function imageUploadHTML(inputId, previewId, currentSrc, label) {
  return `<div class="img-upload-row"><div class="img-upload-preview" id="${previewId}">${currentSrc ? `<img src="${currentSrc}" alt="preview">` : '<span class="img-upload-placeholder">—</span>'}</div><label class="img-upload-btn" for="${inputId}"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg><span>${label || 'رفع صورة'}</span></label><input type="file" id="${inputId}" accept="image/jpeg,image/jpg,image/png,image/webp" class="img-upload-input" hidden></div>`;
}

function initImageUpload(inputId, previewId, onChange) {
  const input = document.getElementById(inputId);
  const preview = document.getElementById(previewId);
  if (!input) return;
  input.addEventListener('change', async () => {
    const file = input.files[0];
    if (!file) return;
    if (!['image/jpeg', 'image/jpg', 'image/png', 'image/webp'].includes(file.type)) {
      showToast(currentLang === 'ar' ? 'الصيغة غير مدعومة — استخدم JPG أو PNG أو WEBP' : 'Unsupported format — use JPG, PNG, or WEBP');
      input.value = '';
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      showToast(currentLang === 'ar' ? 'الملف أكبر من 8MB' : 'File is larger than 8MB');
      input.value = '';
      return;
    }
    try {
      const dataUrl = await compressImage(file, 1200, 0.82);
      if (preview) preview.innerHTML = `<img src="${dataUrl}" alt="preview">`;
      if (onChange) onChange(dataUrl);
    } catch (e) {
      showToast(currentLang === 'ar' ? 'خطأ في قراءة الصورة' : 'Error reading image');
    }
    input.value = '';
  });
}

// --------------------------------------------------------------------------
// 22. SITE SETTINGS & CONTENT OVERRIDES
// --------------------------------------------------------------------------
const siteSettingsKey = 'rahala_site_settings';
let siteSettingsLoadPromise = null;

function getSiteSettings() {
  try { return JSON.parse(localStorage.getItem(siteSettingsKey)) || { translations: {}, destinations: {}, images: {} }; }
  catch (error) { return { translations: {}, destinations: {}, images: {} }; }
}

function applySiteSettings() {
  const localSettings = getSiteSettings();
  applySiteSettingsData(localSettings);
  if (typeof DataService === 'undefined' || !DataService.getSiteSettings || siteSettingsLoadPromise) return;

  siteSettingsLoadPromise = Promise.all([
    DataService.getSiteSettings(),
    DataService.getDestinations ? DataService.getDestinations() : Promise.resolve(null)
  ]).then(([remoteSettings, remoteDestinations]) => {
    const settings = {
      ...localSettings,
      ...remoteSettings,
      translations: { ...(localSettings.translations || {}), ...(remoteSettings.translations || {}) },
      destinations: {
        ...(localSettings.destinations || {}),
        ...(remoteSettings.destinations || {}),
        ...(remoteDestinations || {})
      },
      images: { ...(localSettings.images || {}), ...(remoteSettings.images || {}) },
      sectionVisibility: {
        ...(localSettings.sectionVisibility || {}),
        ...(remoteSettings.sectionVisibility || {})
      }
    };
    applySiteSettingsData(settings);
    if (typeof window.__setLanguage === 'function') window.__setLanguage(currentLang);
  }).catch(error => {
    console.warn('[Settings] Could not load published settings:', error.message);
  });
}

function applySiteSettingsData(settings) {
  Object.keys(settings.translations || {}).forEach(key => {
    const [lang, translationKey] = key.split(':');
    if (translations[lang] && translationKey && typeof settings.translations[key] === 'string') {
      translations[lang][translationKey] = settings.translations[key];
    }
  });
  Object.keys(settings.destinations || {}).forEach(id => {
    if (!destinationDetails[id]) return;
    const override = settings.destinations[id] || {};
    const normalized = {
      titleAr: override.titleAr || override.title_ar,
      titleEn: override.titleEn || override.title_en,
      descAr: override.descAr || override.description_ar,
      descEn: override.descEn || override.description_en,
      tagAr: override.tagAr || override.tag_ar,
      tagEn: override.tagEn || override.tag_en,
      img: override.img || override.image_url,
      highlightsAr: override.highlightsAr || override.highlights,
      highlightsEn: override.highlightsEn || override.highlights
    };
    Object.keys(normalized).forEach(key => {
      if (normalized[key] === undefined || normalized[key] === null) delete normalized[key];
    });
    Object.assign(destinationDetails[id], normalized);
    const card = Array.from(document.querySelectorAll('[data-dest-id]'))
      .find(element => element.getAttribute('data-dest-id') === id);
    if (card) {
      const titleKey = card.querySelector('.dest-card__title')?.dataset.i18n;
      const descKey = card.querySelector('.dest-card__desc')?.dataset.i18n;
      const tagKey = card.querySelector('.dest-card__tag')?.dataset.i18n;
      if (titleKey) {
        if (typeof normalized.titleAr === 'string') translations.ar[titleKey] = normalized.titleAr;
        if (typeof normalized.titleEn === 'string') translations.en[titleKey] = normalized.titleEn;
      }
      if (descKey) {
        if (typeof normalized.descAr === 'string') translations.ar[descKey] = normalized.descAr;
        if (typeof normalized.descEn === 'string') translations.en[descKey] = normalized.descEn;
      }
      if (tagKey) {
        if (typeof normalized.tagAr === 'string') translations.ar[tagKey] = normalized.tagAr;
        if (typeof normalized.tagEn === 'string') translations.en[tagKey] = normalized.tagEn;
      }
    }
  });
  applyImageSettings(settings.images || {});
  Object.entries(settings.destinations || {}).forEach(([id, override]) => {
    const imageUrl = override && (override.img || override.image_url);
    if (imageUrl) applyImageSettings({ [`destination:${id}`]: imageUrl });
  });
  applySectionVisibility(settings.sectionVisibility || settings.sections);
  applyWhatsAppNumber(settings.whatsappNumber || settings.whatsapp_number);
}

function applySectionVisibility(visibility) {
  if (!visibility || typeof visibility !== 'object') return;
  Object.entries(visibility).forEach(([id, isVisible]) => {
    const section = document.getElementById(id);
    if (section && typeof isVisible === 'boolean') section.hidden = !isVisible;
  });
}

function applyWhatsAppNumber(value) {
  if (typeof value !== 'string') return;
  const number = value.replace(/\D/g, '');
  if (number.length < 8 || number.length > 15) return;
  RAHALA_WHATSAPP_NUMBER = number;
  document.querySelectorAll('a[href*="wa.me/"]').forEach(link => {
    let message = '';
    try { message = new URL(link.href).searchParams.get('text') || ''; }
    catch (error) {}
    link.href = buildWhatsAppLink(message);
  });
}

function applyImageSettings(images) {
  if (images.logo) document.querySelectorAll('.brand-logo__img').forEach(image => image.src = images.logo);
  if (images.hero) { const image = document.querySelector('.hero__img'); if (image) image.src = images.hero; }
  if (images.cta) { const image = document.querySelector('.cta-section__bg img'); if (image) image.src = images.cta; }
  Object.keys(images).filter(key => key.startsWith('destination:')).forEach(key => {
    const image = document.querySelector(`[data-dest-id="${key.slice(12)}"] img`);
    if (image) image.src = images[key];
  });
}
