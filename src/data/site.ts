export const solutionPages = [
  {
    title: "Satın Alma ve Stok Yönetimi",
    slug: "yapay-zeka-ile-satin-alma",
    headline: "Satın alma ihtiyaçlarınızı yapay zeka asistanımız belirlesin.",
    text: "Satın alma asistanımız stoklarınızı, açık siparişlerinizi ve tüketim hızınızı inceleyerek hangi üründen ne zaman, ne kadar almanız gerektiğini hesaplar.",
    benefits: [
      "Geçmiş tüketimi mevsimsel değişimlerle ve üretim planınızla karşılaştırır.",
      "Tedarikçilerin teslim sürelerini hesaba katarak sipariş tarihlerini önerir.",
      "Stokta tükenme riski olan ürünleri ve yavaş hareket eden kalemleri işaretler.",
      "Ürün, miktar ve önerilen sipariş tarihini gösteren bir satın alma listesi hazırlar."
    ]
  },
  {
    title: "Yapay Zeka Ekibimiz",
    slug: "agentic-ai-otonom-yapay-zeka-ekipleri",
    headline: "Birbiriyle bağlantılı işleri yapay zeka ajanlarımız birlikte takip etsin.",
    text: "Kobi AI bünyesinde çalışan asistanlarımız satış, üretim ve satın alma verilerinizi birlikte değerlendirir. Örneğin bir müşteri sipariş miktarını artırdığında her asistan kendi alanındaki değişikliği hesaplar.",
    benefits: [
      "Satış asistanımız yeni miktarı ve müşterinin istediği teslim tarihini belirler.",
      "Üretim planlama asistanımız mevcut kapasitenin bu siparişe yetip yetmediğini inceler.",
      "Satın alma asistanımız ek malzeme ihtiyacını hesaplar.",
      "Yönetim asistanımız teslim tarihini etkileyen riskleri ve seçeneklerinizi özetler."
    ]
  },
  {
    title: "Teklif Hazırlama ve Takip",
    slug: "agentic-ai-teklif-asistani",
    headline: "Tekliflerinizi yapay zeka ajanlarımız hazırlasın.",
    text: "Teklif asistanımız müşteri taleplerini inceler, maliyetlerinizi ve fiyatlandırma kurallarınızı dikkate alarak her müşteriye özel bir teklif hazırlar.",
    benefits: [
      "İstenen ürünleri, miktarları ve teslim koşullarını talep metninden çıkarır.",
      "Stok durumunu kontrol eder, nakliye giderlerini ve müşteri indirimlerini hesaplar.",
      "Fiyatları, teslim süresini ve ödeme koşullarını teklif belgesinde bir araya getirir.",
      "Yanıt bekleyen teklifleri takip eder ve satış ekibinize hatırlatır."
    ]
  },
  {
    title: "Müşteri İletişimi ve Satış Desteği",
    slug: "akilli-asistan",
    headline: "Müşterilerinizin sorularını yapay zeka asistanımız yanıtlasın.",
    text: "Müşteri iletişim asistanımız işletmeniz adına ürünleriniz, hizmetleriniz ve teslimat koşullarınız hakkında bilgi verir. Yanıtlarını paylaştığınız güncel bilgilere göre hazırlar.",
    benefits: [
      "Müşterinizin ihtiyacına uygun ürünleri karşılaştırır.",
      "Stok durumunu ve beklenen teslim tarihini paylaşır.",
      "Stokta bulunmayan ürünler için alternatifler önerir.",
      "Satış taleplerini ve ekibinizin değerlendirmesi gereken soruları ilgili kişilere iletir."
    ]
  },
  {
    title: "Operasyon ve İş Takibi",
    slug: "is-akisi",
    headline: "Bekleyen işlerinizi yapay zeka asistanımız takip etsin.",
    text: "Operasyon asistanımız görevlerin durumunu ve teslim tarihlerini takip eder. Bir iş geciktiğinde bundan etkilenecek diğer işleri de belirler.",
    benefits: [
      "Açık görevleri sorumlu kişiye ve önceliğe göre sıralar.",
      "Yaklaşan teslim tarihlerini ilgili kişilere hatırlatır.",
      "Onay bekleyen işleri ve gecikmeleri ekibinize bildirir.",
      "Tamamlanan işleri ve bekleyen adımları bir durum raporunda özetler."
    ]
  },
  {
    title: "Üretim Planlama",
    slug: "uretim-planlama",
    headline: "Üretim planınızı yapay zeka asistanımız hazırlasın.",
    text: "Üretim planlama asistanımız siparişlerinizi, makine kapasitenizi ve malzeme durumunuzu inceleyerek teslim tarihlerine göre üretim sırasını belirler.",
    benefits: [
      "Her sipariş için gereken süreyi ve kapasiteyi hesaplar.",
      "Aynı makineyi gerektiren işlerdeki zaman çakışmalarını belirler.",
      "Eksik malzemeleri ve gecikme riski taşıyan siparişleri bildirir.",
      "Yeni bir sipariş geldiğinde üretim takvimini günceller ve değişen teslim tarihlerini gösterir."
    ]
  },
  {
    title: "Yapay Zeka Danışmanlığı",
    slug: "yapay-zeka-danismanligi",
    headline: "Hangi işleri yapay zeka asistanlarımıza bırakabilirsiniz?",
    text: "Danışmanlarımız ekibinizle birlikte günlük işlerinizi inceler. En çok zaman alan görevleri, kullandığınız verileri ve ihtiyaç duyduğunuz sonuçları belirleyerek nereden başlayabileceğinizi önerir.",
    benefits: [
      "Tekrarlanan görevleri ve ekibinizin bu işlere ayırdığı süreyi belirleriz.",
      "Asistanlarımızın hangi kayıtlarla çalışabileceğini değerlendiririz.",
      "Öncelikli işleri ve ekibinizin onayını gerektiren adımları birlikte seçeriz.",
      "Beklenen çıktıları ve sonuçları nasıl ölçeceğinizi içeren bir çalışma planı hazırlarız."
    ]
  }
].map(service => ({ ...service, href: `/${service.slug}/` }));

