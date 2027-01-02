const galleryData = {
    design: {
        title: 'أعمال التصميم',
        subtitle: 'مجموعة مختارة من أفضل أعمال التصميم الجرافيكي',
        categories: ['الكل', 'العروض التقديمية', 'حملات وسائل التواصل الاجتماعي', 'الكاروسيل', 'الإعلانات + تصاميم', 'غلافات Reels'],
        items: [
{ title: ' إعادة تصميم لبوستر إعلاني لشركة ميناس', titleEn: 'Minas Company Poster Redesign', category: 'الإعلانات + تصاميم', description: 'Redesign لشركة ميناس ', descriptionEn: 'Poster redesign for Minas.', type: 'pdf', src: './assets/design/REDESIGN21.pdf',thumbnail: './assets/design/REDESIGN21.webp' },
{ title: ' تصميم بوستر إعلاني لهوى الشام', titleEn: 'Hawa Al-Sham Advertising Poster', category: 'الإعلانات + تصاميم', description: 'تصميم بوستر إعلاني لهوى الشام منتج  ', descriptionEn: 'Advertising poster for a Hawa Al-Sham product.', type: 'image', src: './assets/design/Designhawa.png',thumbnail: './assets/design/Designhawa.webp' },
{ title: ' تصميم بوستر ولوغو نادي انكليزي في كلية الهمك', titleEn: 'English Club Poster and Logo', category: 'الإعلانات + تصاميم', description: 'تصميم بوستر ولوغو نادي انكليزي في كلية الهمك ', descriptionEn: 'Poster and logo design for the English Club at the Faculty of Mechanical and Electrical Engineering.', type: 'pdf', src: './assets/design/EC.pdf',thumbnail: './assets/design/enclub2.png' },
{ title: ' إعادة تصميم لبوستر إعلاني لشركة يلاغو', titleEn: 'Yalago Advertising Poster Redesign', category: 'الإعلانات + تصاميم', description: 'Redesign شركة يلاغو ', descriptionEn: 'Poster redesign for Yalago.', type: 'pdf', src: './assets/design/YFINAL.pdf',thumbnail: './assets/design/YFINAL234.webp' },
{ title: ' إعادة تصميم لبوستر إعلاني لشركة الأزرق', titleEn: 'Al Azraq Advertising Poster Redesign', category: 'الإعلانات + تصاميم', description: 'Redesign لشركة الأزرق ', descriptionEn: 'Poster redesign for Al Azraq.', type: 'pdf', src: './assets/design/png2.pdf',thumbnail: './assets/design/FINAL234.webp' },
{ title: 'تصميم إعلان لمنتج', titleEn: 'Product Advertisement Design', category: 'الإعلانات + تصاميم', description: 'إعادة تصميم إعلان لمنتج', descriptionEn: 'Redesigned product advertisement.', type: 'image', src: './assets/design/spintun.webp',thumbnail: './assets/design/spintun.webp' },
{ title: 'تصميم لوصول الفريق إلى عدد من المتابعين', titleEn: 'Milestone Celebration Design', category: 'الإعلانات + تصاميم', description: 'تصميم  احتفالي على الفيسبوك', descriptionEn: 'Facebook milestone celebration design.', type: 'image', src: './assets/design/2k.webp',thumbnail: './assets/design/2k.webp' },
{ title: 'تصميم إعلان عصير صحي', titleEn: 'Healthy Juice Advertisement', category: 'الإعلانات + تصاميم', description: 'تصميم يحمل فكرة خلو المنتج من السكريات المضافة ', descriptionEn: 'Design communicating that the product contains no added sugar.', type: 'image', src: './assets/design/apple.webp',thumbnail: './assets/design/apple.webp' },
{ title: 'تصميم لكلية الهندسة المدنية', titleEn: 'Civil Engineering Faculty Design', category: 'الإعلانات + تصاميم', description: 'تصميم لكلية الهندسة المدنية في الفريق الجامعي التطوعي', descriptionEn: 'Design for the Civil Engineering Faculty in the university volunteer team.', type: 'image', src: './assets/design/city.webp',thumbnail: './assets/design/city.webp' },
{ title: ' تصميم الفوز بـ WRO 2026 ', titleEn: 'WRO 2026 Win Announcement', category: 'الإعلانات + تصاميم', description: ' تصميم بوستر الفوز WRO 2026 ', descriptionEn: 'WRO 2026 winning announcement poster.', type: 'image', src: './assets/design/cele.webp',thumbnail: './assets/design/cele.webp' },
{ title: ' تصميم إعلان بروتين', titleEn: 'Protein Product Advertisement', category: 'الإعلانات + تصاميم', description: ' تصميم إعلان لمنتج بروتين بدون عنصر بشري ', descriptionEn: 'Protein product advertisement without a human figure.', type: 'image', src: './assets/design/muscle.webp',thumbnail: './assets/design/muscle.webp' },
{ title: '  تصميم متطوع الشهر', titleEn: 'Volunteer of the Month Design', category: 'الإعلانات + تصاميم', description: ' تصميم متطوع الشهر لفريق الهمك للذكاء الاصطناعي و الروبوتيك ', descriptionEn: 'Volunteer of the Month design for the HMK AI and Robotics Club.', type: 'image', src: './assets/design/m0.webp',thumbnail: './assets/design/m0.webp' },
{ title: 'تصميم إعلان ورشة تفاعلية ', titleEn: 'Interactive Workshop Announcement', category: 'الإعلانات + تصاميم', description: ' تصميم إعلان ورشة لفريق الهمك للذكاء الاصطناعي و الروبوتيك اقدمها أنا مدير الميديا والتسويق', descriptionEn: 'Workshop announcement for the HMK AI and Robotics Club, presented by me as Media and Marketing Supervisor.', type: 'image', src: './assets/design/adwork.webp',thumbnail: './assets/design/adwork.webp' },
{ title: 'عرض تقديمي احترافي', titleEn: 'Professional Presentation', category: 'العروض التقديمية', description: 'تصميم عرض تقديمي حديث لشركة للمعهد العالي لإدارة الاعمال HIBA', descriptionEn: 'Modern presentation design for the Higher Institute of Business Administration (HIBA).', type: 'pdf', src: './assets/design/01.pdf',thumbnail: './assets/design/cover01.jpg' },
{ title: 'حملة سوشيال ميديا', titleEn: 'Social Media Campaign', category: 'حملات وسائل التواصل الاجتماعي', description: 'تصميم منشورات لحملة تسويقية شاملة', descriptionEn: 'Social media posts for an integrated marketing campaign.', type: 'image', src: './assets/design/camp.webp', thumbnail: './assets/design/camp.webp' },
{ title: 'كاروسيل للعملاء ', titleEn: 'Client Carousel', category: 'الكاروسيل', description: 'تصميم كاروسيل لخالد بزماوي', descriptionEn: 'Carousel design for Khaled Bzmawi.', type: 'pdf', src: './assets/design/01c.pdf', thumbnail: './assets/design/01c.png' },
{ title: 'كاروسيل للعملاء ', titleEn: 'Client Carousel', category: 'الكاروسيل', description: 'تصميم كاروسيل لخالد بزماوي', descriptionEn: 'Carousel design for Khaled Bzmawi.', type: 'pdf', src: './assets/design/02c.pdf', thumbnail: './assets/design/02c.png' },
{ title: 'كاروسيل لتصاميمي ', titleEn: 'Design Portfolio Carousel', category: 'الكاروسيل', description: 'تصميم كاروسيل لتصصاميمي ', descriptionEn: 'Carousel showcasing my designs.', type: 'pdf', src: './assets/design/03c.pdf', thumbnail: './assets/design/03c.png' },
{ title: 'كاروسيل لتصاميمي ', titleEn: 'Design Portfolio Carousel', category: 'الكاروسيل', description: 'تصميم كاروسيل لتصصاميمي ', descriptionEn: 'Carousel showcasing my designs.', type: 'pdf', src: './assets/design/04c.pdf', thumbnail: './assets/design/04c.png' },
{ title: 'كاروسيل لتصاميمي ', titleEn: 'Design Portfolio Carousel', category: 'الكاروسيل', description: 'تصميم كاروسيل لتصصاميمي ', descriptionEn: 'Carousel showcasing my designs.', type: 'pdf', src: './assets/design/05c.pdf', thumbnail: './assets/design/05c.png' },
{ title: 'كاروسيل لتصاميمي ', titleEn: 'Design Portfolio Carousel', category: 'الكاروسيل', description: 'تصميم كاروسيل لتصصاميمي ', descriptionEn: 'Carousel showcasing my designs.', type: 'pdf', src: './assets/design/06c.pdf', thumbnail: './assets/design/06c.png' },
{ title: 'كاروسيل Ahmedkthprjects ', titleEn: 'Ahmedkthprojects Carousel', category: 'الكاروسيل', description: 'تصميم كاروسيل لتصصاميمي ', descriptionEn: 'Carousel showcasing my designs.', type: 'pdf', src: './assets/design/07c.pdf', thumbnail: './assets/design/07c.png' },
{ title: 'كاروسيل Ahmedkthprojects ', titleEn: 'Ahmedkthprojects Carousel', category: 'الكاروسيل', description: 'تصميم كاروسيل لتصصاميمي ', descriptionEn: 'Carousel showcasing my designs.', type: 'pdf', src: './assets/design/08c.pdf', thumbnail: './assets/design/08c.png' },
{ title: 'إعلان منتج سوري', titleEn: 'Syrian Product Advertisement', category: 'الإعلانات + تصاميم', description: 'تصميم إعلان لمنتج سوري محلي', descriptionEn: 'Advertisement for a local Syrian product.', type: 'image', src: './assets/design/al.png', thumbnail: './assets/design/al.png' },
{ title: 'إعلان منتج سوري', titleEn: 'Syrian Product Advertisement', category: 'الإعلانات + تصاميم', description: 'تصميم إعلان لمنتج سوري محلي', descriptionEn: 'Advertisement for a local Syrian product.', type: 'image', src: './assets/design/be.webp', thumbnail: './assets/design/be.webp' },
{ title: 'إعلان منتج سوري', titleEn: 'Syrian Product Advertisement', category: 'الإعلانات + تصاميم', description: 'تصميم إعلان لمنتج سوري محلي', descriptionEn: 'Advertisement for a local Syrian product.', type: 'image', src: './assets/design/mi.jpg', thumbnail: './assets/design/mi.jpg' },
{ title: ' تهنئة لعيد الفطر', titleEn: 'Eid al-Fitr Greeting', category: 'الإعلانات + تصاميم', description: 'تصميم تهنئة عيد الفطر', descriptionEn: 'Eid al-Fitr greeting design.', type: 'image', src: './assets/design/eid-ahmed.webp', thumbnail: './assets/design/eid-ahmed.webp' },
{ title: ' ahmedkthprojects تهنئة لعيد الفطر', titleEn: 'Ahmedkthprojects Eid Greeting', category: 'الإعلانات + تصاميم', description: 'تصميم تهنئة عيد الفطر', descriptionEn: 'Eid al-Fitr greeting design.', type: 'image', src: './assets/design/eid.webp', thumbnail: './assets/design/eid.webp' },
{ title: ' إعلان لقلم ازرق جاف', titleEn: 'Blue Ballpoint Pen Advertisement', category: 'الإعلانات + تصاميم', description: 'تصميم تخيلي لشركة bic', descriptionEn: 'Concept design for BIC.', type: 'image', src: './assets/design/bic.webp', thumbnail: './assets/design/bic.webp' },
{ title: ' إعلان لـ citycafe', titleEn: 'City Cafe Advertisement', category: 'الإعلانات + تصاميم', description: 'تصميم تخيلي لشركة citycafe', descriptionEn: 'Concept design for City Cafe.', type: 'image', src: './assets/design/citycafesnow.webp', thumbnail: './assets/design/citycafesnow.webp' },
{ title: ' إعلان لـ شاورما', titleEn: 'Shawarma Advertisement', category: 'الإعلانات + تصاميم', description: 'تصميم تخيلي ', descriptionEn: 'Concept design.', type: 'image', src: './assets/design/sha.webp', thumbnail: './assets/design/sha.webp' },
{ title: ' إعلان لـ سيارة', titleEn: 'Car Advertisement', category: 'الإعلانات + تصاميم', description: 'تصميم تخيلي ', descriptionEn: 'Concept design.', type: 'image', src: './assets/design/gt.webp', thumbnail: './assets/design/gt.webp' },
{ title: '  تصميم تهنئة رأس السنة ', titleEn: 'New Year Greeting Design', category: 'الإعلانات + تصاميم', description: 'تصميم رسمي لفريق hmk ', descriptionEn: 'Official design for the HMK team.', type: 'image', src: './assets/design/hap.webp', thumbnail: './assets/design/hap.webp' },
{ title: ' تصميم سوشيال ميديا ', titleEn: 'Social Media Design', category: 'الإعلانات + تصاميم', description: 'تصميم رسمي لفريق الإعلامي الجامعي التطوعي ', descriptionEn: 'Official design for the university volunteer media team.', type: 'image', src: './assets/design/fp.webp', thumbnail: './assets/design/fp.webp' },
{ title: ' تصميم سوشيال ميديا لزجاجة عطر', titleEn: 'Perfume Bottle Social Media Design', category: 'الإعلانات + تصاميم', description: 'تصميم تخيلي ', descriptionEn: 'Concept design.', type: 'image', src: './assets/design/de.png', thumbnail: './assets/design/de.png' },
{ title: ' تصميم سوشيال ميديا لذكرى التحرير ', titleEn: 'Liberation Anniversary Social Media Design', category: 'الإعلانات + تصاميم', description: 'تصميم رسمي ahmedkthprojects ', descriptionEn: 'Official design for ahmedkthprojects.', type: 'image', src: './assets/design/th.png', thumbnail: './assets/design/th.png' },
{ title: ' تصميم سوشيال ميديا لوجبة طعام ', titleEn: 'Food Social Media Design', category: 'الإعلانات + تصاميم', description: 'تصميم تخيلي ', descriptionEn: 'Concept design.', type: 'image', src: './assets/design/bu.webp', thumbnail: './assets/design/bu.webp' },
{ title: ' تصميم سوشيال ميديا كريم  ', titleEn: 'Cream Product Social Media Design', category: 'الإعلانات + تصاميم', description: 'تصميم تخيلي ', descriptionEn: 'Concept design.', type: 'image', src: './assets/design/cr.jpg', thumbnail: './assets/design/cr.jpg' },
{ title: ' تصميم سوشيال ميديا 2 in 1 cafe ', titleEn: '2 in 1 Cafe Social Media Design', category: 'الإعلانات + تصاميم', description: ' تصميم تخيلي لشركة city cafe', descriptionEn: 'Concept design for City Cafe.', type: 'image', src: './assets/design/ca.png', thumbnail: './assets/design/ca.png' },
{ title: ' تصميم سوشيال ميديا لساعة ذكية ', titleEn: 'Smartwatch Social Media Design', category: 'الإعلانات + تصاميم', description: ' تصميم تخيلي', descriptionEn: 'Concept design.', type: 'image', src: './assets/design/p.png', thumbnail: './assets/design/p.png' },
{ title: ' تصميم سوشيال ميديا لدعوة المستثمرين ', titleEn: 'Investor Invitation Social Media Design', category: 'الإعلانات + تصاميم', description: ' تصميم رسمي لكلية الهمك', descriptionEn: 'Official design for the Faculty of Mechanical and Electrical Engineering.', type: 'image', src: './assets/design/in.png', thumbnail: './assets/design/in.png' },
{ title: ' تصميم سوشيال ميديا لسماعات  ', titleEn: 'Headphones Social Media Design', category: 'الإعلانات + تصاميم', description: ' تصميم تخيلي', descriptionEn: 'Concept design.', type: 'image', src: './assets/design/s.png', thumbnail: './assets/design/s.png' },
{ title: ' تصميم سوشيال  لتهنئة عيد الفطر  ', titleEn: 'Eid al-Fitr Social Media Greeting', category: 'الإعلانات + تصاميم', description: ' تصميم رسمي ahmedkthprojects', descriptionEn: 'Official design for ahmedkthprojects.', type: 'image', src: './assets/design/she.png', thumbnail: './assets/design/she.png' },
{ title: ' تصميم سوشيال  لدراجة هوائية ', titleEn: 'Bicycle Social Media Design', category: 'الإعلانات + تصاميم', description: ' تصميم تخيلي ', descriptionEn: 'Concept design.', type: 'image', src: './assets/design/bmx.jpg', thumbnail: './assets/design/bmx.jpg' },
{ title: ' تصميم سوشيال ميديا لمشروب طاقة ', titleEn: 'Energy Drink Social Media Design', category: 'الإعلانات + تصاميم', description: ' تصميم تخيلي ', descriptionEn: 'Concept design.', type: 'image', src: './assets/design/en.jpg', thumbnail: './assets/design/en.jpg' },
{ title: ' تصميم سوشيال ميديا لذكرى ', titleEn: 'Anniversary Social Media Design', category: 'الإعلانات + تصاميم', description: ' تصميم رسمي لـ WAREED ', descriptionEn: 'Official design for WAREED.', type: 'image', src: './assets/design/w.jpg', thumbnail: './assets/design/w.jpg' },
{ title: ' تصميم سوشيال ميديا للسياحة في نركيا ', titleEn: 'Turkey Tourism Social Media Design', category: 'الإعلانات + تصاميم', description: ' تصميم رسمي لـ Chicago tourism ', descriptionEn: 'Official design for Chicago Tourism.', type: 'image', src: './assets/design/car.jpg', thumbnail: './assets/design/car.jpg' },
{ title: ' تصميم سوشيال ميديا لوجبة طعام ', titleEn: 'Food Social Media Design', category: 'الإعلانات + تصاميم', description: ' تصميم تخيلي ', descriptionEn: 'Concept design.', type: 'image', src: './assets/design/bu1.jpg', thumbnail: './assets/design/bu1.jpg' },
{ title: ' تصميم سوشيال ميديا   ', titleEn: 'Social Media Design', category: 'الإعلانات + تصاميم', description: ' تصميم رسمي Elite ', descriptionEn: 'Official design for Elite.', type: 'image', src: './assets/design/el.jpg', thumbnail: './assets/design/el.jpg' },
{ title: ' تصميم سوشيال ميديا   ', titleEn: 'Social Media Design', category: 'الإعلانات + تصاميم', description: ' تصميم تخيلي ', descriptionEn: 'Concept design.', type: 'image', src: './assets/design/09.jpg', thumbnail: './assets/design/09.jpg' },
{ title: 'غلاف Reels ', titleEn: 'Reels Cover', category: 'غلافات Reels', description: 'تصميم غلاف لفيديو ', descriptionEn: 'Video cover design.', type: 'image', src: './assets/design/01r.png', thumbnail: './assets/design/01r.png' },
{ title: 'غلاف Reels ', titleEn: 'Reels Cover', category: 'غلافات Reels', description: 'تصميم غلاف لفيديو ', descriptionEn: 'Video cover design.', type: 'image', src: './assets/design/02r.png', thumbnail: './assets/design/02r.png' },
{ title: 'غلاف Reels ', titleEn: 'Reels Cover', category: 'غلافات Reels', description: 'تصميم غلاف لفيديو ', descriptionEn: 'Video cover design.', type: 'image', src: './assets/design/03r.jpg', thumbnail: './assets/design/03r.jpg' },
{ title: 'غلاف Reels ', titleEn: 'Reels Cover', category: 'غلافات Reels', description: 'تصميم غلاف لفيديو ', descriptionEn: 'Video cover design.', type: 'image', src: './assets/design/04r.png', thumbnail: './assets/design/04r.png' },
{ title: 'عرض تقديمي لمشروع جامعي', titleEn: 'University Project Presentation', category: 'العروض التقديمية', description: 'تصميم عرض تقديمي لعرض مشروع جامعي', descriptionEn: 'Presentation design for a university project.', type: 'pdf', src: './assets/design/02.pdf', thumbnail: './assets/design/cover02.png' }
        ]
    },
    editing: {
        title: 'أعمال المونتاج',
        subtitle: 'مجموعة مختارة من أفضل أعمال المونتاج والفيديو',
        categories: ['الكل', 'Reels', 'فيديوهات AI', 'المونتاج'],
        items: [
{ title: '  سلسلة لصانعة محتوى', titleEn: 'Content Creator Series', category: 'Reels', description: 'سلسلة عن ui/ux ', descriptionEn: 'A series about UI/UX.', type: 'video', src: 'https://drive.google.com/file/d/11HQRpqmMNtu1cdCcAAKSSz2ZkrgNIPd3/view?usp=sharing', thumbnail: './assets/editing/maram.png' },
{ title: 'إعلان لهوى الشام', titleEn: 'Hawa Al-Sham Advertisement', category: 'Reels', description: 'إعلان لمنتج من هوى الشام على شكل reel', descriptionEn: 'Reel advertisement for a Hawa Al-Sham product.', type: 'video', src: 'https://drive.google.com/file/d/1Ely-_DVMqa4RBevJ_CVH-r8DQxay-t8k/preview', thumbnail: './assets/editing/hawa.png' },
{ title: 'Reel تشويقي لحدث في النادي', titleEn: 'Teaser Reel for a Club Event', category: 'Reels', description: 'مونتاج ريل تشويقي لمشاركة النادي في معرض دمشق الدولي', descriptionEn: "Teaser reel for the club's participation in the Damascus International Fair.", type: 'video', src: 'https://drive.google.com/file/d/1g-qRWN-MR2ynj_nmlwX1mgkjABxgYBig/preview', thumbnail: './assets/editing/99.png' },
{ title: 'Reel ترويجي', titleEn: 'Promotional Reel', category: 'Reels', description: 'مونتاج Reel ترويجي لحملة إعلانية لوائل زرزر', descriptionEn: "Promotional reel for Wael Zarzar's advertising campaign.", type: 'video', src: 'https://drive.google.com/file/d/1G3AIaBFvrEi4mRg5Byy5toDEfHiJ3PTs/preview', thumbnail: './assets/editing/18.png' },
{ title: 'Reel ترويجي', titleEn: 'Promotional Reel', category: 'Reels', description: 'مونتاج ريل للمحامي عمر أحمد فيتوري', descriptionEn: 'Promotional reel for lawyer Omar Ahmad Faitouri.', type: 'video', src: 'https://drive.google.com/file/d/18GT9jbSx9H6i1h5duL0OHOGgPEY2UeeL/preview', thumbnail: './assets/editing/14.png' },
{ title: 'Reel ترويجي', titleEn: 'Promotional Reel', category: 'Reels', description: 'مونتاج ريل إبراهيم طانه ', descriptionEn: 'Promotional reel for Ibrahim Taneh.', type: 'video', src: 'https://drive.google.com/file/d/1U5qn-1TdV8mzXEdnZXFkpYZa0n1V1sp3/preview', thumbnail: './assets/editing/13.png' },
{ title: 'Reel ترويجي', titleEn: 'Promotional Reel', category: 'Reels', description: 'مونتاج ريل  helen malla khalil ', descriptionEn: 'Promotional reel for Helen Malla Khalil.', type: 'video', src: 'https://drive.google.com/file/d/1eYsp9TjsHJNfqoAW1woNVWRwUCzH3bDJ/preview', thumbnail: './assets/editing/10.png' },
{ title: 'Reel ترويجي', titleEn: 'Promotional Reel', category: 'Reels', description: 'مونتاج ريل  Khaled bzmawe ', descriptionEn: 'Promotional reel for Khaled Bzmawi.', type: 'video', src: 'https://drive.google.com/file/d/1PAYX291yoD0fjxrFa9cpdx_4zzFzDJCC/preview', thumbnail: './assets/editing/9.png' },
{ title: 'Reel ترويجي', titleEn: 'Promotional Reel', category: 'Reels', description: 'مونتاج ريل  Khaled bzmawe ', descriptionEn: 'Promotional reel for Khaled Bzmawi.', type: 'video', src: 'https://drive.google.com/file/d/1wxxZMOU7Mz7bvKe5nMu_siyZX1_U9KbE/preview', thumbnail: './assets/editing/8.png' },
{ title: 'Reel ترويجي', titleEn: 'Promotional Reel', category: 'Reels', description: 'مونتاج ريل  Khaled bzmawe ', descriptionEn: 'Promotional reel for Khaled Bzmawi.', type: 'video', src: 'https://drive.google.com/file/d/1XxLXqqPkN2TtU__RLw-9X-v2IIbigjPJ/preview', thumbnail: './assets/editing/7.png' },
{ title: 'Reel ترويجي', titleEn: 'Promotional Reel', category: 'Reels', description: 'مونتاج ريل  Khaled bzmawe ', descriptionEn: 'Promotional reel for Khaled Bzmawi.', type: 'video', src: 'https://drive.google.com/file/d/1rX92y4YAYedkPa0DbL3Cty4Oa_yNqx1j/preview', thumbnail: './assets/editing/6.png' },
{ title: 'فيديو لذكرى التحرير AI', titleEn: 'AI Liberation Anniversary Video', category: 'فيديوهات AI', description: 'فيديو  AI', descriptionEn: 'AI-generated video.', type: 'video', src: 'https://drive.google.com/file/d/1-K77yl_zQi4cVlidbFT7IfXK2-CcMVY1/preview', thumbnail: './assets/editing/17.png' },
{ title: 'فيديو لشركة الدرة AI', titleEn: 'AI Video for Al-Durra', category: 'فيديوهات AI', description: 'فيديو لشركة الدرة منتج مربى الفريز AI', descriptionEn: 'AI video for Al-Durra strawberry jam.', type: 'video', src: 'https://drive.google.com/file/d/1lSi4IH4jjvLf2RSw7MH6WM2RRcUNA56S/preview', thumbnail: './assets/editing/16.png' },
{ title: 'فيديو لشركة الدرة AI', titleEn: 'AI Video for Al-Durra', category: 'فيديوهات AI', description: 'فيديو لشركة الدرة منتج الذرة الصفراء  AI', descriptionEn: 'AI video for Al-Durra yellow corn.', type: 'video', src: 'https://drive.google.com/file/d/1-MnjMpgqInqHHrH38qdbC5G1KRmZ6XAQ/preview', thumbnail: './assets/editing/15.png' },
{ title: 'مونتاج  فيديو', titleEn: 'Video Editing', category: 'المونتاج', description: 'مونتاج رسمي لكوانتي  ', descriptionEn: 'Official video edit for Quanti.', type: 'video', src: 'https://drive.google.com/file/d/1L_IZC13AU5wL2zATRyXpOMVx0sfMgJ8X/preview', thumbnail: './assets/editing/q.png' }
        ]
    }
};

