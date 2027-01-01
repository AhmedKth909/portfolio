const galleryData = {
    design: {
        title: 'أعمال التصميم',
        subtitle: 'مجموعة مختارة من أفضل أعمال التصميم الجرافيكي',
        categories: ['الكل', 'العروض التقديمية', 'حملات وسائل التواصل الاجتماعي', 'الكاروسيل', 'الإعلانات + تصاميم', 'غلافات Reels'],
        items: [
            { title: ' إعادة تصميم لبوستر إعلاني لشركة ميناس', category: 'الإعلانات + تصاميم', description: 'Redesign لشركة ميناس ', type: 'pdf', src: './assets/design/REDESIGN21.pdf',thumbnail: './assets/design/REDESIGN21.webp' },
            { title: ' تصميم بوستر إعلاني لهوى الشام', category: 'الإعلانات + تصاميم', description: 'تصميم بوستر إعلاني لهوى الشام منتج  ', type: 'image', src: './assets/design/Designhawa.png',thumbnail: './assets/design/Designhawa.webp' },
            { title: ' تصميم بوستر ولوغو نادي انكليزي في كلية الهمك', category: 'الإعلانات + تصاميم', description: 'تصميم بوستر ولوغو نادي انكليزي في كلية الهمك ', type: 'pdf', src: './assets/design/EC.pdf',thumbnail: './assets/design/enclub2.png' },
            { title: ' إعادة تصميم لبوستر إعلاني لشركة يلاغو', category: 'الإعلانات + تصاميم', description: 'Redesign شركة يلاغو ', type: 'pdf', src: './assets/design/YFINAL.pdf',thumbnail: './assets/design/YFINAL234.webp' },
            { title: ' إعادة تصميم لبوستر إعلاني لشركة الأزرق', category: 'الإعلانات + تصاميم', description: 'Redesign لشركة الأزرق ', type: 'pdf', src: './assets/design/png2.pdf',thumbnail: './assets/design/FINAL234.webp' },
             { title: 'تصميم إعلان لمنتج', category: 'الإعلانات + تصاميم', description: 'إعادة تصميم إعلان لمنتج', type: 'image', src: './assets/design/spintun.webp',thumbnail: './assets/design/spintun.webp' },
             { title: 'تصميم لوصول الفريق إلى عدد من المتابعين', category: 'الإعلانات + تصاميم', description: 'تصميم  احتفالي على الفيسبوك', type: 'image', src: './assets/design/2k.webp',thumbnail: './assets/design/2k.webp' },
             { title: 'تصميم إعلان عصير صحي', category: 'الإعلانات + تصاميم', description: 'تصميم يحمل فكرة خلو المنتج من السكريات المضافة ', type: 'image', src: './assets/design/apple.webp',thumbnail: './assets/design/apple.webp' },
             { title: 'تصميم لكلية الهندسة المدنية', category: 'الإعلانات + تصاميم', description: 'تصميم لكلية الهندسة المدنية في الفريق الجامعي التطوعي', type: 'image', src: './assets/design/city.webp',thumbnail: './assets/design/city.webp' },
             { title: ' تصميم الفوز بـ WRO 2026 ', category: 'الإعلانات + تصاميم', description: ' تصميم بوستر الفوز WRO 2026 ', type: 'image', src: './assets/design/cele.webp',thumbnail: './assets/design/cele.webp' },
            { title: ' تصميم إعلان بروتين', category: 'الإعلانات + تصاميم', description: ' تصميم إعلان لمنتج بروتين بدون عنصر بشري ', type: 'image', src: './assets/design/muscle.webp',thumbnail: './assets/design/muscle.webp' },
            { title: '  تصميم متطوع الشهر', category: 'الإعلانات + تصاميم', description: ' تصميم متطوع الشهر لفريق الهمك للذكاء الاصطناعي و الروبوتيك ', type: 'image', src: './assets/design/m0.webp',thumbnail: './assets/design/m0.webp' },
            { title: 'تصميم إعلان ورشة تفاعلية ', category: 'الإعلانات + تصاميم', description: ' تصميم إعلان ورشة لفريق الهمك للذكاء الاصطناعي و الروبوتيك اقدمها أنا مدير الميديا والتسويق', type: 'image', src: './assets/design/adwork.webp',thumbnail: './assets/design/adwork.webp' },
            { title: 'عرض تقديمي احترافي', category: 'العروض التقديمية', description: 'تصميم عرض تقديمي حديث لشركة للمعهد العالي لإدارة الاعمال HIBA', type: 'pdf', src: './assets/design/01.pdf',thumbnail: './assets/design/cover01.jpg' },
            { title: 'حملة سوشيال ميديا', category: 'حملات وسائل التواصل الاجتماعي', description: 'تصميم منشورات لحملة تسويقية شاملة', type: 'image', src: './assets/design/camp.webp', thumbnail: './assets/design/camp.webp' },
            { title: 'كاروسيل للعملاء ', category: 'الكاروسيل', description: 'تصميم كاروسيل لخالد بزماوي', type: 'pdf', src: './assets/design/01c.pdf', thumbnail: './assets/design/01c.png' },
          { title: 'كاروسيل للعملاء ', category: 'الكاروسيل', description: 'تصميم كاروسيل لخالد بزماوي', type: 'pdf', src: './assets/design/02c.pdf', thumbnail: './assets/design/02c.png' },
           { title: 'كاروسيل لتصاميمي ', category: 'الكاروسيل', description: 'تصميم كاروسيل لتصصاميمي ', type: 'pdf', src: './assets/design/03c.pdf', thumbnail: './assets/design/03c.png' },
           { title: 'كاروسيل لتصاميمي ', category: 'الكاروسيل', description: 'تصميم كاروسيل لتصصاميمي ', type: 'pdf', src: './assets/design/04c.pdf', thumbnail: './assets/design/04c.png' },
           { title: 'كاروسيل لتصاميمي ', category: 'الكاروسيل', description: 'تصميم كاروسيل لتصصاميمي ', type: 'pdf', src: './assets/design/05c.pdf', thumbnail: './assets/design/05c.png' },
           { title: 'كاروسيل لتصاميمي ', category: 'الكاروسيل', description: 'تصميم كاروسيل لتصصاميمي ', type: 'pdf', src: './assets/design/06c.pdf', thumbnail: './assets/design/06c.png' },
           { title: 'كاروسيل Ahmedkthprjects ', category: 'الكاروسيل', description: 'تصميم كاروسيل لتصصاميمي ', type: 'pdf', src: './assets/design/07c.pdf', thumbnail: './assets/design/07c.png' },
           { title: 'كاروسيل Ahmedkthprojects ', category: 'الكاروسيل', description: 'تصميم كاروسيل لتصصاميمي ', type: 'pdf', src: './assets/design/08c.pdf', thumbnail: './assets/design/08c.png' },
          { title: 'إعلان منتج سوري', category: 'الإعلانات + تصاميم', description: 'تصميم إعلان لمنتج سوري محلي', type: 'image', src: './assets/design/al.png', thumbnail: './assets/design/al.png' },
            { title: 'إعلان منتج سوري', category: 'الإعلانات + تصاميم', description: 'تصميم إعلان لمنتج سوري محلي', type: 'image', src: './assets/design/be.webp', thumbnail: './assets/design/be.webp' },
            { title: 'إعلان منتج سوري', category: 'الإعلانات + تصاميم', description: 'تصميم إعلان لمنتج سوري محلي', type: 'image', src: './assets/design/mi.jpg', thumbnail: './assets/design/mi.jpg' },
            { title: ' تهنئة لعيد الفطر', category: 'الإعلانات + تصاميم', description: 'تصميم تهنئة عيد الفطر', type: 'image', src: './assets/design/eid-ahmed.webp', thumbnail: './assets/design/eid-ahmed.webp' },
            { title: ' ahmedkthprojects تهنئة لعيد الفطر', category: 'الإعلانات + تصاميم', description: 'تصميم تهنئة عيد الفطر', type: 'image', src: './assets/design/eid.webp', thumbnail: './assets/design/eid.webp' },
            { title: ' إعلان لقلم ازرق جاف', category: 'الإعلانات + تصاميم', description: 'تصميم تخيلي لشركة bic', type: 'image', src: './assets/design/bic.webp', thumbnail: './assets/design/bic.webp' },
            { title: ' إعلان لـ citycafe', category: 'الإعلانات + تصاميم', description: 'تصميم تخيلي لشركة citycafe', type: 'image', src: './assets/design/citycafesnow.webp', thumbnail: './assets/design/citycafesnow.webp' },
            { title: ' إعلان لـ شاورما', category: 'الإعلانات + تصاميم', description: 'تصميم تخيلي ', type: 'image', src: './assets/design/sha.webp', thumbnail: './assets/design/sha.webp' },
            { title: ' إعلان لـ سيارة', category: 'الإعلانات + تصاميم', description: 'تصميم تخيلي ', type: 'image', src: './assets/design/gt.webp', thumbnail: './assets/design/gt.webp' },
            { title: '  تصميم تهنئة رأس السنة ', category: 'الإعلانات + تصاميم', description: 'تصميم رسمي لفريق hmk ', type: 'image', src: './assets/design/hap.webp', thumbnail: './assets/design/hap.webp' },
            { title: ' تصميم سوشيال ميديا ', category: 'الإعلانات + تصاميم', description: 'تصميم رسمي لفريق الإعلامي الجامعي التطوعي ', type: 'image', src: './assets/design/fp.webp', thumbnail: './assets/design/fp.webp' },
            { title: ' تصميم سوشيال ميديا لزجاجة عطر', category: 'الإعلانات + تصاميم', description: 'تصميم تخيلي ', type: 'image', src: './assets/design/de.png', thumbnail: './assets/design/de.png' },
            { title: ' تصميم سوشيال ميديا لذكرى التحرير ', category: 'الإعلانات + تصاميم', description: 'تصميم رسمي ahmedkthprojects ', type: 'image', src: './assets/design/th.png', thumbnail: './assets/design/th.png' },
            { title: ' تصميم سوشيال ميديا لوجبة طعام ', category: 'الإعلانات + تصاميم', description: 'تصميم تخيلي ', type: 'image', src: './assets/design/bu.webp', thumbnail: './assets/design/bu.webp' },
            { title: ' تصميم سوشيال ميديا كريم  ', category: 'الإعلانات + تصاميم', description: 'تصميم تخيلي ', type: 'image', src: './assets/design/cr.jpg', thumbnail: './assets/design/cr.jpg' },
             { title: ' تصميم سوشيال ميديا 2 in 1 cafe ', category: 'الإعلانات + تصاميم', description: ' تصميم تخيلي لشركة city cafe', type: 'image', src: './assets/design/ca.png', thumbnail: './assets/design/ca.png' },
              { title: ' تصميم سوشيال ميديا لساعة ذكية ', category: 'الإعلانات + تصاميم', description: ' تصميم تخيلي', type: 'image', src: './assets/design/p.png', thumbnail: './assets/design/p.png' },
              { title: ' تصميم سوشيال ميديا لدعوة المستثمرين ', category: 'الإعلانات + تصاميم', description: ' تصميم رسمي لكلية الهمك', type: 'image', src: './assets/design/in.png', thumbnail: './assets/design/in.png' },
              { title: ' تصميم سوشيال ميديا لسماعات  ', category: 'الإعلانات + تصاميم', description: ' تصميم تخيلي', type: 'image', src: './assets/design/s.png', thumbnail: './assets/design/s.png' },
              { title: ' تصميم سوشيال  لتهنئة عيد الفطر  ', category: 'الإعلانات + تصاميم', description: ' تصميم رسمي ahmedkthprojects', type: 'image', src: './assets/design/she.png', thumbnail: './assets/design/she.png' },
               { title: ' تصميم سوشيال  لدراجة هوائية ', category: 'الإعلانات + تصاميم', description: ' تصميم تخيلي ', type: 'image', src: './assets/design/bmx.jpg', thumbnail: './assets/design/bmx.jpg' },
               { title: ' تصميم سوشيال ميديا لمشروب طاقة ', category: 'الإعلانات + تصاميم', description: ' تصميم تخيلي ', type: 'image', src: './assets/design/en.jpg', thumbnail: './assets/design/en.jpg' },
               { title: ' تصميم سوشيال ميديا لذكرى ', category: 'الإعلانات + تصاميم', description: ' تصميم رسمي لـ WAREED ', type: 'image', src: './assets/design/w.jpg', thumbnail: './assets/design/w.jpg' },
               { title: ' تصميم سوشيال ميديا للسياحة في نركيا ', category: 'الإعلانات + تصاميم', description: ' تصميم رسمي لـ Chicago tourism ', type: 'image', src: './assets/design/car.jpg', thumbnail: './assets/design/car.jpg' },
               { title: ' تصميم سوشيال ميديا لوجبة طعام ', category: 'الإعلانات + تصاميم', description: ' تصميم تخيلي ', type: 'image', src: './assets/design/bu1.jpg', thumbnail: './assets/design/bu1.jpg' },
                { title: ' تصميم سوشيال ميديا   ', category: 'الإعلانات + تصاميم', description: ' تصميم رسمي Elite ', type: 'image', src: './assets/design/el.jpg', thumbnail: './assets/design/el.jpg' },
                { title: ' تصميم سوشيال ميديا   ', category: 'الإعلانات + تصاميم', description: ' تصميم تخيلي ', type: 'image', src: './assets/design/09.jpg', thumbnail: './assets/design/09.jpg' },
            { title: 'غلاف Reels ', category: 'غلافات Reels', description: 'تصميم غلاف لفيديو ', type: 'image', src: './assets/design/01r.png', thumbnail: './assets/design/01r.png' },
            { title: 'غلاف Reels ', category: 'غلافات Reels', description: 'تصميم غلاف لفيديو ', type: 'image', src: './assets/design/02r.png', thumbnail: './assets/design/02r.png' },
            { title: 'غلاف Reels ', category: 'غلافات Reels', description: 'تصميم غلاف لفيديو ', type: 'image', src: './assets/design/03r.jpg', thumbnail: './assets/design/03r.jpg' },
            { title: 'غلاف Reels ', category: 'غلافات Reels', description: 'تصميم غلاف لفيديو ', type: 'image', src: './assets/design/04r.png', thumbnail: './assets/design/04r.png' },
            { title: 'عرض تقديمي لمشروع جامعي', category: 'العروض التقديمية', description: 'تصميم عرض تقديمي لعرض مشروع جامعي', type: 'pdf', src: './assets/design/02.pdf', thumbnail: './assets/design/cover02.png' }
        ]
    },
    editing: {
        title: 'أعمال المونتاج',
        subtitle: 'مجموعة مختارة من أفضل أعمال المونتاج والفيديو',
        categories: ['الكل', 'Reels', 'فيديوهات AI', 'المونتاج'],
        items: [
            { title: '  سلسلة لصانعة محتوى', category: 'Reels', description: 'سلسلة عن ui/ux ', type: 'video', src: 'https://drive.google.com/file/d/11HQRpqmMNtu1cdCcAAKSSz2ZkrgNIPd3/view?usp=sharing', thumbnail: './assets/editing/maram.png' },
            { title: 'إعلان لهوى الشام', category: 'Reels', description: 'إعلان لمنتج من هوى الشام على شكل reel', type: 'video', src: 'https://drive.google.com/file/d/1Ely-_DVMqa4RBevJ_CVH-r8DQxay-t8k/preview', thumbnail: './assets/editing/hawa.png' },
            { title: 'Reel تشويقي لحدث في النادي', category: 'Reels', description: 'مونتاج ريل تشويقي لمشاركة النادي في معرض دمشق الدولي', type: 'video', src: 'https://drive.google.com/file/d/1g-qRWN-MR2ynj_nmlwX1mgkjABxgYBig/preview', thumbnail: './assets/editing/99.png' },
            { title: 'Reel ترويجي', category: 'Reels', description: 'مونتاج Reel ترويجي لحملة إعلانية لوائل زرزر', type: 'video', src: 'https://drive.google.com/file/d/1G3AIaBFvrEi4mRg5Byy5toDEfHiJ3PTs/preview', thumbnail: './assets/editing/18.png' },
            { title: 'Reel ترويجي', category: 'Reels', description: 'مونتاج ريل للمحامي عمر أحمد فيتوري', type: 'video', src: 'https://drive.google.com/file/d/18GT9jbSx9H6i1h5duL0OHOGgPEY2UeeL/preview', thumbnail: './assets/editing/14.png' },
            { title: 'Reel ترويجي', category: 'Reels', description:'مونتاج ريل إبراهيم طانه ', type: 'video', src: 'https://drive.google.com/file/d/1U5qn-1TdV8mzXEdnZXFkpYZa0n1V1sp3/preview', thumbnail: './assets/editing/13.png' },
            { title: 'Reel ترويجي', category: 'Reels', description:'مونتاج ريل  helen malla khalil ', type: 'video', src: 'https://drive.google.com/file/d/1eYsp9TjsHJNfqoAW1woNVWRwUCzH3bDJ/preview', thumbnail: './assets/editing/10.png' },
             { title: 'Reel ترويجي', category: 'Reels', description:'مونتاج ريل  Khaled bzmawe ', type: 'video', src: 'https://drive.google.com/file/d/1PAYX291yoD0fjxrFa9cpdx_4zzFzDJCC/preview', thumbnail: './assets/editing/9.png' },
             { title: 'Reel ترويجي', category: 'Reels', description:'مونتاج ريل  Khaled bzmawe ', type: 'video', src: 'https://drive.google.com/file/d/1wxxZMOU7Mz7bvKe5nMu_siyZX1_U9KbE/preview', thumbnail: './assets/editing/8.png' },
             { title: 'Reel ترويجي', category: 'Reels', description:'مونتاج ريل  Khaled bzmawe ', type: 'video', src: 'https://drive.google.com/file/d/1XxLXqqPkN2TtU__RLw-9X-v2IIbigjPJ/preview', thumbnail: './assets/editing/7.png' },
              { title: 'Reel ترويجي', category: 'Reels', description:'مونتاج ريل  Khaled bzmawe ', type: 'video', src: 'https://drive.google.com/file/d/1rX92y4YAYedkPa0DbL3Cty4Oa_yNqx1j/preview', thumbnail: './assets/editing/6.png' },
            { title: 'فيديو لذكرى التحرير AI', category: 'فيديوهات AI', description: 'فيديو  AI', type: 'video', src: 'https://drive.google.com/file/d/1-K77yl_zQi4cVlidbFT7IfXK2-CcMVY1/preview', thumbnail: './assets/editing/17.png' },
            { title: 'فيديو لشركة الدرة AI', category: 'فيديوهات AI', description: 'فيديو لشركة الدرة منتج مربى الفريز AI', type: 'video', src: 'https://drive.google.com/file/d/1lSi4IH4jjvLf2RSw7MH6WM2RRcUNA56S/preview', thumbnail: './assets/editing/16.png' },
             { title: 'فيديو لشركة الدرة AI', category: 'فيديوهات AI', description: 'فيديو لشركة الدرة منتج الذرة الصفراء  AI', type: 'video', src: 'https://drive.google.com/file/d/1-MnjMpgqInqHHrH38qdbC5G1KRmZ6XAQ/preview', thumbnail: './assets/editing/15.png' },
            { title: 'مونتاج  فيديو', category: 'المونتاج', description: 'مونتاج رسمي لكوانتي  ', type: 'video', src: 'https://drive.google.com/file/d/1L_IZC13AU5wL2zATRyXpOMVx0sfMgJ8X/preview', thumbnail: './assets/editing/q.png' }
        ]
    }
};