export const navItems = [
  { label: "Ana Sayfa", href: "/" },
  {
    label: "Kurumsal",
    href: "/hakkimizda/",
    children: [
      { label: "Hakkımızda", href: "/hakkimizda/" },
      { label: "İş Ortaklarımız", href: "/is-ortaklarimiz/" },
      { label: "İş Ortağımız Olun", href: "/is-ortagimiz-olun/" },
      { label: "Gizlilik Politikası", href: "/gizlilik-politikasi/" }
    ]
  },
  {
    label: "Hizmetlerimiz",
    href: "/cozumler/",
    children: solutionPages.map(({ title, href }) => ({ label: title, href }))
  },
  { label: "Blog", href: "/blog/" },
  {
    label: "Basında Biz",
    href: "/basinda-biz/",
    children: [
      { label: "Yazılı Basın", href: "/basinda-biz/" },
      { label: "Radyo Televizyon", href: "/basinda-biz/radyo-televizyon/" }
    ]
  },
  { label: "İletişim", href: "/#iletisim" }
];

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/kobiai/", icon: "/assets/social/linkedin.svg" },
  { label: "Instagram", href: "https://www.instagram.com/kobiai.ltd/", icon: "/assets/social/instagram.svg" },
  { label: "YouTube", href: "https://www.youtube.com/@Kobiai-ltd", icon: "/assets/social/youtube.svg" },
  { label: "Facebook", href: "https://www.facebook.com/people/Kobiai/61582619828142/", icon: "/assets/social/facebook.svg" }
];

export const agents = [
  "Muhasebe Ajanı",
  "Finans Ajanı",
  "Satış Ajanı",
  "Satın Alma Ajanı",
  "Pazarlama Ajanı",
  "Teklif Ajanı",
  "Üretim Planlama Ajanı",
  "Yönetim Ajanı"
];

export const techLogos = [
  { name: "Anaconda", src: "/assets/logos/anaconda.svg" },
  { name: "Google Cloud", src: "/assets/logos/google-cloud.svg" },
  { name: "Python", src: "/assets/logos/python.svg" },
  { name: "Azure", src: "/assets/logos/azure.svg" },
  { name: "AWS", src: "/assets/logos/aws.svg" },
  { name: "ChatGPT", src: "/assets/logos/chatgpt.svg" },
  { name: "Gemini", src: "/assets/logos/gemini.svg" },
  { name: "Claude", src: "/assets/logos/claude.svg" }
];

const homeSolutionSlugs = new Set([
  "yapay-zeka-ile-satin-alma",
  "agentic-ai-teklif-asistani",
  "akilli-asistan",
  "is-akisi",
  "uretim-planlama",
  "yapay-zeka-danismanligi"
]);

export const solutions = solutionPages
  .filter(({ slug }) => homeSolutionSlugs.has(slug))
  .map(({ title, slug, href, text }) => ({ title, slug, href, text }));

export const whyItems = [
  { title: "Alanında uzman asistanlar", text: "Teklif asistanımız fiyatları hesaplarken üretim planlama asistanımız teslim tarihinin uygunluğunu kontrol eder." },
  { title: "Mevcut kayıtlarınızla çalışıyoruz", text: "Asistanlarımız SAP, Logo veya Netsis gibi sistemlerden paylaştığınız sipariş, stok ve maliyet kayıtlarını kullanır." },
  { title: "Değişiklikleri takip ediyoruz", text: "Bir teslimat geciktiğinde asistanlarımız etkilenen siparişleri belirler ve güncel planı ekibinize sunar." }
];

