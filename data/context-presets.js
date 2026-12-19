(function (root) {
  "use strict";

  // Curated cultural, aesthetic, gaming, fashion, and idiom context entries
  // where literal dictionary translation misses the real-world meaning.
  var PRESETS = {
    "harvest witch": {
      translation: "Hasat cadısı (Sonbahar / hasat temalı cadı estetiği)",
      categories: ["Estetik", "Moda / Oyun", "Sonbahar"],
      contextTr: "Düz çevirisi 'hasat cadısı' olsa da günlük kullanımda ve Dress to Impress gibi stil oyunlarında sonbahar hasat mevsiminden ilham alan sıcak, rustik bir cadı estetiğini anlatır. Koyu turuncu, yanık kahve, bordo ve hardal tonları; örgü şallar, uzun pelerinler, sivri cadı şapkası, balkabağı, kuru yaprak, buğday başağı ve ahşap/doğal aksesuarlar bu stilin temel parçalarıdır.",
      visualCues: [
        "Sonbahar renkleri (turuncu, bordo, toprak, hardal)",
        "Sivri cadı şapkası & uzun pelerin / örgü katmanlar",
        "Balkabağı, kuru yaprak, buğday başağı, fener",
        "Korkutucudan çok sıcak, mistik ve rustik hava"
      ],
      palette: ["#C85A17", "#6E1D2A", "#4A3525", "#D49B38", "#2E3A28"],
      examples: [
        { en: "For the 'harvest witch' theme, pair a burnt-orange cloak with a wide witch hat and autumn leaves.", tr: "'Harvest witch' teması için yanık turuncu bir pelerini geniş cadı şapkası ve sonbahar yapraklarıyla kombinle." },
        { en: "Her harvest witch outfit felt cozy and earthy rather than scary.", tr: "Onun hasat cadısı kombini korkutucudan çok sıcak ve toprak tonlu bir hava veriyordu." }
      ],
      related: ["cottagecore", "autumn aesthetic", "cozy spooky", "witchy", "rustic"],
      imageQueries: ["pumpkin harvest autumn", "witch hat halloween", "autumn leaves lantern"]
    },
    "cottagecore": {
      translation: "Kır evi estetiği / kırsal romantik yaşam tarzı",
      categories: ["Estetik", "Moda", "Kültür"],
      contextTr: "Şehir karmaşasından uzak, sakin bir köy/kır evinde yaşama fikrini romantikleştiren görsel ve yaşam tarzı akımıdır. Çiçek desenli uzun elbiseler, keten kumaşlar, hasır sepetler, taze ekmek, kır çiçekleri ve pastel/doğal tonlar öne çıkar.",
      visualCues: [
        "Çiçek desenli uçuşan elbiseler & dantel yakalar",
        "Hasır sepet, kır çiçekleri, çay fincanı",
        "Krem, adaçayı yeşili, pastel sarı, toprak tonları",
        "Taş kır evi, orman ve bahçe atmosferi"
      ],
      palette: ["#F2E8D5", "#8FA68E", "#C99A6B", "#D9A7A0", "#5C4938"],
      examples: [
        { en: "She decorated her room in a soft cottagecore style with dried flowers and linen curtains.", tr: "Odasını kurutulmuş çiçekler ve keten perdelerle yumuşak bir kır evi estetiğinde dekore etti." }
      ],
      related: ["harvest witch", "rustic", "vintage", "pastoral", "soft aesthetic"],
      imageQueries: ["english cottage garden flowers", "wicker basket wildflowers", "meadow cottage"]
    },
    "dark academia": {
      translation: "Karanlık akademi estetiği",
      categories: ["Estetik", "Moda", "Edebiyat"],
      contextTr: "Klasik edebiyat, eski kütüphaneler, gotik üniversite mimarisi, felsefe ve sonbahar atmosferinden beslenen estetik akımdır. Tüvit ceketler, boğazlı kazaklar, kareli etek/pantolonlar, kahverengi-siyah-bej palet, eski kitaplar ve mum ışığıyla özdeşleşir.",
      visualCues: [
        "Tüvit blazer, ekose, boğazlı kazak, loafer",
        "Eski ciltli kitaplar, kütüphane, daktilo, kahve",
        "Koyu kahve, koyu yeşil, krem, antrasit"
      ],
      palette: ["#2B211B", "#5E4332", "#C8B89D", "#2D3B32", "#161412"],
      examples: [
        { en: "Oxford libraries and tweed coats are classic dark academia staples.", tr: "Oxford kütüphaneleri ve tüvit paltolar klasik dark academia ögeleridir." }
      ],
      related: ["old money", "gothic", "vintage", "classic"],
      imageQueries: ["historic library wooden shelves", "gothic university oxford autumn", "old books desk candle"]
    },
    "y2k": {
      translation: "2000'ler başı (Milennium) stili",
      categories: ["Moda", "Estetik", "Pop Kültür"],
      contextTr: "'Year 2000' kısaltmasıdır. 1990'ların sonu ile 2000'lerin başındaki fütüristik pop kültür ve moda tarzını anlatır. Metalik gümüşler, parlak pembe, düşük bel kotlar, kelebek tokalar, kalın tabanlı ayakkabılar ve retro-dijital grafikler tipiktir.",
      visualCues: [
        "Metalik gümüş, neon pembe, buz mavisi",
        "Düşük bel pantolon, mini etek, renkli güneş gözlüğü",
        "Kelebek aksesuarlar, kapaklı telefon, CD parlaklığı"
      ],
      palette: ["#FF5DB1", "#8CE0FF", "#C8CDD6", "#7D4BFF", "#191B24"],
      examples: [
        { en: "Metallic sunglasses and butterfly clips instantly give a Y2K vibe.", tr: "Metalik güneş gözlükleri ve kelebek tokalar anında 2000'ler havası verir." }
      ],
      related: ["cyberpunk", "retro", "streetwear", "nostalgia"],
      imageQueries: ["flip phone 2000s", "compact disc hologram", "y2k aesthetic"]
    },
    "old money": {
      translation: "Köklü zenginlik / sade lüks stili",
      categories: ["Moda", "Kültür", "Estetik"],
      contextTr: "Düz çevirisi 'eski para' olsa da nesillerdir varlıklı ailelerin gösterişsiz, logosuz ve zamansız giyim tarzını ifade eder. Büyük marka logoları yerine kaliteli kesim, kaşmir kazak, keten gömlek, inci takı, lacivert-bej-beyaz renkler kullanılır.",
      visualCues: [
        "Logosuz sade lüks, kusursuz kesim",
        "Krem, lacivert, haki, camel ve beyaz palet",
        "Omuza atılan triko, polo yaka, saat, klasik gözlük"
      ],
      palette: ["#1B2A41", "#E9E2D0", "#9E825C", "#2F4538", "#F7F5F0"],
      examples: [
        { en: "The old money look avoids loud logos and focuses on tailored neutrals.", tr: "Old money tarzı büyük logolardan kaçınır ve iyi kesimli nötr tonlara odaklanır." }
      ],
      related: ["dark academia", "classic", "preppy", "quiet luxury"],
      imageQueries: ["classic blazer beige menswear", "luxury yacht riviera", "tennis court vintage"]
    },
    "coquette": {
      translation: "Fiyonklu, romantik ve feminen estetik",
      categories: ["Moda", "Estetik"],
      contextTr: "Kelime anlamı 'cilveli' olsa da güncel moda ve oyun temalarında pastel pembe, dantel, saten kurdele/fiyonk, inci, bale ayakkabısı ve yumuşak romantik detaylara dayanan zarif bir giyim tarzını tanımlar.",
      visualCues: [
        "Saten fiyonklar, kurdeleler, dantel ve inciler",
        "Pudra pembe, krem, beyaz ve kırmızı kiraz vurgusu",
        "Bale babetleri, pileli etek, yumuşak makyaj"
      ],
      palette: ["#F4C6D7", "#FFF7F9", "#D97B93", "#E8D5B7", "#A62639"],
      examples: [
        { en: "She added pink satin bows to match the coquette dress code.", tr: "Coquette kıyafet temasına uymak için pembe saten fiyonklar ekledi." }
      ],
      related: ["cottagecore", "romantic", "ballet", "vintage"],
      imageQueries: ["pink satin ribbon bow", "ballet pointe shoes", "pearl necklace vintage"]
    },
    "cyberpunk": {
      translation: "Siberpunk (Yüksek teknoloji, karanlık gelecek estetiği)",
      categories: ["Bilim Kurgu", "Oyun", "Estetik"],
      contextTr: "'High tech, low life' (yüksek teknoloji, karanlık/kaotik şehir hayatı) temalı bilim kurgu ve görsel stildir. Yağmurlu gece sokakları, neon mavi/pembe tabelalar, sibernetik protezler, deri ceketler ve fütüristik gözlükler öne çıkar.",
      visualCues: [
        "Neon pembe, camgöbeği, elektrik moru ve siyah",
        "Yağmurlu gece metropolü & hologram tabelalar",
        "Teknik ceketler (techwear), fütüristik vizör gözlük"
      ],
      palette: ["#0D0F1A", "#00E5FF", "#FF2A85", "#9B51E0", "#FCEE09"],
      examples: [
        { en: "Neon-lit rainy alleys are the signature look of cyberpunk cities.", tr: "Neon ışıklı yağmurlu ara sokaklar siberpunk şehirlerinin imza görüntüsüdür." }
      ],
      related: ["y2k", "steampunk", "sci-fi", "neon"],
      imageQueries: ["tokyo neon night rain", "shinjuku neon street", "hong kong neon night"]
    },
    "steampunk": {
      translation: "Buhar çağı bilim kurgu estetiği",
      categories: ["Estetik", "Moda", "Bilim Kurgu"],
      contextTr: "19. yüzyıl Viktorya dönemi kıyafetleri ile buharlı makineler, pirinç dişliler ve retro icatları birleştiren tasarım stilidir. Kahverengi deri, pirinç gözlükler (goggles), korse, cep saati ve silindir şapka en belirgin ögelerdir.",
      visualCues: [
        "Pirinç dişliler, bakır borular, pilot/kaynak gözlüğü",
        "Viktorya dönemi palto, korse, deri kemer, cep saati",
        "Bakır, eskitilmiş altın, koyu kahverengi, bordo"
      ],
      palette: ["#8C5A2B", "#C99A3B", "#3B2618", "#5C2018", "#6E7370"],
      examples: [
        { en: "Brass goggles and a leather corset immediately signal steampunk.", tr: "Pirinç gözlükler ve deri korse anında steampunk tarzını belli eder." }
      ],
      related: ["cyberpunk", "dark academia", "victorian", "gothic"],
      imageQueries: ["steampunk goggles brass", "pocket watch clockwork", "steam locomotive brass"]
    },
    "break a leg": {
      translation: "Bol şans! (Deyim — 'bacağını kır' değil)",
      categories: ["Deyim", "Günlük İngilizce"],
      contextTr: "Kelimesi kelimesine 'bacağını kır' gibi görünse de tiyatro kökenli çok yaygın bir iyi şans dileğidir. Sahneye çıkmadan, sunum yapmadan veya sınava girmeden önce doğrudan 'good luck' demenin uğursuzluk getireceğine dair eski tiyatro inancından doğmuştur.",
      visualCues: [
        "Tiyatro sahnesi, kulis, alkış ve performans öncesi destek",
        "Olumlu ve samimi iyi şans temennisi"
      ],
      palette: ["#D92632", "#E6B84C", "#1E2129", "#E8E6E1"],
      examples: [
        { en: "You've practiced for weeks — go out there and break a leg!", tr: "Haftalardır çalıştın — çık oraya ve harika bir iş çıkar (bol şans)!" }
      ],
      related: ["good luck", "fingers crossed", "idiom"],
      imageQueries: ["theater stage curtain spotlight", "theatre auditorium"]
    },
    "cold turkey": {
      translation: "Aniden ve tamamen bırakmak (alışkanlık)",
      categories: ["Deyim", "Günlük İngilizce"],
      contextTr: "'Soğuk hindi' anlamında değil; sigara, kafein, sosyal medya veya şeker gibi bir alışkanlığı azaltarak değil, bir anda tamamen kesmek anlamında kullanılan deyimdir. Genellikle 'quit cold turkey' kalıbıyla geçer.",
      visualCues: [
        "Bir alışkanlığı kademeli değil tek seferde sıfırlamak",
        "Genellikle 'quit / stop' fiilleriyle birlikte kullanılır"
      ],
      palette: ["#38C172", "#1E2129", "#A6A9B3", "#E8E6E1"],
      examples: [
        { en: "He decided to quit sugar cold turkey on Monday.", tr: "Pazartesi günü şekeri bir anda tamamen bırakmaya karar verdi." }
      ],
      related: ["quit", "cut back", "habit", "burnout"],
      imageQueries: ["calendar fresh start", "no smoking sign"]
    },
    "piece of cake": {
      translation: "Çocuk oyuncağı / çok kolay",
      categories: ["Deyim", "Günlük İngilizce"],
      contextTr: "'Bir dilim pasta' değil; bir işin, sınavın veya görevin zahmetsizce yapılabilecek kadar kolay olduğunu anlatan gündelik İngilizce deyimidir.",
      visualCues: [
        "Zahmetsiz, çok kolay bir görev veya sınav",
        "Türkçedeki 'çocuk oyuncağı / çerez gibi' karşılığı"
      ],
      palette: ["#F4C6D7", "#D49B38", "#38C172", "#E8E6E1"],
      examples: [
        { en: "After practicing every day, the speaking test was a piece of cake.", tr: "Her gün pratik yaptıktan sonra konuşma sınavı çocuk oyuncağı gibiydi." }
      ],
      related: ["easy", "effortless", "idiom"],
      imageQueries: ["slice of cake", "birthday cake slice"]
    },
    "under the weather": {
      translation: "Keyifsiz, biraz kırgın / hafif hasta hissetmek",
      categories: ["Deyim", "Sağlık", "Günlük İngilizce"],
      contextTr: "'Havanın altında' değil; kendini hafif hasta, halsiz veya üşütmüş hissetmek anlamında kullanılan nazik bir İngilizce deyimdir. Eski denizcilerin kötü havada güverte altına inmesinden türemiştir.",
      visualCues: [
        "Hafif soğuk algınlığı, yorgunluk, sıcak çay & battaniye",
        "Ciddi hastalıktan çok 'biraz kırgınım' tonu taşır"
      ],
      palette: ["#64748B", "#94A3B8", "#38BDF8", "#1E2129"],
      examples: [
        { en: "I'm feeling a bit under the weather today, so I'll work from home.", tr: "Bugün kendimi biraz kırgın hissediyorum, o yüzden evden çalışacağım." }
      ],
      related: ["sick", "unwell", "burnout"],
      imageQueries: ["rainy window tea", "storm clouds sky"]
    },
    "red flag": {
      translation: "Tehlike işareti / uzak durulması gereken uyarı sinyali",
      categories: ["Günlük İngilizce", "İlişki / İş"],
      contextTr: "Sadece 'kırmızı bayrak' değil; bir kişide, iş ilanında, sözleşmede veya ilişkide ileride sorun çıkacağını gösteren erken uyarı işaretini anlatır. Zıttı 'green flag' (güven veren olumlu işaret) olarak kullanılır.",
      visualCues: [
        "Uyarı sinyali, şüphe uyandıran davranış veya detay",
        "İlişkilerde, iş mülakatlarında ve sosyal medyada sık geçer"
      ],
      palette: ["#D92632", "#FF646E", "#1E2129", "#E8E6E1"],
      examples: [
        { en: "Refusing to share the salary range is a huge red flag during interviews.", tr: "Mülakatlarda maaş aralığını paylaşmayı reddetmek büyük bir uyarı işaretidir." }
      ],
      related: ["green flag", "warning sign", "ghosting"],
      imageQueries: ["red flag beach warning", "warning triangle sign"]
    },
    "green flag": {
      translation: "Güven veren olumlu işaret",
      categories: ["Günlük İngilizce", "İlişki / İş"],
      contextTr: "Bir kişide, arkadaşlıkta veya çalışma ortamında sağlıklı, dürüst ve güvenilir olduğunu gösteren olumlu ipucu anlamına gelir ('red flag'in tam zıttı).",
      visualCues: [
        "Sağlıklı iletişim, saygı, şeffaflık gibi pozitif sinyaller"
      ],
      palette: ["#38C172", "#6EE7A0", "#1E2129", "#E8E6E1"],
      examples: [
        { en: "Remembering small details you mentioned is such a green flag.", tr: "Bahsettiğin küçük detayları hatırlaması çok güzel bir olumlu işaret." }
      ],
      related: ["red flag", "healthy", "trustworthy"],
      imageQueries: ["green flag racing", "green leaf morning"]
    },
    "ghosting": {
      translation: "Bir anda iletişim kesip ortadan kaybolmak",
      categories: ["Modern İngilizce", "Sosyal Medya"],
      contextTr: "'Hayaletleşmek' kelimesinden gelir; birine açıklama yapmadan mesajlarına yanıt vermeyi tamamen kesip iletişimi aniden bitirmek anlamına gelir. Hem arkadaşlık/ilişkilerde hem de iş başvurularında sık kullanılır.",
      visualCues: [
        "Okunup cevapsız bırakılan mesajlar, ani sessizlik"
      ],
      palette: ["#94A3B8", "#475569", "#1E2129", "#E8E6E1"],
      examples: [
        { en: "The company ghosted me after the final interview.", tr: "Şirket son mülakattan sonra bana hiçbir dönüş yapmadan ortadan kayboldu." }
      ],
      related: ["red flag", "ignore", "slang"],
      imageQueries: ["smartphone night screen", "silhouette fog forest"]
    },
    "touch grass": {
      translation: "Biraz ekrandan kalkıp dışarı çık / gerçek dünyaya dön",
      categories: ["İnternet Kültürü", "Oyun / Argo"],
      contextTr: "'Çime dokun' gibi çevrilse de internet ve oyun kültüründe bilgisayar/telefon başında gereğinden fazla vakit geçiren veya internetteki küçük bir olayı abartan kişiye şakayla veya eleştirel biçimde 'biraz hava al, gerçek hayata dön' demek için kullanılır.",
      visualCues: [
        "Ekrandan uzaklaşmak, parkta yürümek, gerçek dünya molası"
      ],
      palette: ["#38C172", "#4D7C0F", "#84CC16", "#E8E6E1"],
      examples: [
        { en: "You've been arguing in the comments for three hours — go touch grass.", tr: "Üç saattir yorumlarda tartışıyorsun — biraz kalk dışarı çık hava al." }
      ],
      related: ["burnout", "unplug", "slang"],
      imageQueries: ["green grass sunlight park", "park path trees"]
    },
    "burnout": {
      translation: "Tükenmişlik (yoğun stres kaynaklı zihinsel/fiziksel bitkinlik)",
      categories: ["İş / Eğitim", "Psikoloji"],
      contextTr: "Sadece 'yanmak' değil; uzun süre dinlenmeden aşırı çalışma veya sürekli baskı sonucu ortaya çıkan derin yorgunluk, isteksizlik ve verim düşüşü durumunu anlatır.",
      visualCues: [
        "Gece geç saat çalışma masası, boş pil, odak kaybı"
      ],
      palette: ["#F25C54", "#F59E0B", "#334155", "#1E2129"],
      examples: [
        { en: "Studying without breaks all semester can quickly lead to burnout.", tr: "Tüm dönem mola vermeden çalışmak hızla tükenmişliğe yol açabilir." }
      ],
      related: ["procrastinate", "under the weather", "stress"],
      imageQueries: ["burnt matchstick", "desk laptop night coffee"]
    },
    "serendipity": {
      translation: "Hoş tesadüf / aramadan güzel bir şey bulma şansı",
      categories: ["Kelime", "Kültür"],
      contextTr: "Planlamadan, tamamen şans eseri çok güzel, değerli veya beklenmedik şekilde iyi bir şeyle karşılaşma durumunu anlatan zarif bir İngilizce kelimedir. Tek kelimelik tam Türkçe karşılığı yoktur; 'tatlı tesadüf' diye özetlenir.",
      visualCues: [
        "Beklenmedik güzel karşılaşma, şanslı keşif anı"
      ],
      palette: ["#EAB308", "#F472B6", "#38BDF8", "#1E2129"],
      examples: [
        { en: "Finding that tiny bookstore in the rain was pure serendipity.", tr: "Yağmurda o küçücük kitapçıyı bulmak tam bir hoş tesadüftü." }
      ],
      related: ["coincidence", "discovery", "plot twist"],
      imageQueries: ["four leaf clover", "old bookstore london"]
    },
    "procrastinate": {
      translation: "Ertelemek (yapılması gereken işi sürekli sonraya atmak)",
      categories: ["Günlük İngilizce", "Çalışma"],
      contextTr: "Sadece bir randevuyu ileri tarihe almak değil; özellikle sıkıcı veya zor gelen bir görevi (ödev, proje, ders) bile bile oyalanarak son dakikaya bırakma alışkanlığını ifade eder.",
      visualCues: [
        "Açık duran ödev/ekran, saat ilerlerken telefona dalmak"
      ],
      palette: ["#F59E0B", "#EF4444", "#475569", "#E8E6E1"],
      examples: [
        { en: "I always procrastinate by cleaning my desk before an exam.", tr: "Sınavdan önce her zaman masamı toplayarak dersi ertelerim." }
      ],
      related: ["burnout", "delay", "focus"],
      imageQueries: ["hourglass desk", "alarm clock desk coffee"]
    },
    "plot twist": {
      translation: "Beklenmedik hikâye kırılması / ters köşe",
      categories: ["Sinema / Kitap", "Günlük İngilizce"],
      contextTr: "Film, dizi, kitap veya gerçek hayattaki bir olayda herkesin beklediğinin tam tersi bir gelişmeyle gidişatın aniden değişmesini anlatır.",
      visualCues: [
        "Ters köşe gelişme, sürpriz final, beklenmedik yön değişimi"
      ],
      palette: ["#D92632", "#A855F7", "#1E2129", "#E8E6E1"],
      examples: [
        { en: "Plot twist: the quiet intern was the company founder's daughter.", tr: "Ters köşe: Sessiz stajyer meğer şirket kurucusunun kızıymış." }
      ],
      related: ["serendipity", "surprise", "spoiler"],
      imageQueries: ["film reel cinema", "labyrinth maze aerial"]
    }
  };

  root.EngliStudyContextPresets = PRESETS;
})(typeof window !== "undefined" ? window : globalThis);