const grid = document.getElementById('workGrid');
const note = document.getElementById('engineeringNote');
const filterButtons = [...document.querySelectorAll('.filter-button')];
const languageToggle = document.getElementById('languageToggle');
let currentLanguage = 'ar';

function renderWork(filter = 'all') {
  grid.innerHTML = '';
  if (!grid) return;
  const items = filter === 'editing' ? galleryData.editing.items : filter === 'design' ? galleryData.design.items : [...galleryData.design.items, ...galleryData.editing.items];
  const fragment = document.createDocumentFragment();
  items.forEach((item) => {
    const card = document.createElement('a');
    card.className = 'work-card';
    card.href = item.src;
    card.target = '_blank';
    card.rel = 'noopener noreferrer';
    const thumb = document.createElement('div');
    thumb.className = 'work-thumb';
    const img = document.createElement('img');
    img.src = item.thumbnail || item.src;
    img.alt = item.title;
    img.loading = 'lazy';
    img.decoding = 'async';
    thumb.appendChild(img);
    const meta = document.createElement('div');
    meta.className = 'work-meta';
    const type = document.createElement('span');
    type.textContent = item.type === 'video' ? 'VIDEO / EDITING' : item.type.toUpperCase();
    const title = document.createElement('h3');
    title.textContent = item.title.trim();
    const description = document.createElement('p');
    description.textContent = item.description.trim();
    meta.append(type, title, description);
    card.append(thumb, meta);
    fragment.appendChild(card);
  });
  grid.appendChild(fragment);
}

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.body.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-ar][data-en]').forEach((element) => {
    const value = element.dataset[language];
    if (value !== undefined) element.innerHTML = value;
  });
  languageToggle.textContent = language === 'ar' ? 'EN' : 'AR';
  languageToggle.setAttribute('aria-label', language === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((item) => item.classList.toggle('active', item === button));
    renderWork(button.dataset.filter);
  });
});
languageToggle.addEventListener('click', () => setLanguage(currentLanguage === 'ar' ? 'en' : 'ar'));
renderWork();