export const discoveryItems = [
  { number: "01", title: "İhtiyacınızı anlatın", text: "Ekibinizin zamanını alan işleri ve hangi sonuçlara ihtiyaç duyduğunuzu birlikte belirleyelim." },
  { number: "02", title: "Verileri belirleyelim", text: "Asistanlarımızın görevleri için hangi kayıtları paylaşacağınızı netleştirelim." },
  { number: "03", title: "Asistanlarımız çalışsın", text: "Yapay zeka ajanlarımız kayıtlarınızı incelesin, hesaplamaları yapsın ve sonuçları hazırlasın." },
  { number: "04", title: "Sonuçları takip edin", text: "Asistanlarımız listeleri, teklifleri ve planları ekibinize sunsun, değişiklikleri bildirsin." }
];

export const yesQuestions = [
  "Bu hafta hangi ürünlerden ne kadar almalıyız?",
  "Hangi stoklar bir sonraki teslimattan önce tükenecek?",
  "Hangi ürünler depoda uzun süredir bekliyor?",
  "Tedarikçimiz gecikirse hangi siparişler etkilenir?",
  "Yeni bir sipariş için ne kadar malzeme gerekiyor?",
  "Hangi müşterilerimiz teklif bekliyor?",
  "Nakliye gideri teklif fiyatını nasıl etkiler?",
  "Hangi tekliflere henüz yanıt gelmedi?",
  "Bugün hangi siparişleri üretime almalıyız?",
  "Hangi makinelerde kapasite sorunu var?",
  "Acil bir sipariş üretim takvimini nasıl değiştirir?",
  "Hangi teslimatlarda gecikme riski var?",
  "Stokta olmayan ürünün yerine ne önerebiliriz?",
  "Hangi müşteri talepleri yanıt bekliyor?",
  "Hangi işler onay aşamasında bekliyor?",
  "Bu hafta hangi görevlerin süresi doluyor?"
];

export const testimonials = [
  {
    title: '"Yeni sistem sayesinde müşteri siparişlerini çok daha hızlı teslim edebiliyoruz."',
    text: "Yapay zeka destekli planlama sistemimize geçtikten sonra, sipariş-teslimat süreçlerimizde dramatik bir hızlanma yaşadık. Eskiden manuel olarak günler süren planlama işlemleri, artık sadece birkaç saat içinde tamamlanıyor. Sistem, binlerce siparişi eş zamanlı analiz ederek en optimal üretim ve teslimat planını otomatik olarak oluşturuyor. Bu sayede müşterilerimize verdiğimiz teslimat sürelerini kısalttık ve taahhütlerimizi çok daha güvenilir bir şekilde yerine getiriyoruz. Üretim aksaksız ilerliyor, stok yönetimi optimize çalışıyor ve sonuçta müşteri memnuniyetimiz önemli ölçüde arttı.",
    name: "Diğdem Polat",
    role: "Bonfiglioli Tedarik Zinciri Müdürü"
  },
  {
    title: '"Kobi AI ile çalışmak operasyonel verimliliğimizi arttırdı ve karmaşık süreçleri çok daha basit hale getirdi."',
    text: "Kobi AI ekibi ilk toplantımızdan itibaren ihtiyaçlarımızı anladı ve çözüm önerileri getirdi ayrıca her adımda sorularımızı titizlikle yanıtladılar. Dijital dönüşüm macerasına atılmak isteyen ama nereden başlayacağını bilmeyen kobilere Kobi AI ile tanışmalarını öneriyorum.",
    name: "Defne Erbilek",
    role: "Kortek, Business Development Manager"
  },
  {
    title: '"Yeni raporlar sayesinde fiyatlarımızı daha rekabetçi belirleyebiliyoruz."',
    text: "Yapay zeka destekli raporlama sistemimiz sayesinde, artık fiyatlandırma kararlarımızı tahminlere değil, somut verilere dayandırıyoruz. Piyasa dinamiklerini, rakip fiyatlarını, müşteri davranışlarını ve maliyet yapımızı anlık olarak analiz eden raporlarımız, her ürün ve müşteri için en uygun fiyat noktasını belirlememizi sağlıyor.",
    name: "İsmail KOÇ",
    role: "RMG GAZ, CEO"
  }
];

export const posts = [
  {
    title: "Satın Almada Agentic AI Dönemi",
    excerpt: "Teklif toplama, tedarikçi analizi ve karar destek süreçlerinde ajanların yarattığı fark.",
    image: "/assets/images/blog-satinalma.webp",
    href: "/blog/satin-almada-agentic-ai/"
  },
  {
    title: "KOBİ'ler İçin Yapay Zeka Ajanları",
    excerpt: "Küçük ekiplerin tekrarlı işleri azaltmak için ajanları nasıl konumlandırabileceği.",
    image: "/assets/images/blog-kobi-ai.webp",
    href: "/blog/kobiler-icin-yapay-zeka-ajanlari/"
  },
  {
    title: "Finans Ekiplerinde Otomasyon",
    excerpt: "Raporlama, nakit akışı ve risk sinyallerinde insan kontrolünü koruyan otomasyon yaklaşımı.",
    image: "/assets/images/blog-finans.webp",
    href: "/blog/finans-ekiplerinde-otomasyon/"
  }
];