const grid = document.getElementById('workGrid');
const note = document.getElementById('engineeringNote');
const filterButtons = [...document.querySelectorAll('.filter-button')];
const languageToggle = document.getElementById('languageToggle');
let currentLanguage = 'ar';
let activeFilter = 'all';
let showAllWork = false;
const WORK_PREVIEW_COUNT = 6;

function renderWork(filter = activeFilter) {
  if (!grid) return;
  activeFilter = filter;
  grid.innerHTML = '';
  const items = filter === 'editing' ? galleryData.editing.items : filter === 'design' ? galleryData.design.items : [...galleryData.design.items, ...galleryData.editing.items];
  const fragment = document.createDocumentFragment();
  const visibleItems = showAllWork ? items : items.slice(0, WORK_PREVIEW_COUNT);
  visibleItems.forEach((item) => {
    const card = document.createElement('a');
    card.className = 'work-card';
    card.href = item.src;
    card.target = '_blank';
    card.rel = 'noopener noreferrer';
    const thumb = document.createElement('div');
    thumb.className = 'work-thumb';
    const img = document.createElement('img');
    img.src = item.thumbnail || item.src;
    img.alt = currentLanguage === 'en' ? (item.titleEn || item.title) : item.title;
    img.loading = 'lazy';
    img.decoding = 'async';
    thumb.appendChild(img);
    const meta = document.createElement('div');
    meta.className = 'work-meta';
    const type = document.createElement('span');
    type.textContent = item.type === 'video' ? 'VIDEO / EDITING' : item.type.toUpperCase();
    const title = document.createElement('h3');
    title.textContent = (currentLanguage === 'en' ? (item.titleEn || item.title) : item.title).trim();
    const description = document.createElement('p');
    description.textContent = (currentLanguage === 'en' ? (item.descriptionEn || item.description) : item.description).trim();
    meta.append(type, title, description);
    card.append(thumb, meta);
    fragment.appendChild(card);
  });
  grid.appendChild(fragment);
  const showAllButton = document.getElementById('showAllWork');
  if (showAllButton) {
    showAllButton.hidden = items.length <= WORK_PREVIEW_COUNT;
    showAllButton.textContent = showAllWork ? (currentLanguage === 'ar' ? 'عرض أقل' : 'Show less') : (currentLanguage === 'ar' ? 'عرض الكل' : 'Show all');
    showAllButton.setAttribute('aria-expanded', String(showAllWork));
  }
}