// Cursor-driven portrait reveal: designer on the left, engineer on the right.
const interactiveHero = document.querySelector('.hero-interactive');
const heroVisual = document.getElementById('heroVisual');
if (interactiveHero && heroVisual) {
  const setHeroPosition = (clientX) => {
    const bounds = heroVisual.getBoundingClientRect();
    const localX = Math.max(0, Math.min(bounds.width, clientX - bounds.left));
    const reveal = (localX / bounds.width) * 100;
    heroVisual.style.setProperty('--portrait-split', reveal + '%');
    interactiveHero.classList.toggle('is-designer', reveal > 58);
    interactiveHero.classList.toggle('is-engineer', reveal < 42);
    if (reveal >= 42 && reveal <= 58) {
      interactiveHero.classList.remove('is-designer', 'is-engineer');
    }
  };
  interactiveHero.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'mouse' || event.pointerType === 'pen') setHeroPosition(event.clientX);
  });
  heroVisual.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'touch') setHeroPosition(event.clientX);
  });
  interactiveHero.addEventListener('pointerleave', () => {
    heroVisual.style.setProperty('--portrait-split', '50%');
    interactiveHero.classList.remove('is-designer', 'is-engineer');
  });
}


// Engineering portfolio: verified repository names and conservative project summaries.
const engineeringProjects = [
 {name:'SABK',type:'WEB PLATFORM',icon:'⌘',description:'منصة وأدوات رقمية؛ تتضمن مستودعاً منظماً لتطبيق SABK.',repo:'https://github.com/AhmedKth909/SABK',live:'https://sabk-edh.pages.dev/',liveLabel:'Live platform'},
 {name:'DawaLink',type:'WEB APPLICATION',icon:'✚',description:'تطبيق ويب منشور على Cloudflare Pages، مع مستودع المشروع على GitHub.',repo:'https://github.com/AhmedKth909/dawa-link',live:'https://dawa-linkk.pages.dev/',liveLabel:'Live demo'},
 {name:'Decision Engine',type:'AI / OPTIMIZATION',icon:'⌬',description:'محرك دعم قرار يحوّل السيناريو العربي إلى بيانات منظمة، ثم يحسب خطة توزيع مثلى باستخدام MILP.',repo:'https://github.com/AhmedKth909/decision-engine'},
 {name:'Basir — ReadEye',type:'AI / ACCESSIBILITY',icon:'◉',description:'قارئ عربي ذكي يعمل محلياً: OCR، تصحيح نص باستخدام Qwen، ثم تحويل النص إلى كلام.',repo:'https://github.com/AhmedKth909/Basir-ReadEye'},
 {name:'Wi-Fi Radar ESP32',type:'IOT / ESP32',icon:'⌁',description:'تجربة لاستخدام Wi-Fi CSI على ESP32 لرصد تغيّرات الحركة وعرض الإشارات عبر Serial Plotter.',repo:'https://github.com/AhmedKth909/wifi-radar-esp32'},
 {name:'ElectroKit',type:'ELECTRONICS',icon:'ϟ',description:'مستودع مشروع إلكتروني؛ تفاصيل العرض والتوثيق يمكن إضافتها عند تجهيز وصف المشروع.',repo:'https://github.com/AhmedKth909/electrokit'},
 {name:'HMK Campus 3D',type:'3D / WEB',icon:'◇',description:'مشروع يحمل تجربة أو تصوراً ثلاثي الأبعاد لحرم كلية الهمك.',repo:'https://github.com/AhmedKth909/HMK-Campus-3D'},
 {name:'Smart Fire Detection',type:'EMBEDDED / IOT',icon:'♨',description:'مشروع للكشف الذكي عن الحرائق؛ تفاصيل المكونات والآلية تحتاج توثيقاً من ملفات المشروع.',repo:'https://github.com/AhmedKth909/smart-fire-detection-system'}
];
const archiveRepositories = [
 ['Chess-Game','https://github.com/AhmedKth909/Chess-Game'],
 ['mywebsite','https://github.com/AhmedKth909/mywebsite'],
 ['CE-ESY-assignments','https://github.com/AhmedKth909/CE-ESY-assignments'],
 ['alkhawarezmi_Social_media_links','https://github.com/AhmedKth909/alkhawarezmi_Social_media_links'],
 ['Git_Course45','https://github.com/AhmedKth909/Git_Course45'],
 ['GIT_COURS45','https://github.com/AhmedKth909/GIT_COURS45'],
 ['course','https://github.com/AhmedKth909/course']
];
const engineeringGrid = document.getElementById('engineeringGrid');
if (engineeringGrid) {
 engineeringGrid.innerHTML = engineeringProjects.map(project => {
   const live = project.live ? '<a href="'+project.live+'" target="_blank" rel="noopener noreferrer">'+project.liveLabel+' ↗</a>' : '';
   return '<article class="engineering-card"><div class="repo-icon" aria-hidden="true">'+project.icon+'</div><span class="repo-type">'+project.type+'</span><h4>'+project.name+'</h4><p>'+project.description+'</p><div class="repo-actions">'+live+'<a href="'+project.repo+'" target="_blank" rel="noopener noreferrer">GitHub ↗</a></div></article>';
 }).join('');
}
const repositoryLinks = document.getElementById('repositoryLinks');
if (repositoryLinks) {
 repositoryLinks.innerHTML = archiveRepositories.map(([name,url]) => '<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+name+' ↗</a>').join('');
}
