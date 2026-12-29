export const solutionPages = [
  {
    title: "Satın Alma ve Stok Yönetimi",
    slug: "yapay-zeka-ile-satin-alma",
    heading: "Yapay Zeka ile Satın Alma ve Stok Yönetimi",
    seoTitle: "Yapay Zeka ile Satın Alma ve Stok Yönetimi",
    description: "Yapay zeka satın alma asistanımız stoklarınızı analiz etsin, satın alma ihtiyaçlarınızı belirlesin ve sipariş listenizi sizin için hazırlasın.",
    labels: ["Tüketim tahmini","Sipariş zamanı","Stok riskleri","Satın alma listesi"],
    how: "Satın alma ihtiyacı nasıl hesaplanır?",
    process: "Depodaki miktarın ne kadarı başka siparişlere ayrıldı? Yoldaki malzeme üretimden önce gelecek mi? Satın alma asistanımız önce kullanılabilir stoku belirler. Ardından açık siparişlerin beklenen teslim tarihlerini üretim ve satış ihtiyaçlarıyla karşılaştırır. Böylece depoda yeterli görünen bir ürünün hangi gün eksik kalabileceğini görebilirsiniz.",
    who: "Stok önerileri kimlere yardımcı olur?",
    audience: "Çok sayıda ürünle çalışan distribütörler, mevsimsel satış yapan işletmeler ve üretim için düzenli malzeme alan ekipler, sipariş önceliklerini aynı listede inceleyebilir. Satın alma ekibiniz miktar önerisinin yanında hangi teslimatın gecikmesi halinde planı yeniden değerlendirmesi gerektiğini de görür.",
    exampleTitle: "Depoda 120 adet varken neden sipariş gerekir?",
    example: "Gelecek hafta 150 adet parça kullanacağınızı, 20 adedi de başka bir müşteriye ayırdığınızı düşünün. Depodaki 120 parçanın 100’ü kullanılabilir. Üretimden önce 30 adet daha gelecekse açık 20 adettir. Bu hesapta güvenlik stoku yoktur. Beklenen teslimat bir hafta gecikirse ihtiyaç 50 adede çıkar. Asistanımız iki durumu da satın alma ekibinizin değerlendirmesine sunar.",
    faq: [["Hangi kayıtlarla başlayabiliriz?","Ürün kodu, eldeki miktar, geçmiş tüketim ve açık siparişler ilk değerlendirme için yararlıdır. Tedarik süresi ve varsa asgari sipariş miktarı, öneriyi uygulamaya uygun hale getirir."],["Excel listeleriyle çalışabilir miyiz?","Önce örnek dosyanızdaki tarihleri, ürün kodlarını ve ölçü birimlerini inceleriz. Stokla siparişleri eşleştirebiliyorsak hangi ek bilgilerin gerekli olduğunu belirleriz."],["Sipariş tedarikçiye otomatik gider mi?","Satın alma listesi bir öneridir. Tedarikçiye sipariş iletilmesi ayrıca yetki gerektirir. Onay sorumlularını ve gönderim adımlarını hizmetin başında birlikte belirleriz."]],
    related: ["uretim-planlama","is-akisi"],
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
    heading: "Birlikte Çalışan Yapay Zeka Ajanlarımız",
    seoTitle: "Agentic AI ve Yapay Zeka Ajanlarımız",
    description: "Kobi AI bünyesinde çalışan yapay zeka ajanlarımız satış, satın alma, üretim ve operasyon süreçlerinizi birlikte takip etsin, riskleri ekibinize bildirsin.",
    labels: ["Satış talebi","Kapasite kontrolü","Malzeme ihtiyacı","Yönetim özeti"],
    how: "Agentic AI ile farklı ekipler nasıl birlikte çalışır?",
    process: "Bir satışın koşulları değiştiğinde üretim ve satın alma ekipleri aynı sipariş hakkında farklı sorular sorar. Satış ekibi müşteriye hangi tarihi vereceğini, üretim ekibi boş kapasiteyi, satın alma ekibi de eksik malzemeyi öğrenmek ister. Kobi AI bünyesindeki ajanlarımız ortak sipariş numarası üzerinden ilgili kayıtları karşılaştırır. Bir ajanın bulgusu diğerinin hesabına girdi sağlar.",
    who: "Hangi işletmeler bu koordinasyondan yararlanır?",
    audience: "Sipariş üzerine çalışan üreticiler ve birden fazla depodan sevkiyat yapan şirketler için departmanlar arasındaki bilgi akışı önemlidir. Yönetim özetinde değişen siparişi, etkilenen işleri ve ekibinizden karar bekleyen konuları birlikte görebilirsiniz.",
    exampleTitle: "Müşteri siparişini iki katına çıkarırsa",
    example: "Bir müşteri cuma günü için 200 yerine 400 kutu istedi. Satış asistanımız ek talebi kaydederken üretim planlama asistanımız kalan kapasiteyi kontrol eder. Cuma gününe kadar 300 kutu hazırlanabiliyorsa satın alma asistanımız diğer 100 kutu için gereken malzemenin geliş tarihini inceler. Ekibiniz kısmi teslimat ve toplu teslimat seçeneklerini karşılaştırıp müşteriye hangi tarihi önereceğine karar verebilir.",
    faq: [["Tüm departmanlarla aynı anda başlamak gerekir mi?","İlk aşamada tek bir sipariş türünü ve iki ekibi seçebilirsiniz. Örneğin satış ile stok kontrolü arasındaki bilgi alışverişiyle başlayabiliriz."],["İki departmanın kayıtları uyuşmazsa ne olur?","Ürün kodları, miktarlar ve son güncelleme tarihleri karşılaştırılır. Sonucu etkileyen farkların hangi ekip tarafından doğrulanacağını birlikte belirleriz."],["Kararları hangi aşamada biz veririz?","Fiyat değişikliği, satın alma onayı ve müşteriye teslim sözü gibi işlemler için yetki sınırlarını siz belirlersiniz. Ajanlarımız seçenekleri bu sınırlara göre hazırlar."]],
    related: ["agentic-ai-teklif-asistani","yapay-zeka-danismanligi"],
    headline: "Agentic AI ile işlerinizi yapay zeka ekibimiz yürütsün.",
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
    heading: "Yapay Zeka ile Teklif Hazırlama ve Takip",
    seoTitle: "Yapay Zeka ile Teklif Hazırlama ve Takip",
    description: "Yapay zeka ajanlarımız müşteri taleplerini incelesin, maliyetlerinizi hesaplasın, müşterilerinize özel fiyat teklifleri hazırlasın ve takibini yapsın.",
    labels: ["Talep incelemesi","Fiyat hesabı","Teklif belgesi","Müşteri takibi"],
    how: "Müşteriye özel fiyat teklifi nasıl hazırlanır?",
    process: "Teklif asistanımız müşterinin istediği ürünleri ve miktarları fiyat listenizdeki kalemlerle eşleştirir. Teslim yeri, sipariş hacmi ve ödeme koşulları fiyatı etkiliyorsa ilgili kurallarınızı uygular. Fiyatı değiştirebilecek bir bilgi eksikse satış ekibiniz hangi konuyu müşteriye sorması gerektiğini görür.",
    who: "Satış ekibiniz hangi bilgileri alır?",
    audience: "Özellikle toptan satış yapan ve her siparişte farklı teslim koşullarıyla çalışan ekipler, teklif kalemlerini ve hesaplanan tutarları birlikte inceleyebilir. Asistanımız açık teklifleri takip eder. Böylece hangi müşteriden yanıt beklendiğini ve ne zaman tekrar iletişime geçileceğini görebilirsiniz.",
    exampleTitle: "Aynı ürün için iki farklı teslimat seçeneği",
    example: "Müşteriniz 500 parça için hem depodan teslim hem de adresine gönderim fiyatı istedi. Asistanımız iki seçenekte de aynı miktar indirimini uygular. Adrese gönderim seçeneğine nakliye bedelini ekler ve teslim tarihini kontrol eder. Nakliye bedeli henüz belli değilse satış ekibiniz hangi kalemin teyit beklediğini görür. Müşteri miktarı değiştirirse yeni miktara karşılık gelen indirim dilimi yeniden değerlendirilir.",
    faq: [["Her müşterinin ayrı fiyat listesi olabilir mi?","Müşteri koduna bağlı listeleri, geçerlilik tarihlerini ve indirim kurallarını paylaşabilirsiniz. Birden fazla kural geçerliyse hangi kuralın öncelikli olduğunu belirleriz."],["Stokta olmayan ürün için teklif hazırlanabilir mi?","Beklenen tedarik tarihi varsa teklif hazırlanırken bu bilgi dikkate alınabilir. Kesinleşmeyen teslim tarihlerini müşteriye iletmeden önce ekibinizin doğrulaması gerekir."],["Teklifi göndermeden önce inceleyebilir miyiz?","Evet. Teklifin kim tarafından kontrol edileceğini ve hangi tutarlarda ek onay gerektiğini birlikte belirleyebiliriz. Gönderim yetkisi ayrıca tanımlanır."]],
    related: ["akilli-asistan","uretim-planlama"],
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
    heading: "Yapay Zeka Destekli Müşteri Hizmetleri",
    seoTitle: "Yapay Zeka ile Müşteri Hizmetleri ve Satış Desteği",
    description: "Yapay zeka asistanımız müşterilerinizin sorularını yanıtlasın, ürün ve stok bilgisi versin, satış taleplerini değerlendirip ekibinize iletsin.",
    labels: ["Ürün karşılaştırması","Teslimat bilgisi","Alternatif ürünler","Satış ekibine aktarım"],
    how: "Müşteri soruları nasıl yanıtlanır?",
    process: "Asistanımız önce müşterinin hangi ürün veya hizmetle ilgilendiğini netleştirir. Model, ölçü veya kullanım amacı yanıtı değiştiriyorsa müşteriden ayrıntı ister. Ardından paylaştığınız katalog, stok ve teslimat bilgilerine göre soruyu yanıtlar. Ekibinizin değerlendirmesi gereken bir talep varsa ilgili kişiye aktarır.",
    who: "Satış ekibiniz için hangi bilgiler önemli?",
    audience: "Geniş bir ürün kataloğuyla çalışan işletmelerde aynı ürünün farklı boyları, renkleri veya modelleri bulunabilir. Asistanımız müşterinin sorduğu modeli, istediği miktarı ve teslim beklentisini belirler. Satış temsilciniz teklif görüşmesine bu bilgilerle başlayabilir.",
    exampleTitle: "Müşterinin istediği model stokta yoksa",
    example: "Bir müşteri haftaya teslim edilmek üzere 12 adet siyah sandalye arıyor. Stok kayıtlarında sekiz siyah ve 15 gri sandalye görünüyor. Asistanımız önce siyah model için beklenen teslimatı kontrol eder. Müşteriye rengin mi yoksa teslim tarihinin mi öncelikli olduğunu sorar. Renk değişebiliyorsa gri modeli önerir. Müşteri siyah üründe ısrar ederse kalan dört adet için teslim tarihi talebini satış ekibine aktarır.",
    faq: [["Yanıtları hangi kaynaklara dayanarak hazırlıyorsunuz?","Ürün kataloğunuzu, hizmet açıklamalarınızı, teslimat koşullarınızı ve sık sorulan sorulara verdiğiniz onaylı yanıtları kullanabiliriz."],["Fiyat veya stok bilgisi değişirse ne olur?","Yanıtın güncelliği paylaşılan kaydın güncelliğine bağlıdır. Fiyatların ne sıklıkta değiştiğini ve hangi bilgilerin teyit gerektirdiğini baştan belirleriz."],["Özel indirim isteyen müşteriyle kim ilgilenir?","Satış yetkisi gerektiren indirim taleplerini asistanımız ekibinize iletir. Satış temsilciniz müşterinin istediği miktara ve koşullara göre değerlendirme yapar."]],
    related: ["agentic-ai-teklif-asistani","is-akisi"],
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
    heading: "Yapay Zeka ile İş Takibi ve Operasyon Yönetimi",
    seoTitle: "Yapay Zeka ile İş Takibi ve Operasyon Yönetimi",
    description: "Yapay zeka asistanımız günlük işlerinizi takip etsin, yaklaşan teslim tarihlerini hatırlatsın, gecikmeleri bildirsin ve operasyon raporlarınızı hazırlasın.",
    labels: ["Görev dağılımı","Teslim tarihleri","Bekleyen onaylar","Durum raporu"],
    how: "Operasyon asistanımız hangi işleri takip eder?",
    process: "Bir siparişin hazırlanması için önce çizimin onaylanması, ardından malzemenin ayrılması ve sevkiyatın planlanması gerekebilir. Asistanımız bu adımların sorumlularını, son tarihlerini ve durumlarını karşılaştırır. Önceki adım tamamlanmadan başlayamayacak işleri belirler. Ekibiniz hangi gecikmenin müşteriye verilen tarihi etkileyebileceğini görebilir.",
    who: "Durum raporu kimlere yardımcı olur?",
    audience: "Satış, depo ve sevkiyat ekipleri arasında iş paylaşan işletmelerde aynı sipariş birkaç listede yer alabilir. Asistanımız ortak sipariş numarası üzerinden bu kayıtları bir araya getirir. Ekip yöneticisi tamamlanan işleri, süresi yaklaşan görevleri ve karar bekleyen konuları birlikte inceleyebilir.",
    exampleTitle: "Sevkiyat öncesi onay gecikirse",
    example: "Cuma günü sevk edilecek ürünlerin etiketleri için müşteri onayı gerekiyor. Baskı iki gün sürdüğünden salı günü hâlâ yanıt gelmemesi sevkiyatı riske atabilir. Asistanımız onay bekleyen siparişi satış ekibine hatırlatır ve baskı işinin hangi tarihe bağlı olduğunu bildirir. Onay geldiğinde güncel kayıtlara göre bekleyen işleri yeniden sıralar.",
    faq: [["Görev takibi için hangi bilgiler gerekir?","Görevin adı, sorumlusu, hedef tarihi ve son durumu başlangıç için yeterli olabilir. Birbirine bağlı görevler varsa hangi adımın önce tamamlanacağını da belirtmeniz yararlı olur."],["Her gecikmede tüm ekip bilgilendirilir mi?","Hangi durumda görev sahibine, hangi durumda bölüm yöneticisine bilgi verilmesi gerektiğini işleyişinize göre birlikte belirleriz."],["Raporları hangi sıklıkta alabiliriz?","Operasyon toplantılarınızın düzenine ve kayıtların güncellenme sıklığına göre günlük veya haftalık takip ihtiyacınızı görüşebiliriz."]],
    related: ["uretim-planlama","agentic-ai-otonom-yapay-zeka-ekipleri"],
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
    heading: "Yapay Zeka ile Üretim Planlama",
    seoTitle: "Yapay Zeka ile Üretim Planlama Hizmeti",
    description: "Yapay zeka asistanımız siparişlerinizi, makine kapasitelerinizi ve malzeme ihtiyaçlarınızı değerlendirerek üretim planınızı hazırlasın ve güncellesin.",
    labels: ["Kapasite hesabı","Makine çakışmaları","Malzeme kontrolü","Güncel üretim takvimi"],
    how: "Üretim sırası nasıl belirlenir?",
    process: "Üretim planlama asistanımız açık siparişleri teslim tarihlerine göre inceler. Her işin hangi makinede yapılabildiğini, hazırlık süresini ve vardiya takvimini hesaba katar. Malzemenin hazır olacağı tarih ile makinenin boş olduğu saatleri karşılaştırır. Böylece ekibiniz bir işin başlayabilmesi için hangi koşulların sağlanması gerektiğini görebilir.",
    who: "Planlama ekibiniz hangi sonuçları görür?",
    audience: "Aynı üretim hattını birden fazla ürün için kullanan işletmelerde yeni bir sipariş başka bir müşterinin teslim tarihini etkileyebilir. Asistanımız önerilen üretim sırasını, kapasite sınırına yaklaşan makineleri ve gecikme riski taşıyan işleri gösterir. Satış ekibiniz de müşteriye tarih vermeden önce bu bilgileri değerlendirebilir.",
    exampleTitle: "Acil bir sipariş mevcut plana nasıl eklenir?",
    example: "Bir makinenin perşembe günü sekiz saat çalışabileceğini ve altı saatinin dolu olduğunu düşünün. Yeni sipariş üç saat üretim ve bir saat hazırlık gerektiriyor. İki saatlik boşluk bu iş için yetersiz. Asistanımız uygun başka bir makine varsa kapasitesini kontrol eder. Mevcut işlerden biri kaydırılacaksa hangi siparişin teslim tarihinin değişebileceğini ekibinize bildirir.",
    faq: [["Üretim planı için hangi kayıtları paylaşmalıyız?","Sipariş miktarları, teslim tarihleri, işlem süreleri ve makine takvimi ilk adımda önemlidir. Malzeme ihtiyaçlarını hesaplamak için ürün reçetelerini ve stok bilgilerini de değerlendirebiliriz."],["Bakım günleri plana dahil edilebilir mi?","Planlı bakım sürelerini makine takviminde belirttiğinizde asistanımız bu saatleri kullanılabilir kapasiteden düşerek üretim sırasını hesaplayabilir."],["Malzeme gecikirse ne olur?","Yeni teslim tarihini paylaştığınızda asistanımız hangi işlerin başlayamayacağını belirler. Malzemesi hazır diğer siparişlerin öne alınıp alınamayacağını değerlendirir."]],
    related: ["yapay-zeka-ile-satin-alma","is-akisi"],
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
    heading: "Yapay Zeka Danışmanlığı",
    seoTitle: "KOBİ’ler İçin Yapay Zeka Danışmanlığı",
    description: "İşletmenizde hangi işleri yapay zeka asistanlarımıza bırakabileceğinizi belirleyelim. İş süreçlerinizi inceleyerek size özel bir yol haritası hazırlayalım.",
    labels: ["İş yükü analizi","Veri incelemesi","Öncelikler ve onaylar","Çalışma planı"],
    how: "KOBİ’ler için yapay zeka danışmanlığı nasıl başlar?",
    process: "İlk görüşmede ekibinizden yakın zamanda tamamladığı bir işi adım adım anlatmasını isteriz. Hangi bilgilerin nereden geldiğini, ne kadar bekleme yaşandığını ve kimlerin karar verdiğini inceleriz. Bir görevin ne sıklıkta tekrarlandığını ve sonucun nasıl kontrol edildiğini öğreniriz. Bu bilgilerle asistanlarımızın üstlenebileceği adımları seçeriz.",
    who: "Görüşme sonunda nasıl bir plan ortaya çıkar?",
    audience: "Satış, satın alma veya üretimde hangi işle başlayacağına karar vermekte zorlanan yöneticiler için seçenekleri karşılaştırırız. Her seçenek için gerekli verileri, ekipte sorumluluk alacak kişileri ve beklenen çıktıyı belirleriz. İlk uygulamanın sonucunu değerlendirmek için teklif hazırlama süresi veya geciken iş sayısı gibi bir ölçüt seçeriz.",
    exampleTitle: "Teklif hazırlamak neden uzun sürüyor?",
    example: "Satış ekibiniz teklif başına bir saat harcıyor olabilir. Örnek talepleri incelerken bu sürenin büyük bölümünün güncel maliyetleri farklı tablolardan toplamaya gittiğini görebiliriz. Önce hangi fiyat listesinin geçerli olduğunu netleştiririz. Ardından asistanımızın hazırladığı örnek teklifleri ekibinizin mevcut çalışmasıyla karşılaştırırız. Hazırlık süresini ve düzeltme gerektiren kalemleri birlikte değerlendiririz.",
    faq: [["İlk görüşmeye nasıl hazırlanmalıyız?","Zaman alan bir işi ve bu iş sonunda elde etmek istediğiniz sonucu seçin. Hassas bilgileri çıkarılmış örnek bir belge, süreci anlatmanızı kolaylaştırabilir."],["Teknik bir ekibimiz olması gerekiyor mu?","İlk değerlendirmeye günlük işi yapan çalışanlarınızla başlayabiliriz. Veri erişimi veya entegrasyon gündeme geldiğinde ilgili teknik sorumluları belirleriz."],["Aynı anda kaç süreç ele almalıyız?","Önceliği sık tekrarlanan, verisi erişilebilir ve sonucu kolay kontrol edilebilen bir göreve vermeyi öneririz. İlk sonuçlara göre diğer görevlerin sırasını belirleyebiliriz."]],
    related: ["agentic-ai-otonom-yapay-zeka-ekipleri","agentic-ai-teklif-asistani"],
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