function setLanguage(language) {
  currentLanguage = language;
  renderWork(activeFilter);
  renderEngineeringProjects();
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.body.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-ar-label][data-en-label]').forEach(element=>element.setAttribute('aria-label',element.dataset[language+'Label']));
  document.querySelectorAll('[data-ar-alt][data-en-alt]').forEach(element=>element.alt=element.dataset[language+'Alt']);
  document.querySelectorAll('[data-ar][data-en]').forEach((element) => {
    const value = element.dataset[language];
    if (value !== undefined) element.innerHTML = value;
  });
  languageToggle.textContent = language === 'ar' ? 'EN' : 'AR';
  languageToggle.setAttribute('aria-label', language === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
  renderReviews();
  const menuOpen = mobileMenuToggle?.getAttribute('aria-expanded') === 'true';
  mobileMenuToggle?.setAttribute('aria-label', language === 'en' ? (menuOpen ? 'Close navigation menu' : 'Open navigation menu') : (menuOpen ? 'إغلاق قائمة التنقل' : 'فتح قائمة التنقل'));
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((item) => item.classList.toggle('active', item === button));
    showAllWork = false;
    renderWork(button.dataset.filter);
  });
});
languageToggle.addEventListener('click', () => setLanguage(currentLanguage === 'ar' ? 'en' : 'ar'));
document.getElementById('showAllWork')?.addEventListener('click',()=>{showAllWork=!showAllWork;renderWork(activeFilter);});
renderWork();


