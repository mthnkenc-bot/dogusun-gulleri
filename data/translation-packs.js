(function (root) {
  "use strict";

  root.EngliStudyLearning = root.EngliStudyLearning || {};
  root.EngliStudyLearning.translation = {
    A1: [
      {
        id: "tr-a1-01",
        level: "A1",
        direction: "tr-en",
        source: "Her sabah kahve içerim.",
        model: "I drink coffee every morning.",
        accepted: [
          "I drink coffee every morning.",
          "I have coffee every morning.",
          "Every morning I drink coffee."
        ],
        keyTokens: ["drink|have", "coffee", "every", "morning"],
        wordBank: ["I", "drink", "coffee", "every", "morning", "yesterday", "drinks"],
        grammarNote: "Geniş zamanda (Present Simple) düzenli alışkanlıklar için özne 'I' ile fiil yalın (V1) kullanılır."
      },
      {
        id: "tr-a1-02",
        level: "A1",
        direction: "tr-en",
        source: "Kardeşim İstanbul'da yaşıyor.",
        model: "My sibling lives in Istanbul.",
        accepted: [
          "My sibling lives in Istanbul.",
          "My brother lives in Istanbul.",
          "My sister lives in Istanbul."
        ],
        keyTokens: ["my", "sibling|brother|sister", "lives", "in", "istanbul"],
        wordBank: ["My", "sibling", "lives", "in", "Istanbul", "live", "at"],
        grammarNote: "Geniş zamanda üçüncü tekil şahıs (he/she/it) için fiile '-s' takısı eklenir: 'live → lives'."
      },
      {
        id: "tr-a1-03",
        level: "A1",
        direction: "tr-en",
        source: "Ben İngilizce konuşamıyorum.",
        model: "I cannot speak English.",
        accepted: [
          "I cannot speak English.",
          "I can't speak English.",
          "I can not speak English."
        ],
        keyTokens: ["i", "cannot|can not", "speak", "english"],
        wordBank: ["I", "cannot", "speak", "English", "don't", "speaks"],
        grammarNote: "Yetenek bildiren 'can' kipinin olumsuzu 'cannot / can't' şeklindedir ve ardından fiil yalın (V1) gelir."
      },
      {
        id: "tr-a1-04",
        level: "A1",
        direction: "tr-en",
        source: "Masada iki kitap var.",
        model: "There are two books on the table.",
        accepted: [
          "There are two books on the table.",
          "There are two books on the desk.",
          "Two books are on the table."
        ],
        keyTokens: ["two", "books", "on", "table|desk"],
        wordBank: ["There", "are", "two", "books", "on", "the", "table", "is", "in"],
        grammarNote: "Çoğul isimlerin varlığını bildirirken 'There is' yerine 'There are' kullanılır; yüzey üzeri için 'on' edatı gelir."
      },
      {
        id: "tr-a1-05",
        level: "A1",
        direction: "tr-en",
        source: "Bugün hava çok güzel.",
        model: "The weather is very nice today.",
        accepted: [
          "The weather is very nice today.",
          "Today the weather is very nice.",
          "The weather is really nice today.",
          "It is very nice today."
        ],
        keyTokens: ["weather|it", "is", "very|really", "nice|good|lovely", "today"],
        wordBank: ["The", "weather", "is", "very", "nice", "today", "are", "yesterday"],
        grammarNote: "Hava durumunu anlatırken tekil özne 'the weather' (veya 'it') ile 'is' fiili kullanılır."
      },
      {
        id: "tr-a1-06",
        level: "A1",
        direction: "tr-en",
        source: "Ben müzik dinlemeyi seviyorum.",
        model: "I like listening to music.",
        accepted: [
          "I like listening to music.",
          "I love listening to music.",
          "I enjoy listening to music."
        ],
        keyTokens: ["like|love|enjoy", "listening", "to", "music"],
        wordBank: ["I", "like", "listening", "to", "music", "listen", "for"],
        grammarNote: "'Like/love/enjoy' sonrasında fiil '-ing' alır; 'listen' fiili ise nesnesiyle daima 'to' edatıyla kullanılır."
      },
      {
        id: "tr-a1-07",
        level: "A1",
        direction: "tr-en",
        source: "Sen nereden geliyorsun?",
        model: "Where are you from?",
        accepted: [
          "Where are you from?",
          "Where do you come from?"
        ],
        keyTokens: ["where", "you", "from"],
        wordBank: ["Where", "are", "you", "from", "is", "to"],
        grammarNote: "Memleket veya köken sorarken en yaygın kalıp 'Where are you from?' veya 'Where do you come from?' olur."
      },
      {
        id: "tr-a1-08",
        level: "A1",
        direction: "tr-en",
        source: "Hesabı alabilir miyim lütfen?",
        model: "Can I have the bill, please?",
        accepted: [
          "Can I have the bill, please?",
          "Can I have the check, please?",
          "Could I have the bill, please?"
        ],
        keyTokens: ["can|could", "have", "bill|check", "please"],
        wordBank: ["Can", "I", "have", "the", "bill", "please", "menu", "take"],
        grammarNote: "Restoranda nazik bir istek için 'Can/Could I have ... please?' kalıbı kullanılır. 'Bill' İngiliz, 'check' Amerikan İngilizcesidir."
      },
      {
        id: "tr-a1-09",
        level: "A1",
        direction: "en-tr",
        source: "I am a student at a small university.",
        model: "Ben küçük bir üniversitede öğrenciyim.",
        accepted: [
          "Ben küçük bir üniversitede öğrenciyim.",
          "Küçük bir üniversitede öğrenciyim.",
          "Küçük bir üniversitede okuyan bir öğrenciyim."
        ],
        keyTokens: ["küçük", "üniversitede", "öğrenciyim"],
        wordBank: ["Ben", "küçük", "bir", "üniversitede", "öğrenciyim", "büyük", "öğretmenim"],
        grammarNote: "Türkçede 'Ben' öznesi yüklem ekinden ('-yim') anlaşıldığı için çoğu zaman düşürülebilir."
      },
      {
        id: "tr-a1-10",
        level: "A1",
        direction: "en-tr",
        source: "She goes to work by bus.",
        model: "O işe otobüsle gider.",
        accepted: [
          "O işe otobüsle gider.",
          "İşe otobüsle gider.",
          "O işe otobüsle gidiyor.",
          "İşe otobüsle gidiyor."
        ],
        keyTokens: ["işe", "otobüsle", "gider|gidiyor"],
        wordBank: ["O", "işe", "otobüsle", "gider", "trenle", "okuldan"],
        grammarNote: "Ulaşım araçlarını anlatırken İngilizcede 'by + araç' kullanılır; Türkçede '-le/-la' ekiyle karşılanır."
      },
      {
        id: "tr-a1-11",
        level: "A1",
        direction: "en-tr",
        source: "We do not have enough time.",
        model: "Yeterli zamanımız yok.",
        accepted: [
          "Yeterli zamanımız yok.",
          "Bizim yeterli zamanımız yok.",
          "Yeterince vaktimiz yok.",
          "Yeterli vaktimiz yok."
        ],
        keyTokens: ["yeterli|yeterince", "zamanımız|vaktimiz", "yok"],
        wordBank: ["Yeterli", "zamanımız", "yok", "var", "çok"],
        grammarNote: "'Don't have' sahiplik olumsuzluğu Türkçede genellikle 'yok' yapısıyla ve iyelik ekiyle ('zamanımız') çevrilir."
      },
      {
        id: "tr-a1-12",
        level: "A1",
        direction: "en-tr",
        source: "Is there a pharmacy near here?",
        model: "Buraya yakın bir eczane var mı?",
        accepted: [
          "Buraya yakın bir eczane var mı?",
          "Buralarda bir eczane var mı?",
          "Yakınlarda bir eczane var mı?",
          "Buraya yakın eczane var mı?"
        ],
        keyTokens: ["yakın|yakınlarda|buralarda", "eczane", "var", "mı"],
        wordBank: ["Buraya", "yakın", "bir", "eczane", "var", "mı", "hastane", "uzak"],
        grammarNote: "İngilizcede 'Is there ...?' soru yapısı Türkçeye '... var mı?' şeklinde çevrilir."
      },
      {
        id: "tr-a1-13",
        level: "A1",
        direction: "en-tr",
        source: "My favorite color is dark blue.",
        model: "En sevdiğim renk koyu mavi.",
        accepted: [
          "En sevdiğim renk koyu mavi.",
          "Benim en sevdiğim renk koyu mavidir.",
          "Favori rengim koyu mavi.",
          "En sevdiğim renk koyu mavidir."
        ],
        keyTokens: ["sevdiğim|favori", "renk|rengim", "koyu", "mavi|mavidir"],
        wordBank: ["En", "sevdiğim", "renk", "koyu", "mavi", "açık", "yeşil"],
        grammarNote: "'Favorite' sıfatı Türkçede 'en sevdiğim' veya 'favori' şeklinde doğal olarak karşılanır."
      },
      {
        id: "tr-a1-14",
        level: "A1",
        direction: "en-tr",
        source: "They are watching a film right now.",
        model: "Şu anda bir film izliyorlar.",
        accepted: [
          "Şu anda bir film izliyorlar.",
          "Onlar şu anda bir film izliyorlar.",
          "Şu an film izliyorlar.",
          "Şu anda film izliyorlar."
        ],
        keyTokens: ["şu", "anda|an", "film", "izliyorlar"],
        wordBank: ["Şu", "anda", "bir", "film", "izliyorlar", "izlediler", "yarın"],
        grammarNote: "'Be + V-ing' (Present Continuous) konuşma anında süren eylemi gösterir ve Türkçede '-yor' ekiyle çevrilir."
      },
      {
        id: "tr-a1-15",
        level: "A1",
        direction: "en-tr",
        source: "Please open the window, it is hot.",
        model: "Lütfen pencereyi aç, içerisi sıcak.",
        accepted: [
          "Lütfen pencereyi aç, içerisi sıcak.",
          "Lütfen pencereyi aç, hava sıcak.",
          "Lütfen pencereyi açın, sıcak oldu.",
          "Lütfen pencereyi aç, burası sıcak."
        ],
        keyTokens: ["lütfen", "pencereyi", "aç|açın", "sıcak"],
        wordBank: ["Lütfen", "pencereyi", "aç", "içerisi", "sıcak", "kapat", "soğuk"],
        grammarNote: "Emir cümlelerinde İngilizce 'open' fiili Türkçede hitap biçimine göre 'aç' veya 'açın' olarak çevrilebilir."
      },
      {
        id: "tr-a1-16",
        level: "A1",
        direction: "en-tr",
        source: "I usually wake up at seven o'clock.",
        model: "Genellikle saat yedide uyanırım.",
        accepted: [
          "Genellikle saat yedide uyanırım.",
          "Ben genellikle saat yedide uyanırım.",
          "Genelde saat yedide kalkarım.",
          "Genellikle yedide uyanırım."
        ],
        keyTokens: ["genellikle|genelde", "yedide", "uyanırım|kalkarım"],
        wordBank: ["Genellikle", "saat", "yedide", "uyanırım", "sekizde", "uyurum"],
        grammarNote: "'Usually' sıklık zarfı İngilizcede fiilden önce gelir; saatlerle 'at' edatı Türkçede bulunma eki '-de/-da' olur."
      }
    ],
    A2: [
      {
        id: "tr-a2-01",
        level: "A2",
        direction: "tr-en",
        source: "Dün arkadaşlarımla sinemaya gittim.",
        model: "I went to the cinema with my friends yesterday.",
        accepted: [
          "I went to the cinema with my friends yesterday.",
          "Yesterday I went to the cinema with my friends.",
          "I went to the movies with my friends yesterday."
        ],
        keyTokens: ["went", "cinema|movies", "friends", "yesterday"],
        wordBank: ["I", "went", "to", "the", "cinema", "with", "my", "friends", "yesterday", "go", "tomorrow"],
        grammarNote: "Geçmiş zamanda (Past Simple) 'go' düzensiz bir fiildir ve ikinci hali 'went' olarak kullanılır."
      },
      {
        id: "tr-a2-02",
        level: "A2",
        direction: "tr-en",
        source: "Yarın erken kalkmam gerekiyor.",
        model: "I have to wake up early tomorrow.",
        accepted: [
          "I have to wake up early tomorrow.",
          "I need to wake up early tomorrow.",
          "I must wake up early tomorrow.",
          "I have to get up early tomorrow."
        ],
        keyTokens: ["have to|need to|must", "wake up|get up", "early", "tomorrow"],
        wordBank: ["I", "have", "to", "wake", "up", "early", "tomorrow", "late", "yesterday"],
        grammarNote: "Zorunluluk ve gereklilik anlatırken 'have to / need to / must + V1' kalıbı kullanılır."
      },
      {
        id: "tr-a2-03",
        level: "A2",
        direction: "tr-en",
        source: "Bu restoran diğerinden daha ucuz.",
        model: "This restaurant is cheaper than the other one.",
        accepted: [
          "This restaurant is cheaper than the other one.",
          "This restaurant is cheaper than the other."
        ],
        keyTokens: ["restaurant", "cheaper", "than", "other"],
        wordBank: ["This", "restaurant", "is", "cheaper", "than", "the", "other", "one", "cheapest", "more"],
        grammarNote: "Kısa sıfatların karşılaştırmasında '-er + than' kullanılır: 'cheap → cheaper than'."
      },
      {
        id: "tr-a2-04",
        level: "A2",
        direction: "tr-en",
        source: "Hafta sonu tatile gideceğiz.",
        model: "We are going on holiday this weekend.",
        accepted: [
          "We are going on holiday this weekend.",
          "We're going on holiday this weekend.",
          "We are going on vacation this weekend.",
          "We will go on holiday this weekend."
        ],
        keyTokens: ["we", "going|go", "holiday|vacation", "weekend"],
        wordBank: ["We", "are", "going", "on", "holiday", "this", "weekend", "went", "in"],
        grammarNote: "Önceden planlanmış yakın gelecek için şimdiki zaman (be going to / be V-ing) yaygın olarak tercih edilir."
      },
      {
        id: "tr-a2-05",
        level: "A2",
        direction: "tr-en",
        source: "Daha fazla su içmelisin.",
        model: "You should drink more water.",
        accepted: [
          "You should drink more water.",
          "You ought to drink more water."
        ],
        keyTokens: ["should|ought", "drink", "more", "water"],
        wordBank: ["You", "should", "drink", "more", "water", "less", "drank"],
        grammarNote: "Tavsiye verirken 'should + V1' kullanılır ve tüm öznelerde biçim değiştirmez."
      },
      {
        id: "tr-a2-06",
        level: "A2",
        direction: "tr-en",
        source: "Otobüsü kaçırdım çünkü geç uyandım.",
        model: "I missed the bus because I woke up late.",
        accepted: [
          "I missed the bus because I woke up late.",
          "I missed the bus because I got up late.",
          "Because I woke up late, I missed the bus."
        ],
        keyTokens: ["missed", "bus", "because", "woke|got", "late"],
        wordBank: ["I", "missed", "the", "bus", "because", "I", "woke", "up", "late", "so", "early"],
        grammarNote: "Neden bağlarken 'because' kullanılır; iki eylem de geçmişte tamamlandığı için 'missed' ve 'woke up' V2 hallerindedir."
      },
      {
        id: "tr-a2-07",
        level: "A2",
        direction: "tr-en",
        source: "Burada fotoğraf çekmek yasak.",
        model: "You must not take photos here.",
        accepted: [
          "You must not take photos here.",
          "You mustn't take photos here.",
          "Taking photos here is not allowed.",
          "You cannot take pictures here."
        ],
        keyTokens: ["photos|pictures", "here"],
        wordBank: ["You", "must", "not", "take", "photos", "here", "make", "there"],
        grammarNote: "'Fotoğraf çekmek' ifadesi İngilizcede 'make' değil 'take photos / take pictures' fiiliyle kurulur."
      },
      {
        id: "tr-a2-08",
        level: "A2",
        direction: "tr-en",
        source: "Çayda hiç şeker var mı?",
        model: "Is there any sugar in the tea?",
        accepted: [
          "Is there any sugar in the tea?",
          "Is there any sugar in your tea?"
        ],
        keyTokens: ["any", "sugar", "in", "tea"],
        wordBank: ["Is", "there", "any", "sugar", "in", "the", "tea", "many", "are"],
        grammarNote: "'Sugar' sayılamayan (uncountable) bir isim olduğu için tekil 'Is there' ve soru cümlelerinde 'any' ile kullanılır."
      },
      {
        id: "tr-a2-09",
        level: "A2",
        direction: "en-tr",
        source: "It started to rain while we were walking home.",
        model: "Eve yürürken yağmur yağmaya başladı.",
        accepted: [
          "Eve yürürken yağmur yağmaya başladı.",
          "Biz eve yürürken yağmur yağmaya başladı.",
          "Eve doğru yürürken yağmur başladı."
        ],
        keyTokens: ["eve", "yürürken", "yağmur", "başladı"],
        wordBank: ["Eve", "yürürken", "yağmur", "yağmaya", "başladı", "koşarken", "bitti"],
        grammarNote: "'While + was/were V-ing' geçmişte devam eden eylemi anlatır; Türkçede '-rken' ulaç ekiyle karşılanır."
      },
      {
        id: "tr-a2-10",
        level: "A2",
        direction: "en-tr",
        source: "I am going to buy a new laptop next month.",
        model: "Gelecek ay yeni bir dizüstü bilgisayar alacağım.",
        accepted: [
          "Gelecek ay yeni bir dizüstü bilgisayar alacağım.",
          "Önümüzdeki ay yeni bir laptop alacağım.",
          "Gelecek ay yeni bir laptop alacağım.",
          "Ben gelecek ay yeni bir dizüstü bilgisayar alacağım."
        ],
        keyTokens: ["gelecek|önümüzdeki", "ay", "yeni", "dizüstü|laptop", "alacağım"],
        wordBank: ["Gelecek", "ay", "yeni", "bir", "dizüstü", "bilgisayar", "alacağım", "eski", "aldım"],
        grammarNote: "'Be going to' planlanmış gelecek niyetini belirtir ve Türkçeye '-ecek/-acak' gelecek zaman ekiyle çevrilir."
      },
      {
        id: "tr-a2-11",
        level: "A2",
        direction: "en-tr",
        source: "She is the smartest person in our class.",
        model: "O sınıfımızdaki en zeki kişi.",
        accepted: [
          "O sınıfımızdaki en zeki kişi.",
          "Sınıfımızdaki en zeki kişi odur.",
          "O sınıfımızdaki en akıllı öğrenci.",
          "O bizim sınıfımızdaki en zeki insan."
        ],
        keyTokens: ["sınıfımızdaki", "en", "zeki|akıllı", "kişi|öğrenci|insan"],
        wordBank: ["O", "sınıfımızdaki", "en", "zeki", "kişi", "daha", "yavaş"],
        grammarNote: "Üstünlük derecesi (Superlative) 'the + -est' Türkçede 'en' kelimesiyle ifade edilir."
      },
      {
        id: "tr-a2-12",
        level: "A2",
        direction: "en-tr",
        source: "Could you speak a little more slowly?",
        model: "Biraz daha yavaş konuşabilir misiniz?",
        accepted: [
          "Biraz daha yavaş konuşabilir misiniz?",
          "Biraz daha yavaş konuşabilir misin?",
          "Birazcık daha yavaş konuşur musunuz?"
        ],
        keyTokens: ["biraz|birazcık", "daha", "yavaş", "konuşabilir|konuşur"],
        wordBank: ["Biraz", "daha", "yavaş", "konuşabilir", "misiniz", "hızlı", "yazabilir"],
        grammarNote: "'Could you ...?' nazik rica yapısıdır; 'slowly' zarfı Türkçede 'yavaş / yavaşça' olarak çevrilir."
      },
      {
        id: "tr-a2-13",
        level: "A2",
        direction: "en-tr",
        source: "There weren't many people at the concert last night.",
        model: "Dün gece konserde çok insan yoktu.",
        accepted: [
          "Dün gece konserde çok insan yoktu.",
          "Dün akşam konserde fazla insan yoktu.",
          "Dün gece konserde pek çok kişi yoktu.",
          "Dün gece konserde çok fazla kişi yoktu."
        ],
        keyTokens: ["dün", "gece|akşam", "konserde", "insan|kişi", "yoktu"],
        wordBank: ["Dün", "gece", "konserde", "çok", "insan", "yoktu", "vardı", "yarın"],
        grammarNote: "Sayılabilen çoğul isimlerle olumsuz cümlede 'many' kullanılır; 'weren't' geçmiş zaman olumsuz varlık bildirimidir."
      },
      {
        id: "tr-a2-14",
        level: "A2",
        direction: "en-tr",
        source: "We were tired, so we stayed at home.",
        model: "Yorgunduk, bu yüzden evde kaldık.",
        accepted: [
          "Yorgunduk, bu yüzden evde kaldık.",
          "Biz yorgunduk, bu yüzden evde kaldık.",
          "Yorgun olduğumuz için evde kaldık.",
          "Yorgunduk, o yüzden evde kaldık."
        ],
        keyTokens: ["yorgunduk|yorgun", "evde", "kaldık"],
        wordBank: ["Yorgunduk", "bu", "yüzden", "evde", "kaldık", "mutluyduk", "gittik"],
        grammarNote: "'So' sonuç bildiren bir bağlaçtır; Türkçeye 'bu yüzden / o yüzden' veya '-dığı için' yapısıyla çevrilir."
      },
      {
        id: "tr-a2-15",
        level: "A2",
        direction: "en-tr",
        source: "How long does it take to get to the airport?",
        model: "Havaalanına gitmek ne kadar sürer?",
        accepted: [
          "Havaalanına gitmek ne kadar sürer?",
          "Havalimanına ulaşmak ne kadar sürer?",
          "Havaalanına varmak ne kadar sürer?",
          "Havalimanına gitmek ne kadar zaman alır?"
        ],
        keyTokens: ["havaalanına|havalimanına", "gitmek|ulaşmak|varmak", "ne", "kadar", "sürer|alır"],
        wordBank: ["Havaalanına", "gitmek", "ne", "kadar", "sürer", "uzak", "otogara"],
        grammarNote: "'How long does it take ...?' kalıbı bir işin veya yolculuğun ne kadar süre aldığını sormak için kullanılır."
      },
      {
        id: "tr-a2-16",
        level: "A2",
        direction: "en-tr",
        source: "I forgot to bring my umbrella today.",
        model: "Bugün şemsiyemi getirmeyi unuttum.",
        accepted: [
          "Bugün şemsiyemi getirmeyi unuttum.",
          "Ben bugün şemsiyemi getirmeyi unuttum.",
          "Bugün şemsiyemi almayı unuttum."
        ],
        keyTokens: ["bugün", "şemsiyemi", "getirmeyi|almayı", "unuttum"],
        wordBank: ["Bugün", "şemsiyemi", "getirmeyi", "unuttum", "götürmeyi", "hatırladım"],
        grammarNote: "'Forget + to V1' yapılması gereken bir şeyi yapmayı unutmak anlamına gelir."
      }
    ],
    B1: [
      {
        id: "tr-b1-01",
        level: "B1",
        direction: "tr-en",
        source: "Beş yıldır bu şirkette çalışıyorum.",
        model: "I have worked at this company for five years.",
        accepted: [
          "I have worked at this company for five years.",
          "I have been working at this company for five years.",
          "I've worked in this company for five years.",
          "I've been working at this company for five years."
        ],
        keyTokens: ["have", "worked|working", "company", "for", "five", "years"],
        wordBank: ["I", "have", "worked", "at", "this", "company", "for", "five", "years", "since", "work"],
        grammarNote: "Geçmişte başlayıp hala süren durumlarda Present Perfect ('have + V3 / have been V-ing') ve süre için 'for' kullanılır."
      },
      {
        id: "tr-b1-02",
        level: "B1",
        direction: "tr-en",
        source: "Eğer daha çok çalışırsan sınavı geçersin.",
        model: "If you study harder, you will pass the exam.",
        accepted: [
          "If you study harder, you will pass the exam.",
          "If you study more, you will pass the exam.",
          "You will pass the exam if you study harder."
        ],
        keyTokens: ["if", "study", "harder|more", "will", "pass", "exam"],
        wordBank: ["If", "you", "study", "harder", "you", "will", "pass", "the", "exam", "would", "fail"],
        grammarNote: "Birinci tip koşul cümlesinde (First Conditional) 'if' yan cümlesi geniş zamanda, ana cümle 'will + V1' ile kurulur."
      },
      {
        id: "tr-b1-03",
        level: "B1",
        direction: "tr-en",
        source: "Bu köprü iki yüz yıl önce inşa edildi.",
        model: "This bridge was built two hundred years ago.",
        accepted: [
          "This bridge was built two hundred years ago.",
          "This bridge was built 200 years ago."
        ],
        keyTokens: ["bridge", "was", "built", "two hundred|200", "years", "ago"],
        wordBank: ["This", "bridge", "was", "built", "two", "hundred", "years", "ago", "is", "build"],
        grammarNote: "Geçmiş zaman edilgen yapıda (Past Simple Passive) 'was/were + V3' kullanılır: 'build → was built'."
      },
      {
        id: "tr-b1-04",
        level: "B1",
        direction: "tr-en",
        source: "Eskiden her yaz köyde kalırdık.",
        model: "We used to stay in the village every summer.",
        accepted: [
          "We used to stay in the village every summer.",
          "We used to stay at the village every summer.",
          "Every summer we used to stay in the village."
        ],
        keyTokens: ["used to", "stay", "village", "every", "summer"],
        wordBank: ["We", "used", "to", "stay", "in", "the", "village", "every", "summer", "use", "city"],
        grammarNote: "Geçmişte tekrarlanan ama artık yapılmayan alışkanlıkları anlatmak için 'used to + V1' kalıbı kullanılır."
      },
      {
        id: "tr-b1-05",
        level: "B1",
        direction: "tr-en",
        source: "Dün konuştuğum adam benim yeni komşum.",
        model: "The man who I talked to yesterday is my new neighbor.",
        accepted: [
          "The man who I talked to yesterday is my new neighbor.",
          "The man that I spoke to yesterday is my new neighbor.",
          "The man I talked to yesterday is my new neighbor.",
          "The man I spoke to yesterday is my new neighbour."
        ],
        keyTokens: ["man", "talked|spoke", "yesterday", "new", "neighbor|neighbour"],
        wordBank: ["The", "man", "who", "I", "talked", "to", "yesterday", "is", "my", "new", "neighbor", "which", "old"],
        grammarNote: "İnsanları niteleyen ilgi cümlelerinde (Relative Clause) 'who / that' kullanılır; nesne konumunda atılabilir."
      },
      {
        id: "tr-b1-06",
        level: "B1",
        direction: "tr-en",
        source: "Bana yarın toplantıya katılamayacağını söyledi.",
        model: "He told me he could not attend the meeting tomorrow.",
        accepted: [
          "He told me he could not attend the meeting tomorrow.",
          "She told me she couldn't attend the meeting tomorrow.",
          "He told me that he couldn't join the meeting tomorrow.",
          "She told me that she could not attend the meeting tomorrow."
        ],
        keyTokens: ["told", "me", "could not", "attend|join", "meeting", "tomorrow"],
        wordBank: ["He", "told", "me", "he", "could", "not", "attend", "the", "meeting", "tomorrow", "said", "can"],
        grammarNote: "Dolaylı anlatımda (Reported Speech) 'told me' sonrası zaman uyumu nedeniyle 'can't' → 'could not' olur."
      },
      {
        id: "tr-b1-07",
        level: "B1",
        direction: "tr-en",
        source: "Daha fazla zamanım olsaydı yeni bir dil öğrenirdim.",
        model: "If I had more time, I would learn a new language.",
        accepted: [
          "If I had more time, I would learn a new language.",
          "I would learn a new language if I had more time.",
          "If I had more time, I'd learn a new language."
        ],
        keyTokens: ["if", "had", "more", "time", "would", "learn", "language"],
        wordBank: ["If", "I", "had", "more", "time", "I", "would", "learn", "a", "new", "language", "have", "will"],
        grammarNote: "İkinci tip koşul cümlesi (Second Conditional) şimdiki zamana dair hayali durumları 'if + V2, would + V1' ile anlatır."
      },
      {
        id: "tr-b1-08",
        level: "B1",
        direction: "tr-en",
        source: "Henüz akşam yemeğini yemedim.",
        model: "I have not eaten dinner yet.",
        accepted: [
          "I have not eaten dinner yet.",
          "I haven't eaten dinner yet.",
          "I haven't had dinner yet.",
          "I have not had dinner yet."
        ],
        keyTokens: ["have not", "eaten|had", "dinner", "yet"],
        wordBank: ["I", "have", "not", "eaten", "dinner", "yet", "already", "eat"],
        grammarNote: "'Yet' kelimesi olumsuz Present Perfect cümlelerin sonunda 'henüz' anlamını verir."
      },
      {
        id: "tr-b1-09",
        level: "B1",
        direction: "en-tr",
        source: "Have you ever tried making sushi at home?",
        model: "Hiç evde suşi yapmayı denedin mi?",
        accepted: [
          "Hiç evde suşi yapmayı denedin mi?",
          "Evde hiç suşi yapmayı denedin mi?",
          "Hiç evde suşi yapmayı denediniz mi?"
        ],
        keyTokens: ["hiç", "evde", "suşi", "yapmayı", "denedin|denediniz"],
        wordBank: ["Hiç", "evde", "suşi", "yapmayı", "denedin", "mi", "dışarıda", "yedin"],
        grammarNote: "'Have you ever + V3?' hayat boyu yaşanmış bir deneyimi sorar; 'try + V-ing' yeni bir şeyi denemek demektir."
      },
      {
        id: "tr-b1-10",
        level: "B1",
        direction: "en-tr",
        source: "The flight was delayed because of the heavy fog.",
        model: "Yoğun sis yüzünden uçuş ertelendi.",
        accepted: [
          "Yoğun sis yüzünden uçuş ertelendi.",
          "Uçuş yoğun sis nedeniyle gecikti.",
          "Uçuş yoğun sis yüzünden gecikti.",
          "Yoğun sis nedeniyle uçuş rötar yaptı."
        ],
        keyTokens: ["yoğun", "sis", "uçuş", "ertelendi|gecikti|rötar"],
        wordBank: ["Yoğun", "sis", "yüzünden", "uçuş", "ertelendi", "iptal", "rüzgar"],
        grammarNote: "'Because of' ardından tam cümle değil isim öbeği alır; 'was delayed' edilgen geçmiş zamandır."
      },
      {
        id: "tr-b1-11",
        level: "B1",
        direction: "en-tr",
        source: "I have been feeling much better since Monday.",
        model: "Pazartesiden beri kendimi çok daha iyi hissediyorum.",
        accepted: [
          "Pazartesiden beri kendimi çok daha iyi hissediyorum.",
          "Pazartesi gününden beri çok daha iyi hissediyorum.",
          "Pazartesiden beri çok daha iyiyim."
        ],
        keyTokens: ["pazartesiden|pazartesi", "beri", "daha", "iyi|iyiyim"],
        wordBank: ["Pazartesiden", "beri", "kendimi", "çok", "daha", "iyi", "hissediyorum", "kötü", "önce"],
        grammarNote: "'Since' belirli bir başlangıç noktasını belirtir ve Türkçede '-den/-dan beri' ekiyle çevrilir."
      },
      {
        id: "tr-b1-12",
        level: "B1",
        direction: "en-tr",
        source: "She must be exhausted after such a long journey.",
        model: "Böylesine uzun bir yolculuktan sonra bitkin olmalı.",
        accepted: [
          "Böylesine uzun bir yolculuktan sonra bitkin olmalı.",
          "Bu kadar uzun bir yolculuktan sonra çok yorgun olmalı.",
          "O kadar uzun bir yolculuğun ardından bitkin düşmüş olmalı."
        ],
        keyTokens: ["uzun", "yolculuktan|yolculuğun", "bitkin|yorgun", "olmalı"],
        wordBank: ["Böylesine", "uzun", "bir", "yolculuktan", "sonra", "bitkin", "olmalı", "kısa", "enerjik"],
        grammarNote: "Güçlü çıkarım yapan 'must be' burada zorunluluk değil tahmin ('olmalı') anlamında kullanılır."
      },
      {
        id: "tr-b1-13",
        level: "B1",
        direction: "en-tr",
        source: "You don't have to bring anything to the party.",
        model: "Partiye hiçbir şey getirmek zorunda değilsin.",
        accepted: [
          "Partiye hiçbir şey getirmek zorunda değilsin.",
          "Partiye bir şey getirmene gerek yok.",
          "Partiye hiçbir şey getirmen gerekmiyor."
        ],
        keyTokens: ["partiye", "getirmek|getirmene|getirmen", "zorunda değilsin|gerek yok|gerekmiyor"],
        wordBank: ["Partiye", "hiçbir", "şey", "getirmek", "zorunda", "değilsin", "yasak", "götürmek"],
        grammarNote: "'Don't have to' yasak ('mustn't') değil, zorunluluk olmadığını ('gerek yok / zorunda değilsin') ifade eder."
      },
      {
        id: "tr-b1-14",
        level: "B1",
        direction: "en-tr",
        source: "The book that you recommended was really inspiring.",
        model: "Önerdiğin kitap gerçekten ilham vericiydi.",
        accepted: [
          "Önerdiğin kitap gerçekten ilham vericiydi.",
          "Tavsiye ettiğin kitap gerçekten ilham vericiydi.",
          "Senin önerdiğin kitap çok ilham vericiydi."
        ],
        keyTokens: ["önerdiğin|tavsiye", "kitap", "ilham", "vericiydi"],
        wordBank: ["Önerdiğin", "kitap", "gerçekten", "ilham", "vericiydi", "sıkıcıydı", "film"],
        grammarNote: "'That you recommended' niteleme cümlesi Türkçede isimden önce gelen sıfat-fiil ('önerdiğin') olarak kurulur."
      },
      {
        id: "tr-b1-15",
        level: "B1",
        direction: "en-tr",
        source: "As soon as I get home, I will call you.",
        model: "Eve varır varmaz seni arayacağım.",
        accepted: [
          "Eve varır varmaz seni arayacağım.",
          "Eve gider gitmez seni arayacağım.",
          "Eve ulaşır ulaşmaz seni arayacağım."
        ],
        keyTokens: ["eve", "varır varmaz|gider gitmez|ulaşır ulaşmaz", "seni", "arayacağım"],
        wordBank: ["Eve", "varır", "varmaz", "seni", "arayacağım", "çıkarken", "göreceğim"],
        grammarNote: "'As soon as' zaman bağlacından sonra gelecek zaman yerine Present Simple ('get') kullanılır; Türkçede '-r -mez' ile çevrilir."
      },
      {
        id: "tr-b1-16",
        level: "B1",
        direction: "en-tr",
        source: "I am looking forward to seeing you again.",
        model: "Seni tekrar görmeyi dört gözle bekliyorum.",
        accepted: [
          "Seni tekrar görmeyi dört gözle bekliyorum.",
          "Sizi yeniden görmeyi sabırsızlıkla bekliyorum.",
          "Seni yeniden görmeyi sabırsızlıkla bekliyorum."
        ],
        keyTokens: ["seni|sizi", "tekrar|yeniden", "görmeyi", "dört gözle|sabırsızlıkla", "bekliyorum"],
        wordBank: ["Seni", "tekrar", "görmeyi", "dört", "gözle", "bekliyorum", "görmekten", "unutuyorum"],
        grammarNote: "'Look forward to' kalıbındaki 'to' bir edattır; ardından yalın fiil değil '-ing' eki alan isim-fiil gelir."
      }
    ],
    B2: [
      {
        id: "tr-b2-01",
        level: "B2",
        direction: "tr-en",
        source: "Daha erken çıksaydık uçağı kaçırmazdık.",
        model: "If we had left earlier, we would not have missed the flight.",
        accepted: [
          "If we had left earlier, we would not have missed the flight.",
          "If we had left earlier, we wouldn't have missed the flight.",
          "We would not have missed the flight if we had left earlier.",
          "We wouldn't have missed the plane if we had left earlier."
        ],
        keyTokens: ["if", "had", "left", "earlier", "would not", "have", "missed", "flight|plane"],
        wordBank: ["If", "we", "had", "left", "earlier", "we", "would", "not", "have", "missed", "the", "flight", "leave", "will"],
        grammarNote: "Üçüncü tip koşul cümlesi (Third Conditional) geçmişteki pişmanlıkları 'If + had V3, would have + V3' ile ifade eder."
      },
      {
        id: "tr-b2-02",
        level: "B2",
        direction: "tr-en",
        source: "Ağır yağmura rağmen açık hava konseri iptal edilmedi.",
        model: "Despite the heavy rain, the open-air concert was not canceled.",
        accepted: [
          "Despite the heavy rain, the open-air concert was not canceled.",
          "Despite the heavy rain, the outdoor concert was not cancelled.",
          "In spite of the heavy rain, the outdoor concert wasn't canceled.",
          "Although it rained heavily, the outdoor concert was not cancelled."
        ],
        keyTokens: ["despite|in spite of|although", "rain|rained", "concert", "canceled|cancelled"],
        wordBank: ["Despite", "the", "heavy", "rain", "the", "open-air", "concert", "was", "not", "canceled", "because", "is"],
        grammarNote: "'Despite / In spite of' isim öbeği alır; 'although' ise özne ve fiilden oluşan tam bir yan cümleyle kullanılır."
      },
      {
        id: "tr-b2-03",
        level: "B2",
        direction: "tr-en",
        source: "Keşke o teklifi geçen yıl kabul etseydim.",
        model: "I wish I had accepted that offer last year.",
        accepted: [
          "I wish I had accepted that offer last year.",
          "I wish I had taken that offer last year.",
          "If only I had accepted that offer last year."
        ],
        keyTokens: ["wish|if only", "had", "accepted|taken", "offer", "last", "year"],
        wordBank: ["I", "wish", "I", "had", "accepted", "that", "offer", "last", "year", "accept", "would"],
        grammarNote: "Geçmişe yönelik pişmanlık bildirirken 'I wish / If only + Past Perfect (had + V3)' yapısı kullanılır."
      },
      {
        id: "tr-b2-04",
        level: "B2",
        direction: "tr-en",
        source: "Cuma gününe kadar raporu tamamlamış olacağım.",
        model: "I will have completed the report by Friday.",
        accepted: [
          "I will have completed the report by Friday.",
          "I will have finished the report by Friday.",
          "I'll have completed the report by Friday.",
          "By Friday I will have finished the report."
        ],
        keyTokens: ["will", "have", "completed|finished", "report", "by", "friday"],
        wordBank: ["I", "will", "have", "completed", "the", "report", "by", "Friday", "until", "complete"],
        grammarNote: "Gelecekteki belirli bir zamana kadar bitmiş olacak eylemler 'Future Perfect (will have + V3)' ve 'by' ile kurulur."
      },
      {
        id: "tr-b2-05",
        level: "B2",
        direction: "tr-en",
        source: "Dün arabamı tamir ettirdim.",
        model: "I had my car repaired yesterday.",
        accepted: [
          "I had my car repaired yesterday.",
          "I got my car repaired yesterday.",
          "I had my car fixed yesterday."
        ],
        keyTokens: ["had|got", "car", "repaired|fixed", "yesterday"],
        wordBank: ["I", "had", "my", "car", "repaired", "yesterday", "repair", "have"],
        grammarNote: "Bir işi başkasına yaptırmak anlamında ettirgen yapı (Causative) 'have/get + nesne + V3' kullanılır."
      },
      {
        id: "tr-b2-06",
        level: "B2",
        direction: "tr-en",
        source: "Toplantıya zamanında yetişebilmek için taksiye bindik.",
        model: "We took a taxi so that we could reach the meeting on time.",
        accepted: [
          "We took a taxi so that we could reach the meeting on time.",
          "We took a taxi in order to arrive at the meeting on time.",
          "We took a taxi to get to the meeting on time."
        ],
        keyTokens: ["took", "taxi", "meeting", "on time"],
        wordBank: ["We", "took", "a", "taxi", "so", "that", "we", "could", "reach", "the", "meeting", "on", "time", "late", "can"],
        grammarNote: "Amaç bildirirken 'so that + modal' veya 'in order to + V1' kullanılır; 'on time' tam vaktinde demektir."
      },
      {
        id: "tr-b2-07",
        level: "B2",
        direction: "tr-en",
        source: "Sadece kararlılık değil, sabır da başarı için gereklidir.",
        model: "Not only determination but also patience is essential for success.",
        accepted: [
          "Not only determination but also patience is essential for success.",
          "Not only determination but also patience is necessary for success.",
          "Not only determination, but also patience is needed for success."
        ],
        keyTokens: ["not only", "determination", "but also", "patience", "essential|necessary|needed", "success"],
        wordBank: ["Not", "only", "determination", "but", "also", "patience", "is", "essential", "for", "success", "are", "failure"],
        grammarNote: "'Not only ... but also ...' yapısında fiil kendisine en yakın özneye ('patience') göre tekil çekimlenir."
      },
      {
        id: "tr-b2-08",
        level: "B2",
        direction: "tr-en",
        source: "Sorunun çözülmesi için acil önlem alınması gerekiyor.",
        model: "Urgent measures need to be taken to solve the problem.",
        accepted: [
          "Urgent measures need to be taken to solve the problem.",
          "Urgent action needs to be taken to resolve the issue.",
          "Urgent steps must be taken to solve the problem."
        ],
        keyTokens: ["urgent", "measures|action|steps", "taken", "solve|resolve", "problem|issue"],
        wordBank: ["Urgent", "measures", "need", "to", "be", "taken", "to", "solve", "the", "problem", "take", "made"],
        grammarNote: "'Önlem almak' İngilizcede 'take measures/action' kalıbıyla kurulur; edilgen mastar 'to be + V3' olur."
      },
      {
        id: "tr-b2-09",
        level: "B2",
        direction: "en-tr",
        source: "Hardly had we arrived at the station when the train left.",
        model: "İstasyona henüz varmıştık ki tren hareket etti.",
        accepted: [
          "İstasyona henüz varmıştık ki tren hareket etti.",
          "Biz istasyona varır varmaz tren kalktı.",
          "İstasyona varmamızla trenin kalkması bir oldu.",
          "İstasyona zar zor varmıştık ki tren kalktı."
        ],
        keyTokens: ["istasyona", "varmıştık|varır|varmamızla", "tren|trenin", "hareket etti|kalktı|kalkması"],
        wordBank: ["İstasyona", "henüz", "varmıştık", "ki", "tren", "hareket", "etti", "geldi", "otobüs"],
        grammarNote: "'Hardly had + özne + V3 ... when ...' devrik yapısı iki eylem arasındaki anlık ardışıklığı vurgular."
      },
      {
        id: "tr-b2-10",
        level: "B2",
        direction: "en-tr",
        source: "It is high time the government addressed this growing issue.",
        model: "Hükümetin bu büyüyen sorunu ele almasının vakti çoktan geldi.",
        accepted: [
          "Hükümetin bu büyüyen sorunu ele almasının vakti çoktan geldi.",
          "Hükümetin bu artan sorunu çözmesinin zamanı geldi de geçiyor.",
          "Hükümetin büyüyen bu sorunu ele alma zamanı çoktan geldi."
        ],
        keyTokens: ["hükümetin", "büyüyen|artan", "sorunu", "ele|çözmesinin", "zamanı|vakti"],
        wordBank: ["Hükümetin", "bu", "büyüyen", "sorunu", "ele", "almasının", "vakti", "çoktan", "geldi", "geç", "önemsiz"],
        grammarNote: "'It is high time + özne + V2' kalıbı, gecikmiş bir eylem için Past Simple biçiminde ama şimdiki anlamda kullanılır."
      },
      {
        id: "tr-b2-11",
        level: "B2",
        direction: "en-tr",
        source: "She seems to have misunderstood what I tried to explain.",
        model: "Açıklamaya çalıştığım şeyi yanlış anlamış gibi görünüyor.",
        accepted: [
          "Açıklamaya çalıştığım şeyi yanlış anlamış gibi görünüyor.",
          "Anlatmaya çalıştığım şeyi yanlış anlamışa benziyor.",
          "O, açıklamaya çalıştığım şeyi yanlış anlamış gibi görünüyor."
        ],
        keyTokens: ["açıklamaya|anlatmaya", "çalıştığım", "yanlış", "anlamış|anlamışa", "görünüyor|benziyor"],
        wordBank: ["Açıklamaya", "çalıştığım", "şeyi", "yanlış", "anlamış", "gibi", "görünüyor", "doğru", "anlayacak"],
        grammarNote: "'Seem to have + V3' (Perfect Infinitive) geçmişte gerçekleşmiş bir durumu şimdiki izlenimle bildirir."
      },
      {
        id: "tr-b2-12",
        level: "B2",
        direction: "en-tr",
        source: "While the project is ambitious, it remains completely achievable.",
        model: "Proje iddialı olsa da tamamen ulaşılabilir olmaya devam ediyor.",
        accepted: [
          "Proje iddialı olsa da tamamen ulaşılabilir olmaya devam ediyor.",
          "Proje iddialı olmasına rağmen tamamen başarılabilir durumda.",
          "Proje ne kadar iddialı olursa olsun tamamen ulaşılabilir."
        ],
        keyTokens: ["proje", "iddialı", "tamamen", "ulaşılabilir|başarılabilir"],
        wordBank: ["Proje", "iddialı", "olsa", "da", "tamamen", "ulaşılabilir", "olmaya", "devam", "ediyor", "imkansız", "çünkü"],
        grammarNote: "Resmi metinlerde 'while' bağlacı zaman değil karşıtlık ('-se de / olmasına rağmen') anlamında kullanılır."
      },
      {
        id: "tr-b2-13",
        level: "B2",
        direction: "en-tr",
        source: "The more data we gather, the more accurate our predictions become.",
        model: "Ne kadar çok veri toplarsak tahminlerimiz o kadar isabetli olur.",
        accepted: [
          "Ne kadar çok veri toplarsak tahminlerimiz o kadar isabetli olur.",
          "Ne kadar fazla veri toplarsak tahminlerimiz o kadar doğru olur.",
          "Topladığımız veri arttıkça tahminlerimiz daha doğru hale gelir."
        ],
        keyTokens: ["veri", "toplarsak|arttıkça", "tahminlerimiz", "isabetli|doğru"],
        wordBank: ["Ne", "kadar", "çok", "veri", "toplarsak", "tahminlerimiz", "o", "kadar", "isabetli", "olur", "az", "hatalı"],
        grammarNote: "'The more ..., the more ...' paralel artış yapısı Türkçede 'ne kadar ..., o kadar ...' kalıbıyla karşılanır."
      },
      {
        id: "tr-b2-14",
        level: "B2",
        direction: "en-tr",
        source: "He denied having revealed confidential information to the press.",
        model: "Basına gizli bilgi sızdırdığını reddetti.",
        accepted: [
          "Basına gizli bilgi sızdırdığını reddetti.",
          "Basına gizli bilgi verdiğini inkar etti.",
          "O, basına gizli bilgileri açıkladığını inkar etti."
        ],
        keyTokens: ["basına", "gizli", "bilgi|bilgileri", "sızdırdığını|verdiğini|açıkladığını", "reddetti|inkar"],
        wordBank: ["Basına", "gizli", "bilgi", "sızdırdığını", "reddetti", "açık", "onayladı"],
        grammarNote: "'Deny' fiili kendisinden sonra gerund ('having + V3') alır ve eylemin geçmişte gerçekleşmediğini savunur."
      },
      {
        id: "tr-b2-15",
        level: "B2",
        direction: "en-tr",
        source: "I would rather stay silent than start an unnecessary argument.",
        model: "Gereksiz bir tartışma başlatmaktansa sessiz kalmayı tercih ederim.",
        accepted: [
          "Gereksiz bir tartışma başlatmaktansa sessiz kalmayı tercih ederim.",
          "Gereksiz bir tartışma çıkarmaktansa susmayı yeğlerim.",
          "Gereksiz tartışma başlatmak yerine sessiz kalmayı tercih ederim."
        ],
        keyTokens: ["gereksiz", "tartışma", "başlatmaktansa|çıkarmaktansa|başlatmak", "sessiz|susmayı", "tercih|yeğlerim"],
        wordBank: ["Gereksiz", "bir", "tartışma", "başlatmaktansa", "sessiz", "kalmayı", "tercih", "ederim", "faydalı", "konuşmayı"],
        grammarNote: "'Would rather + V1 + than + V1' iki seçenek arasındaki net tercihi anlatır; Türkçede '-maktansa ... tercih ederim' olur."
      },
      {
        id: "tr-b2-16",
        level: "B2",
        direction: "en-tr",
        source: "No matter how difficult the task is, we should stick to the plan.",
        model: "Görev ne kadar zor olursa olsun plana sadık kalmalıyız.",
        accepted: [
          "Görev ne kadar zor olursa olsun plana sadık kalmalıyız.",
          "İş ne kadar zor olursa olsun plana bağlı kalmalıyız.",
          "Görev ne kadar zorlaşsa da plana sadık kalmalıyız."
        ],
        keyTokens: ["görev|iş", "ne kadar", "zor|zorlaşsa", "plana", "sadık|bağlı", "kalmalıyız"],
        wordBank: ["Görev", "ne", "kadar", "zor", "olursa", "olsun", "plana", "sadık", "kalmalıyız", "kolay", "vazgeçmeliyiz"],
        grammarNote: "'No matter how + sıfat' koşulsuz anlam verir; 'stick to' deyimsel fiili 'sadık kalmak / bağlı kalmak' demektir."
      }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