// Cursor-driven portrait reveal: designer on the left, engineer on the right.
const interactiveHero = document.querySelector('.hero-interactive');
const heroVisual = document.getElementById('heroVisual');
if (interactiveHero && heroVisual) {
  let heroFrame = 0;
  let pendingX = null;
  const setHeroPosition = (clientX) => {
    // Use the entire hero as the interaction field, not just the portrait.
    // Left half selects Designer + left-side CTA; right half selects Engineer + right-side CTA.
    const bounds = interactiveHero.getBoundingClientRect();
    const pointerRatio = Math.max(0, Math.min(1, (clientX - bounds.left) / bounds.width));
    const split = (1 - pointerRatio) * 100;
    heroVisual.style.setProperty('--portrait-split', split + '%');
    interactiveHero.classList.toggle('is-designer', pointerRatio < 0.46);
    interactiveHero.classList.toggle('is-engineer', pointerRatio > 0.54);
    if (pointerRatio >= 0.46 && pointerRatio <= 0.54) {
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
 {name:'SABK',type:'WEB PLATFORM',icon:'⌘',art:'dashboard',description:'منصة وأدوات رقمية؛ تتضمن مستودعاً منظماً لتطبيق SABK.',descriptionEn:'A digital platform and tools, including an organized repository for the SABK application.',repo:'https://github.com/AhmedKth909/SABK',live:'https://sabk-edh.pages.dev/',liveLabel:'Live platform'},
 {name:'DawaLink',type:'WEB APPLICATION',icon:'✚',art:'medical',description:'تطبيق ويب منشور على Cloudflare Pages، مع مستودع المشروع على GitHub.',descriptionEn:'A web application deployed on Cloudflare Pages, with its source repository on GitHub.',repo:'https://github.com/AhmedKth909/dawa-link',live:'https://dawa-linkk.pages.dev/',liveLabel:'Live demo'},
 {name:'Decision Engine',type:'AI / OPTIMIZATION',icon:'⌬',art:'network',description:'محرك دعم قرار يحوّل السيناريو العربي إلى بيانات منظمة، ثم يحسب خطة توزيع مثلى باستخدام MILP.',descriptionEn:'A decision-support engine that converts Arabic scenarios into structured data and calculates an optimal allocation plan using MILP.',repo:'https://github.com/AhmedKth909/decision-engine'},
 {name:'Basir — ReadEye',type:'AI / ACCESSIBILITY',icon:'◉',art:'reader',description:'قارئ عربي ذكي يعمل محلياً: OCR، تصحيح نص باستخدام Qwen، ثم تحويل النص إلى كلام.',descriptionEn:'A local Arabic reader using OCR, Qwen-based text correction, and text-to-speech.',repo:'https://github.com/AhmedKth909/Basir-ReadEye'},
 {name:'Wi-Fi Radar ESP32',type:'IOT / ESP32',icon:'⌁',art:'radar',description:'تجربة لاستخدام Wi-Fi CSI على ESP32 لرصد تغيّرات الحركة وعرض الإشارات عبر Serial Plotter.',descriptionEn:'An ESP32 Wi-Fi CSI experiment for detecting motion changes and plotting signals through the Serial Plotter.',repo:'https://github.com/AhmedKth909/wifi-radar-esp32'},
 {name:'ElectroKit',type:'ELECTRONICS',icon:'ϟ',art:'circuit',description:'أدوات هندسة كهربائية وإلكترونية.',descriptionEn:'Electrical and electronic engineering tools.',repo:'https://github.com/AhmedKth909/electrokit'},
 {name:'HMK Campus 3D',type:'3D / WEB',icon:'◇',art:'cube',description:'تصوّر ثلاثي الأبعاد لحرم كلية الهمك.',descriptionEn:'A 3D visualization of the HMK campus.',repo:'https://github.com/AhmedKth909/HMK-Campus-3D'},
 {name:'Smart Fire Detection',type:'EMBEDDED / IOT',icon:'♨',art:'fire',description:'مشروع للكشف الذكي عن الحرائق.',descriptionEn:'A smart fire detection project.',repo:'https://github.com/AhmedKth909/smart-fire-detection-system'}
];
const archiveRepositories = [
 ['Chess-Game','https://github.com/AhmedKth909/Chess-Game'],
 ['mywebsite','https://github.com/AhmedKth909/mywebsite'],
 ['CE-ESY-assignments','https://github.com/AhmedKth909/CE-ESY-assignments'],
 ['alkhawarezmi_Social_media_links','https://github.com/AhmedKth909/alkhawarezmi_Social_media_links'],];
const engineeringGrid = document.getElementById('engineeringGrid');
const artwork = {
 dashboard:'<rect x="20" y="22" width="220" height="136" rx="8"/><path d="M20 48h220M38 69h72v67H38zM125 69h95v12h-95zM125 91h70v8h-70zM125 109h82v8h-82z"/>',
 medical:'<rect x="34" y="18" width="192" height="144" rx="12"/><path d="M130 53v74M93 90h74"/><circle cx="130" cy="90" r="48"/>',
 network:'<path d="M130 28 205 70v70l-75 42-75-42V70z"/><circle cx="130" cy="90" r="18"/><circle cx="75" cy="67" r="8"/><circle cx="190" cy="62" r="8"/><circle cx="185" cy="137" r="8"/><path d="m85 72 29 13m33-2 34-17m-42 38 36 27"/>',
 reader:'<rect x="42" y="18" width="176" height="144" rx="10"/><path d="M68 49h124M68 69h90M68 89h110M68 109h76"/><path d="M160 111h28v28h-28z"/>',
 radar:'<circle cx="130" cy="90" r="62"/><circle cx="130" cy="90" r="39"/><circle cx="130" cy="90" r="14"/><path d="m130 90 43-45M130 28v124M68 90h124"/>',
 circuit:'<path d="M45 40h55v35h60V40h40M45 140h55v-35h60v35h40"/><circle cx="45" cy="40" r="7"/><circle cx="200" cy="40" r="7"/><circle cx="45" cy="140" r="7"/><circle cx="200" cy="140" r="7"/><rect x="105" y="72" width="50" height="36" rx="5"/>',
 cube:'<path d="m130 24 68 38v76l-68 38-68-38V62zM130 24v76m68-38-68 38-68-38m68 38v76"/>',
 fire:'<path d="M132 26c8 30-10 34-2 53 8-8 17-17 18-31 34 31 43 57 29 83-10 20-29 31-49 31-29 0-51-20-51-48 0-20 12-37 30-54-2 21 5 31 13 36 14-24 0-42 12-70z"/>'
};
function projectArt(project){
 const art=artwork[project.art] || artwork.circuit;
 return '<div class="project-art project-art-'+project.art+'" aria-hidden="true"><svg viewBox="0 0 260 180" role="img"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'+art+'</g><circle cx="225" cy="25" r="3" fill="#E8592B"/><circle cx="34" cy="151" r="4" fill="#B5C94C"/></svg><span>'+project.type+'</span></div>';
}
function renderEngineeringProjects(){
 if (!engineeringGrid) return;
 engineeringGrid.innerHTML = engineeringProjects.map(project => {
   const live = project.live ? '<a href="'+project.live+'" target="_blank" rel="noopener noreferrer">'+project.liveLabel+' ↗</a>' : '';
   return '<article class="engineering-card">'+projectArt(project)+'<div class="engineering-card-body"><span class="repo-type">'+project.type+'</span><h4>'+project.name+'</h4><p>'+(currentLanguage==='en'?(project.descriptionEn||project.description):project.description)+'</p><div class="repo-actions">'+live+'<a href="'+project.repo+'" target="_blank" rel="noopener noreferrer">GitHub ↗</a></div></div></article>';
 }).join('');
}
renderEngineeringProjects();
const repositoryLinks = document.getElementById('repositoryLinks');
if (repositoryLinks) {
 repositoryLinks.innerHTML = archiveRepositories.map(([name,url]) => '<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+name+' ↗</a>').join('');
}


// Hero links: reveal the matching portfolio gallery before scrolling to it.
document.querySelectorAll('.hero-work-link').forEach(link => {
 link.addEventListener('click', event => {
   event.preventDefault();
   const isDesign = link.getAttribute('href') === '#design-work';
   const target = document.getElementById(isDesign ? 'design-work' : 'engineering-work');
   const other = document.getElementById(isDesign ? 'engineering-work' : 'design-work');
   target?.classList.add('is-active');
   other?.classList.remove('is-active');
   target?.scrollIntoView({
     behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
     block: 'start'
   });
 });
});

// Curtain selection: open one discipline as the active portfolio view.
document.querySelectorAll('.curtain-panel').forEach(panel => {
 panel.addEventListener('click', event => {
   event.preventDefault();
   const isDesign = panel.classList.contains('curtain-design');
   const target = document.getElementById(isDesign ? 'design-work' : 'engineering-work');
   const other = document.getElementById(isDesign ? 'engineering-work' : 'design-work');
   document.querySelectorAll('.curtain-panel').forEach(item => item.classList.toggle('is-selected', item === panel));
   document.getElementById('workCurtain')?.classList.add('has-selection');
   target?.classList.add('is-active');
   other?.classList.remove('is-active');
   target?.scrollIntoView({behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',block:'start'});
 });
});


// Services navigation exposes the two service families without interrupting the page.
const servicesNav = document.getElementById('servicesNav');
const servicesWrap = document.querySelector('.nav-service-wrap');
servicesNav?.addEventListener('click', event => {
 event.preventDefault();
 const open = servicesWrap.classList.toggle('menu-open');
 servicesNav.setAttribute('aria-expanded', String(open));
});
document.addEventListener('click', event => {
 if (servicesWrap && !servicesWrap.contains(event.target)) {
   servicesWrap.classList.remove('menu-open');
   servicesNav?.setAttribute('aria-expanded','false');
 }
});


// Manually curated client reviews. Add each approved review here.
const manualReviews = [
  {
    full_name: "المهندس مالك شموط",
    avatar: "assets/reviews/maleksh.jpg",
    rating: 5,
    comment: "التعامل معك كان مريح، والتسليم سريع وضمن الوقت المتفق عليه. والأفكار كانت حلوة، والنتيجة طلعت متناسقة مع الهوية البصرية."
  }
];

const reviewList = document.getElementById('reviewsList');
function renderReview(review) {
  const card = document.createElement('article');
  card.className = 'review-card';

  const head = document.createElement('div');
  head.className = 'review-card-head';

  const avatar = document.createElement('img');
  avatar.src = review.avatar || 'assets/images/review-avatar-placeholder.svg';
  avatar.alt = '';
  avatar.loading = 'lazy';
  avatar.decoding = 'async';

  const meta = document.createElement('div');
  const name = document.createElement('div');
  name.className = 'review-card-name';
  name.textContent = review.full_name;

  const stars = document.createElement('div');
  stars.className = 'review-card-stars';
  stars.setAttribute('aria-label', currentLanguage === 'en' ? review.rating + ' out of 5' : review.rating + ' من 5');
  stars.textContent = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);

  meta.append(name, stars);
  head.append(avatar, meta);

  const comment = document.createElement('p');
  comment.className = 'review-card-comment';
  comment.dir = 'rtl';
  comment.textContent = review.comment;

  card.append(head, comment);
  return card;
}

function renderReviews() {
  if (!reviewList) return;
  reviewList.replaceChildren(...manualReviews.map(renderReview));
  const count = manualReviews.length;
  const average = count
    ? manualReviews.reduce((sum, review) => sum + review.rating, 0) / count
    : 0;
  const countElement = document.getElementById('reviewsCount');
  const averageElement = document.getElementById('reviewsAverage');
  if (countElement) countElement.textContent = count + (currentLanguage === 'en' ? (count === 1 ? ' review' : ' reviews') : ' تقييم');
  if (averageElement) averageElement.textContent = count ? average.toFixed(1) : '—';
}
renderReviews();


/* T2 — Mobile navigation behavior */
const mobileMenuToggle=document.getElementById('mobileMenuToggle');
const mainNavigation=document.getElementById('mainNavigation');
function closeMobileNavigation(){
 mainNavigation?.classList.remove('mobile-open');
 mobileMenuToggle?.setAttribute('aria-expanded','false');
 mobileMenuToggle?.setAttribute('aria-label',currentLanguage==='ar'?'فتح قائمة التنقل':'Open navigation menu');
}
mobileMenuToggle?.addEventListener('click',()=>{
 const open=mobileMenuToggle.getAttribute('aria-expanded')!=='true';
 mobileMenuToggle.setAttribute('aria-expanded',String(open));
 mainNavigation?.classList.toggle('mobile-open',open);
 mobileMenuToggle.setAttribute('aria-label',open?(currentLanguage==='ar'?'إغلاق قائمة التنقل':'Close navigation menu'):(currentLanguage==='ar'?'فتح قائمة التنقل':'Open navigation menu'));
});
mainNavigation?.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMobileNavigation));
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMobileNavigation();});
