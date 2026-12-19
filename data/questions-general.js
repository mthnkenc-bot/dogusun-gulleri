(function (root) {
  "use strict";
  root.EngliStudyPacks = root.EngliStudyPacks || {};
  root.EngliStudyPacks.general = {
    units: [
      {
        "id": "tenses-perfect",
        "label": "Present Perfect & Past Continuous",
        "short": "Perfect & Cont.",
        "icon": "clock",
        "description": "A2–B1 · Deneyim, süre (for/since), recently/already/yet ve geçmişte devam eden eylemler."
      },
      {
        "id": "conditionals-passive",
        "label": "Conditionals & Passive Voice",
        "short": "If & Passive",
        "icon": "sliders",
        "description": "B1–B2 · Type 0/1/2/3 koşul cümleleri ve edilgen çatı (Passive Voice) yapıları."
      },
      {
        "id": "modals-clauses",
        "label": "Modals & Relative Clauses",
        "short": "Modals & Clauses",
        "icon": "bookmark",
        "description": "B1–B2 · Zorunluluk/olasılık kipleri (must, might, should have) ve who/which/where/whose bağlaçları."
      },
      {
        "id": "phrasal-vocab",
        "label": "Phrasal Verbs & Kelime Hazinesi",
        "short": "Phrasal & Vocab",
        "icon": "layers",
        "description": "B1–B2 · Günlük ve akademik phrasal verb'ler, eşdizimler (collocations) ve bağlam kelimeleri."
      }
    ],
    questions: [
      /* ═══════════════════════════════════════════════════
         UNIT 1: tenses-perfect (A2–B1, 18 questions)
      ═══════════════════════════════════════════════════ */
      {
        "id": "gen-tp-01",
        "unit": "tenses-perfect",
        "level": "A2",
        "difficulty": "Temel",
        "context": null,
        "prompt": "My older sister has worked at the city library ______ six years.",
        "options": ["since", "during", "for", "from"],
        "correctIndex": 2,
        "explanation": "Present Perfect ile bir eylemin ne kadar sürdüğünü (süre uzunluğunu) belirtirken 'for' kullanılır. 'Six years' bir başlangıç noktası değil, toplam süre ifade eder.",
        "distractors": {
          "0": "'since' yalnızca bir başlangıç noktası (ör. 2020, Monday) ile kullanılır; 'six years' toplam süredir.",
          "1": "'during' belirli bir dönemin içinde gerçekleşen olayları anlatır (ör. during the summer) ve süre sayılarıyla kullanılmaz.",
          "3": "'from' başlangıç noktası bildirir ve genellikle 'to/until' ile eşleşir; Present Perfect süre vurgusu yapmaz."
        },
        "rule": "Present Perfect + for + süre uzunluğu (six years, two hours); since + başlangıç noktası."
      },
      {
        "id": "gen-tp-02",
        "unit": "tenses-perfect",
        "level": "A2",
        "difficulty": "Temel",
        "context": null,
        "prompt": "Our neighbours have owned that blue sailboat ______ 2019.",
        "options": ["since", "for", "ago", "already"],
        "correctIndex": 0,
        "explanation": "'2019' belirli bir başlangıç yılıdır. Present Perfect ile geçmişte başlayıp bugüne uzanan durumların başlangıç noktasını belirtmek için 'since' kullanılır.",
        "distractors": {
          "1": "'for' yalnızca toplam süre uzunluğuyla (ör. for seven years) kullanılır; yıl adıyla kullanılmaz.",
          "2": "'ago' tamamlanmış geçmiş zamanı (Past Simple) işaret eder (ör. seven years ago) ve Present Perfect ile kullanılmaz.",
          "3": "'already' beklenenden önce gerçekleşen eylemleri anlatır; tek bir yılın önüne gelemez."
        },
        "rule": "Geçmişteki net bir başlangıç noktası (2019, last May, Monday) için Present Perfect + since."
      },
      {
        "id": "gen-tp-03",
        "unit": "tenses-perfect",
        "level": "A2",
        "difficulty": "Temel",
        "context": null,
        "prompt": "Have you ______ eaten fresh figs straight from the tree?",
        "options": ["yet", "since", "ago", "ever"],
        "correctIndex": 3,
        "explanation": "Hayat deneyimini sorgulayan Present Perfect sorularında 'hiç' anlamında 'ever' kullanılır ve özne ile past participle arasında yer alır.",
        "distractors": {
          "0": "'yet' soru cümlelerinde cümle sonunda 'henüz' anlamında kullanılır; özne ile fiil arasına girmez.",
          "1": "'since' bir başlangıç noktası ister ve deneyim sorularında 'hiç' anlamı vermez.",
          "2": "'ago' Past Simple ile belirli bir süre önce gerçekleşmiş olaylarda kullanılır."
        },
        "rule": "Deneyim sorusu: Have/Has + özne + ever + V3 ...?"
      },
      {
        "id": "gen-tp-04",
        "unit": "tenses-perfect",
        "level": "A2",
        "difficulty": "Temel",
        "context": null,
        "prompt": "I sent the invoice this morning, but the client hasn't replied ______.",
        "options": ["already", "yet", "just", "ever"],
        "correctIndex": 1,
        "explanation": "Olumsuz Present Perfect cümlelerinin sonunda 'henüz' anlamını vermek için 'yet' kullanılır.",
        "distractors": {
          "0": "'already' olumlu cümlelerde 'çoktan/zaten' anlamı verir; bu olumsuz cümlenin sonuna uygun değildir.",
          "2": "'just' olumlu cümlelerde 'az önce' anlamında yardımcı fiil ile V3 arasına gelir.",
          "3": "'ever' genellikle soru cümlelerinde 'hiç' anlamında kullanılır."
        },
        "rule": "Olumsuz ve soru Present Perfect cümlelerinin sonunda 'henüz' = yet."
      },
      {
        "id": "gen-tp-05",
        "unit": "tenses-perfect",
        "level": "A2",
        "difficulty": "Temel",
        "context": null,
        "prompt": "We don't need to wait for Hakan — he has ______ left the office.",
        "options": ["already", "yet", "ago", "while"],
        "correctIndex": 0,
        "explanation": "Olumlu Present Perfect cümlesinde bir işin beklenenden daha erken ya da çoktan tamamlandığını belirtmek için 'already' kullanılır.",
        "distractors": {
          "1": "'yet' olumsuz ve soru cümlelerinde cümle sonunda kullanılır; olumlu cümlede 'has ... left' arasına girmez.",
          "2": "'ago' bir zaman süresiyle birlikte Past Simple cümlelerde kullanılır.",
          "3": "'while' iki eylemi bağlayan bir bağlaçtır; 'has' ile 'left' arasına zarf olarak gelemez."
        },
        "rule": "Olumlu Present Perfect'te 'çoktan / zaten' = has/have + already + V3."
      },
      {
        "id": "gen-tp-06",
        "unit": "tenses-perfect",
        "level": "A2",
        "difficulty": "Temel",
        "context": null,
        "prompt": "The evening flight from Vienna has ______ landed, so passengers will exit in a few minutes.",
        "options": ["for", "since", "just", "ever"],
        "correctIndex": 2,
        "explanation": "Çok kısa süre önce, yani 'az önce' tamamlanan eylemleri ifade etmek için Present Perfect ile 'just' kullanılır.",
        "distractors": {
          "0": "'for' arkasından süre uzunluğu alır (ör. for ten minutes).",
          "1": "'since' bir başlangıç noktası gerektirir.",
          "3": "'ever' çoğunlukla sorularda 'hiç' anlamında hayat deneyimi sorar."
        },
        "rule": "Az önce gerçekleşen eylem: have/has + just + V3."
      },
      {
        "id": "gen-tp-07",
        "unit": "tenses-perfect",
        "level": "B1",
        "difficulty": "Orta",
        "context": null,
        "prompt": "Selin isn't at her desk right now; she ______ to the post office to drop off a parcel.",
        "options": ["has been", "was going", "is been", "has gone"],
        "correctIndex": 3,
        "explanation": "'She isn't at her desk right now' ifadesi Selin'in henüz dönmediğini gösterir. Bir yere gidip hâlâ orada veya yolda olmak 'has gone to' ile anlatılır.",
        "distractors": {
          "0": "'has been to' kişinin gidip geri döndüğünü ifade eder; cümle ise onun hâlâ masasında olmadığını vurguluyor.",
          "1": "'was going' geçmişte o sırada sürmekte olan bir gidişi anlatır; şimdiki yokluğun nedenini Present Perfect kadar doğal vermez.",
          "2": "'is been' dilbilgisi açısından hatalı bir yapıdır; Present Perfect 'has/have been' ile kurulur."
        },
        "rule": "has gone to = gitti ve hâlâ dönmedi · has been to = gitti ve geri döndü."
      },
      {
        "id": "gen-tp-08",
        "unit": "tenses-perfect",
        "level": "B1",
        "difficulty": "Orta",
        "context": null,
        "prompt": "We ______ the botanical gardens in Kyoto last autumn.",
        "options": ["have visited", "visited", "were visiting", "have been visiting"],
        "correctIndex": 1,
        "explanation": "'last autumn' geçmişte tamamlanmış ve zamanı net bir ifadedir. Bu nedenle Present Perfect değil, Past Simple ('visited') kullanılmalıdır.",
        "distractors": {
          "0": "Present Perfect, 'last autumn' gibi kesin bitmiş geçmiş zaman ifadeleriyle kullanılmaz.",
          "2": "'were visiting' genellikle başka bir geçmiş eylemin kestiği arka plan sürecini anlatır; tek başına tamamlanmış ziyareti bildirmez.",
          "3": "Present Perfect Continuous geçmişte başlayıp bugüne kadar süren eylemler içindir; 'last autumn' ile uyumsuzdur."
        },
        "rule": "Kesin ve bitmiş geçmiş zaman belirteçleri (yesterday, in 2020, last autumn) → Past Simple."
      },
      {
        "id": "gen-tp-09",
        "unit": "tenses-perfect",
        "level": "B1",
        "difficulty": "Orta",
        "context": null,
        "prompt": "So far this year, the research institute ______ three open-access reports.",
        "options": ["has published", "published", "was publishing", "publishes"],
        "correctIndex": 0,
        "explanation": "'So far this year' (bu yıl şimdiye kadar) henüz bitmemiş bir zaman dilimini ifade eder. Şu ana kadarki toplam sonucu göstermek için Present Perfect ('has published') kullanılır.",
        "distractors": {
          "1": "'published' zaman diliminin tamamen kapandığını ima eder; 'so far this year' ise devam eden bir dönemdir.",
          "2": "'was publishing' geçmişte belirli bir anda devam eden eylemi anlatır.",
          "3": "'publishes' genel alışkanlık ve rutinleri bildirir; şu ana kadarki sayıyı ifade etmek için uygun değildir."
        },
        "rule": "Henüz bitmemiş zaman dilimi + sonuç (so far, this week, today) → Present Perfect."
      },
      {
        "id": "gen-tp-10",
        "unit": "tenses-perfect",
        "level": "B1",
        "difficulty": "Orta",
        "context": null,
        "prompt": "The pavements are completely soaked because it ______ steadily all morning.",
        "options": ["rained", "rains", "has been raining", "was rained"],
        "correctIndex": 2,
        "explanation": "Şu an görünen bir sonucun (ıslak kaldırımlar) sebebini ve sabah boyunca süren devamlılığı vurgulamak için Present Perfect Continuous ('has been raining') kullanılır.",
        "distractors": {
          "0": "'rained' yalnızca geçmişte bitmiş bir olayı bildirir; 'all morning' ile süregelen etkinin bugünkü sonucunu yeterince vurgulamaz.",
          "1": "'rains' genel geçer durumu veya alışkanlığı anlatır.",
          "3": "'rain' burada geçişsiz fiildir; edilgen 'was rained' kullanımı hatalıdır."
        },
        "rule": "Şimdiki görünür sonuç + süregelen eylem vurgusu → Present Perfect Continuous (have/has been + V-ing)."
      },
      {
        "id": "gen-tp-11",
        "unit": "tenses-perfect",
        "level": "B1",
        "difficulty": "Orta",
        "context": null,
        "prompt": "I ______ Deniz since we attended the same photography course in Izmir.",
        "options": ["have been knowing", "knew", "am knowing", "have known"],
        "correctIndex": 3,
        "explanation": "'know' bir durum fiilidir (stative verb) ve Continuous zamanlarda kullanılmaz. Geçmişten bugüne süren tanışıklık Present Perfect Simple ('have known') ile kurulur.",
        "distractors": {
          "0": "'know' durum fiili olduğu için '-ing' biçiminde ('have been knowing') kullanılmaz.",
          "1": "'since' ile kurulan zaman cümlesi ana cümlede Present Perfect gerektirir; 'knew' tek başına uyumsuzdur.",
          "2": "Hem 'am knowing' durum fiili kuralına aykırıdır hem de 'since' bağlacıyla Present Continuous kullanılmaz."
        },
        "rule": "Durum fiilleri (know, like, believe, own) + for/since → Present Perfect Simple."
      },
      {
        "id": "gen-tp-12",
        "unit": "tenses-perfect",
        "level": "A2",
        "difficulty": "Temel",
        "context": null,
        "prompt": "Daniel ______ dinner when the smoke alarm suddenly went off.",
        "options": ["cooked", "was cooking", "has cooked", "cooks"],
        "correctIndex": 1,
        "explanation": "Geçmişte devam eden bir eylem (yemek pişirmek) aniden gerçekleşen başka bir eylemle (alarmın çalması) kesildiğinde, uzun eylem Past Continuous ('was cooking') ile ifade edilir.",
        "distractors": {
          "0": "'cooked' arka arkaya tamamlanmış iki olayı düşündürür; devam eden eylemin kesildiğini net göstermez.",
          "2": "'has cooked' bugüne bağlanır; geçmişteki 'went off' fiiliyle zaman uyumu kurmaz.",
          "3": "'cooks' geniş zamandır ve geçmişteki belirli bir olayla eşleşemez."
        },
        "rule": "Kesilen geçmiş eylem: Past Continuous (was/were + V-ing) + when + Past Simple."
      },
      {
        "id": "gen-tp-13",
        "unit": "tenses-perfect",
        "level": "A2",
        "difficulty": "Temel",
        "context": null,
        "prompt": "While I was carrying the tray up the stairs, one of the ceramic mugs ______ onto the step.",
        "options": ["slipped", "was slipping", "has slipped", "is slipping"],
        "correctIndex": 0,
        "explanation": "Geçmişte devam eden bir sürecin ('was carrying') ortasında kısa ve ani biçimde gerçekleşen eylem Past Simple ('slipped') ile anlatılır.",
        "distractors": {
          "1": "Kupanın kayıp düşmesi kısa ve anlık bir olaydır; eşzamanlı iki uzun eylem gibi 'was slipping' kullanılmaz.",
          "2": "Present Perfect, geçmişte anlatılan belirli bir hikâye anına ('was carrying') uymaz.",
          "3": "'is slipping' şimdiki zamanı gösterir; geçmiş bağlamla çelişir."
        },
        "rule": "While + Past Continuous, ana cümlede kısa ve ani kesen olay → Past Simple."
      },
      {
        "id": "gen-tp-14",
        "unit": "tenses-perfect",
        "level": "B1",
        "difficulty": "Orta",
        "context": null,
        "prompt": "During the train ride, I was reading an essay while my brother ______ the mountains outside.",
        "options": ["has sketched", "sketches", "was sketching", "will sketch"],
        "correctIndex": 2,
        "explanation": "Geçmişte aynı anda paralel olarak devam eden iki eylem 'while' ile bağlandığında her iki tarafta da Past Continuous kullanılır.",
        "distractors": {
          "0": "Present Perfect geçmişte eşzamanlı süren bir sahneyi anlatmak için kullanılmaz.",
          "1": "'sketches' geniş zamandır; 'was reading' ile zaman uyumu yoktur.",
          "3": "'will sketch' gelecek zaman ifade eder ve geçmiş yolculukla uyumsuzdur."
        },
        "rule": "Geçmişte eşzamanlı iki uzun eylem: Past Continuous + while + Past Continuous."
      },
      {
        "id": "gen-tp-15",
        "unit": "tenses-perfect",
        "level": "B1",
        "difficulty": "Orta",
        "context": null,
        "prompt": "Sorry I missed your call — at 9:30 last night, I ______ back from the airport.",
        "options": ["have driven", "drove", "am driving", "was driving"],
        "correctIndex": 3,
        "explanation": "Geçmişte tam belirli bir anda ('at 9:30 last night') devam etmekte olan eylem Past Continuous ('was driving') ile ifade edilir.",
        "distractors": {
          "0": "Present Perfect 'last night' gibi kesin geçmiş zaman ifadeleriyle kullanılmaz.",
          "1": "'drove' tüm yolculuğu tek bir bitmiş olay olarak verir; saat 9:30'da eylemin hâlâ sürdüğünü vurgulamaz.",
          "2": "'am driving' şu anki zamana aittir; 'last night' ile uyumsuzdur."
        },
        "rule": "Geçmişte tam bir saat/an (at 9:30 last night) + devam eden eylem → Past Continuous."
      },
      {
        "id": "gen-tp-16",
        "unit": "tenses-perfect",
        "level": "B1",
        "difficulty": "İleri",
        "context": null,
        "prompt": "Your sleeves are covered in white dust! ______ the spare bedroom ceiling?",
        "options": ["Did you paint", "Have you been sanding", "Were you sand", "Do you sand"],
        "correctIndex": 1,
        "explanation": "Kolların şu anda beyaz toz içinde olması yakın zamanda yapılmış ve devam etmiş bir işe dair görünür bir kanıttır; bu durum 'Have you been sanding' (Present Perfect Continuous) ile sorulur.",
        "distractors": {
          "0": "Hem 'paint' fiili beyaz tozla 'sand' (zımparalamak) kadar örtüşmez hem de şimdiki fiziksel iz için Perfect Continuous daha doğaldır.",
          "2": "'Were you sand' dilbilgisi olarak hatalıdır; 'were' yardımcı fiili V-ing biçimi ister.",
          "3": "'Do you sand' genel alışkanlık sorar; şu an kollardaki tozun sebebini sormaz."
        },
        "rule": "Şu anki gözlemlenebilir iz/kanıt hakkında soru → Have/Has + özne + been + V-ing?"
      },
      {
        "id": "gen-tp-17",
        "unit": "tenses-perfect",
        "level": "B1",
        "difficulty": "İleri",
        "context": null,
        "prompt": "Mert ______ four chapters of his biography since January.",
        "options": ["has written", "has been writing", "wrote", "is writing"],
        "correctIndex": 0,
        "explanation": "'four chapters' tamamlanmış bir miktar/sayı belirttiği için Present Perfect Continuous değil, Present Perfect Simple ('has written') tercih edilir.",
        "distractors": {
          "1": "Present Perfect Continuous eylemin süresini vurgular; 'four chapters' gibi bitmiş sayı/miktar ifadeleriyle normalde kullanılmaz.",
          "2": "'since January' geçmişten bugüne bağlantıyı gerektirir; Past Simple ('wrote') bu bağlantıyı kuramaz.",
          "3": "'is writing' şimdiki zamanı gösterir; 'since January' ifadesiyle kullanılmaz."
        },
        "rule": "Tamamlanmış miktar/sayı (four chapters, ten emails) + since/for → Present Perfect Simple."
      },
      {
        "id": "gen-tp-18",
        "unit": "tenses-perfect",
        "level": "B1",
        "difficulty": "İleri",
        "context": null,
        "prompt": "The riverside district has changed dramatically ______ the new pedestrian bridge opened.",
        "options": ["for", "during", "since", "while"],
        "correctIndex": 2,
        "explanation": "Ana cümlede Present Perfect ('has changed') ve yan cümlede başlangıç olayını veren Past Simple ('the new pedestrian bridge opened') bulunduğunda bağlaç olarak 'since' kullanılır.",
        "distractors": {
          "0": "'for' arkasından cümle (özne + yüklem) almaz; yalnızca süre bildiren isim öbeği alır.",
          "1": "'during' bir isimle kullanılır; Past Simple yan cümle bağlayamaz.",
          "3": "'while' eşzamanlı süren eylemleri bağlar; Present Perfect ile geçmiş başlangıç anını birleştirmez."
        },
        "rule": "Present Perfect + since + Past Simple (başlangıç olayı)."
      },

      /* ═══════════════════════════════════════════════════
         UNIT 2: conditionals-passive (B1–B2, 18 questions)
      ═══════════════════════════════════════════════════ */
      {
        "id": "gen-cp-01",
        "unit": "conditionals-passive",
        "level": "B1",
        "difficulty": "Temel",
        "context": null,
        "prompt": "If you heat beeswax above sixty degrees Celsius, it ______ into a soft liquid.",
        "options": ["would turn", "turns", "turned", "will be turned"],
        "correctIndex": 1,
        "explanation": "Bilimsel gerçekleri ve her zaman geçerli neden-sonuç ilişkilerini anlatan Type 0 koşul cümlelerinde her iki tarafta da Present Simple ('heat ... turns') kullanılır.",
        "distractors": {
          "0": "'would turn' Type 2 hayali koşullar içindir; her zaman geçerli fiziksel bir gerçeğe uymaz.",
          "2": "'turned' geçmiş zaman ya da Type 2 if-clause fiilidir; Present Simple 'heat' ile eşleşmez.",
          "3": "'turn into' burada geçişsiz bir değişim fiilidir; edilgen 'will be turned' anlam ve yapı olarak hatalıdır."
        },
        "rule": "Type 0 (genel gerçek): If + Present Simple, Present Simple."
      },
      {
        "id": "gen-cp-02",
        "unit": "conditionals-passive",
        "level": "B1",
        "difficulty": "Temel",
        "context": null,
        "prompt": "If the evening ferry arrives late again, we ______ the last connecting bus.",
        "options": ["would miss", "missed", "have missed", "will miss"],
        "correctIndex": 3,
        "explanation": "Gelecekte gerçekleşmesi gerçek ve muhtemel durumları anlatan Type 1 koşul cümlesinde if-clause Present Simple, ana cümle ise 'will + V1' ('will miss') olur.",
        "distractors": {
          "0": "'would miss' Type 2 hayali senaryoda kullanılır ve if-clause'da Past Simple ('arrived') ister.",
          "1": "'missed' Past Simple olup 'If ... arrives' ile zaman/tip uyumu kurmaz.",
          "2": "'have missed' Present Perfect'tir; olası gelecek sonucunu göstermek için 'will miss' gerekir."
        },
        "rule": "Type 1 (gerçek gelecek olasılığı): If + Present Simple, will + V1."
      },
      {
        "id": "gen-cp-03",
        "unit": "conditionals-passive",
        "level": "B1",
        "difficulty": "Temel",
        "context": null,
        "prompt": "Unless she ______ the contract tonight, the venue will release the date to another group.",
        "options": ["signs", "will sign", "signed", "would sign"],
        "correctIndex": 0,
        "explanation": "'unless' = 'if ... not' anlamında bir koşul bağlacıdır. Type 1 koşul cümlelerinde koşul yan cümlesinde 'will' değil, Present Simple ('signs') kullanılır.",
        "distractors": {
          "1": "'if / unless' yan cümlesinde gelecek anlamı için 'will' kullanılmaz.",
          "2": "'signed' Past Simple olup ana cümledeki 'will release' ile uyuşmaz.",
          "3": "'would sign' koşul yan cümlesinde Type 1 için kullanılmaz."
        },
        "rule": "Unless (= if not) + Present Simple, will + V1."
      },
      {
        "id": "gen-cp-04",
        "unit": "conditionals-passive",
        "level": "B1",
        "difficulty": "Orta",
        "context": null,
        "prompt": "If I lived closer to the bay, I ______ kayaking before work every morning.",
        "options": ["will go", "went", "would go", "had gone"],
        "correctIndex": 2,
        "explanation": "Şu anki gerçekliğe aykırı veya hayali bir durumu anlatan Type 2 koşul cümlesinde 'If + Past Simple' ('lived') devamında ana cümle 'would + V1' ('would go') olur.",
        "distractors": {
          "0": "'will go' Type 1 içindir; 'lived' ile Type 2 uyumu sağlamaz.",
          "1": "'went' tek başına varsayımsal sonuç anlamını ('giderdim') vermez.",
          "3": "'had gone' Past Perfect'tir ve Type 3 geçmiş koşul bağlamına aittir."
        },
        "rule": "Type 2 (hayali şimdiki/gelecek): If + Past Simple, would + V1."
      },
      {
        "id": "gen-cp-05",
        "unit": "conditionals-passive",
        "level": "B1",
        "difficulty": "Orta",
        "context": null,
        "prompt": "If Maya ______ more free evenings, she would sign up for a ceramics course.",
        "options": ["has", "had", "will have", "would have"],
        "correctIndex": 1,
        "explanation": "Ana cümlede 'would sign up' bulunduğundan cümle Type 2'dir. Bu nedenle if-clause içinde Past Simple biçimi ('had') kullanılmalıdır.",
        "distractors": {
          "0": "'has' Present Simple olup 'would sign up' ile tip uyumu oluşturmaz.",
          "2": "Koşul yan cümlesinde 'will have' kullanılmaz.",
          "3": "Type 2'de 'would' yalnızca ana cümlede yer alır, if-clause içinde değil."
        },
        "rule": "Type 2 if-clause'da Present/will/would değil Past Simple kullanılır."
      },
      {
        "id": "gen-cp-06",
        "unit": "conditionals-passive",
        "level": "B2",
        "difficulty": "İleri",
        "context": null,
        "prompt": "If the crew had checked the maritime forecast, they ______ the harbour during the gale.",
        "options": ["won't leave", "wouldn't leave", "hadn't left", "wouldn't have left"],
        "correctIndex": 3,
        "explanation": "If-clause'da 'had checked' (Past Perfect) olduğu için geçmişte gerçekleşmemiş varsayımsal bir sonucu (Type 3) anlatıyoruz. Ana cümle 'wouldn't have + V3' ('wouldn't have left') olmalıdır.",
        "distractors": {
          "0": "'won't leave' Type 1 gelecek yapısıdır; geçmişteki 'had checked' ile uyuşmaz.",
          "1": "'wouldn't leave' Type 2 şimdiki/genel varsayımsal sonuçtur; geçmişteki belirli bir olayı anlatmaz.",
          "2": "'hadn't left' Past Perfect'tir ve Type 3 ana cümlesinde 'would/could + have + V3' yerine kullanılmaz."
        },
        "rule": "Type 3 (geçmiş pişmanlık/varsayım): If + had + V3, would (not) have + V3."
      },
      {
        "id": "gen-cp-07",
        "unit": "conditionals-passive",
        "level": "B2",
        "difficulty": "İleri",
        "context": null,
        "prompt": "If you ______ my voice message earlier, you could have caught the express train.",
        "options": ["had heard", "heard", "have heard", "would have heard"],
        "correctIndex": 0,
        "explanation": "Ana cümledeki 'could have caught' geçmişe dönük gerçekleşmemiş bir imkânı (Type 3) gösterir. Bu yüzden if-clause içinde Past Perfect ('had heard') kullanılmalıdır.",
        "distractors": {
          "1": "'heard' Past Simple'dır; geçmişteki gerçekleşmemiş bir koşul (Type 3) için yeterli değildir.",
          "2": "'have heard' Present Perfect olup geçmiş varsayım cümlesinin if-clause'unda kullanılmaz.",
          "3": "Type 3'te 'would have' ana cümlede olur; if-clause içinde 'had + V3' gerekir."
        },
        "rule": "Type 3: Ana cümlede would/could/might have + V3 varsa if-clause'da had + V3."
      },
      {
        "id": "gen-cp-08",
        "unit": "conditionals-passive",
        "level": "B2",
        "difficulty": "İleri",
        "context": null,
        "prompt": "If Sam hadn't accepted that research fellowship, he ______ in Tokyo right now.",
        "options": ["wouldn't have lived", "won't live", "wouldn't be living", "hadn't lived"],
        "correctIndex": 2,
        "explanation": "Bu bir karma koşul cümlesidir (Mixed Conditional): geçmişteki bir koşulun ('hadn't accepted') şu anki ('right now') sonucunu anlatır. Bu yüzden ana cümlede 'wouldn't be living' kullanılır.",
        "distractors": {
          "0": "'wouldn't have lived' sonucu geçmişte bitmiş gibi gösterir; 'right now' ifadesiyle çelişir.",
          "1": "'won't live' gelecek zaman Type 1 yapısıdır; 'hadn't accepted' ile uyumsuzdur.",
          "3": "'hadn't lived' bir ana cümle yapısı değildir."
        },
        "rule": "Mixed Conditional (geçmiş koşul → şimdiki sonuç): If + had + V3, would (be) + V1/V-ing."
      },
      {
        "id": "gen-cp-09",
        "unit": "conditionals-passive",
        "level": "B2",
        "difficulty": "Orta",
        "context": null,
        "prompt": "You can borrow the telescope ______ you bring it back to the lab before Friday.",
        "options": ["unless", "as long as", "even though", "in case"],
        "correctIndex": 1,
        "explanation": "'as long as' 'yeter ki / ... şartıyla' anlamı taşır. Teleskopu ödünç almanın şartı Cuma'dan önce geri getirmektir.",
        "distractors": {
          "0": "'unless' ('...madıkça') anlamı tersine çevirir ve 'geri getirmediğin sürece ödünç alabilirsin' gibi mantıksız bir cümle kurar.",
          "2": "'even though' zıtlık bildirir ('...e rağmen') ve koşul anlamı taşımaz.",
          "3": "'in case' önlem bildirir ('...olursa diye'); izin şartını ifade etmez."
        },
        "rule": "'if' yerine olumlu şart vurgusu için 'as long as / provided that' kullanılır."
      },
      {
        "id": "gen-cp-10",
        "unit": "conditionals-passive",
        "level": "B1",
        "difficulty": "Temel",
        "context": null,
        "prompt": "Cold-pressed olive oil from this valley ______ in small family workshops.",
        "options": ["is produced", "produces", "is producing", "has produced"],
        "correctIndex": 0,
        "explanation": "Özne ('olive oil') üreten değil, üretilen nesnedir. Genel bir süreci edilgen olarak anlatmak için Present Simple Passive ('is produced') kullanılır.",
        "distractors": {
          "1": "'produces' etken fiildir; zeytinyağı kendi kendini üretemez.",
          "2": "'is producing' etken şimdiki zamandır; özneyle anlam uyumsuzluğu yaratır.",
          "3": "'has produced' etken yapıdır ve nesne gerektirir."
        },
        "rule": "Genel edilgen süreç: am/is/are + V3."
      },
      {
        "id": "gen-cp-11",
        "unit": "conditionals-passive",
        "level": "B1",
        "difficulty": "Temel",
        "context": null,
        "prompt": "The original wooden theatre ______ during a severe winter storm in 1928.",
        "options": ["destroyed", "has been destroyed", "is destroyed", "was destroyed"],
        "correctIndex": 3,
        "explanation": "'in 1928' kesin geçmiş bir tarihtir ve tiyatro eylemden etkilenen öznedir. Bu nedenle Past Simple Passive ('was destroyed') kullanılmalıdır.",
        "distractors": {
          "0": "'destroyed' etkendir; tiyatronun başka bir şeyi yıktığı anlamına gelir.",
          "1": "'has been destroyed' Present Perfect Passive olup 'in 1928' gibi kesin geçmiş tarihle kullanılmaz.",
          "2": "'is destroyed' geniş zaman edilgen biçimidir; 1928 tarihiyle uyumsuzdur."
        },
        "rule": "Kesin geçmiş zamanda edilgen yapı: was/were + V3."
      },
      {
        "id": "gen-cp-12",
        "unit": "conditionals-passive",
        "level": "B1",
        "difficulty": "Orta",
        "context": null,
        "prompt": "Please use the side entrance because the main lobby ______ this week.",
        "options": ["is renovating", "renovates", "is being renovated", "has renovated"],
        "correctIndex": 2,
        "explanation": "Eylemin bu hafta içinde hâlen yapılmakta olduğunu ve öznenin ('the main lobby') bundan etkilendiğini göstermek için Present Continuous Passive ('is being renovated') kullanılır.",
        "distractors": {
          "0": "'is renovating' etken yapıdır; lobi kendi kendini yenileyemez.",
          "1": "'renovates' hem etkendir hem de geniş zaman olduğu için geçici yenileme sürecini vermez.",
          "3": "'has renovated' etken yapıdır ve özneyle uyuşmaz."
        },
        "rule": "Şu anda / bu dönem yapılmakta olan edilgen eylem: am/is/are + being + V3."
      },
      {
        "id": "gen-cp-13",
        "unit": "conditionals-passive",
        "level": "B1",
        "difficulty": "Orta",
        "context": null,
        "prompt": "All submitted travel claims ______ by the finance coordinator.",
        "options": ["have reviewed", "have been reviewed", "are reviewing", "were review"],
        "correctIndex": 1,
        "explanation": "Özne ('all submitted travel claims') çoğuldur ve 'by the finance coordinator' ifadesi cümlenin edilgen olduğunu açıkça gösterir. Bu yüzden Present Perfect Passive ('have been reviewed') doğrudur.",
        "distractors": {
          "0": "'have reviewed' etkendir; taleplerin koordinatörü incelediği gibi ters bir anlam çıkar.",
          "2": "'are reviewing' etken yapıdır.",
          "3": "'were review' dilbilgisi olarak hatalıdır; edilgen yapıda fiilin 3. hali ('reviewed') gerekir."
        },
        "rule": "Present Perfect Passive: have/has + been + V3."
      },
      {
        "id": "gen-cp-14",
        "unit": "conditionals-passive",
        "level": "B1",
        "difficulty": "Orta",
        "context": null,
        "prompt": "The winning photographs ______ at the harbour gallery next month.",
        "options": ["will be displayed", "will display", "are displaying", "were displayed"],
        "correctIndex": 0,
        "explanation": "'next month' gelecek zamanı, fotoğrafların sergilenmesi ise edilgenliği gerektirir. Doğru yapı Future Passive ('will be displayed') olur.",
        "distractors": {
          "1": "'will display' etken yapıdır; fotoğraflar bir şeyi sergilemez, sergilenir.",
          "2": "'are displaying' etken yapıdır.",
          "3": "'were displayed' geçmiş zaman edilgendir; 'next month' ifadesiyle çelişir."
        },
        "rule": "Future Passive: will + be + V3."
      },
      {
        "id": "gen-cp-15",
        "unit": "conditionals-passive",
        "level": "B2",
        "difficulty": "Orta",
        "context": null,
        "prompt": "Fragile optical lenses ______ in padded crates before international shipping.",
        "options": ["must pack", "must be packing", "must have packed", "must be packed"],
        "correctIndex": 3,
        "explanation": "Zorunluluk bildiren kip ('must') ile edilgen çatı birleştiğinde 'must be + V3' ('must be packed') yapısı kullanılır.",
        "distractors": {
          "0": "'must pack' etkendir; mercekler kendi kendini paketleyemez.",
          "1": "'must be packing' etken devamlı yapıdır; burada edilgen anlam gerekir.",
          "2": "'must have packed' geçmişe dair güçlü bir etken çıkarım ifade eder."
        },
        "rule": "Modal Passive: modal (must/can/should) + be + V3."
      },
      {
        "id": "gen-cp-16",
        "unit": "conditionals-passive",
        "level": "B2",
        "difficulty": "İleri",
        "context": null,
        "prompt": "When we reached the box office, every single seat for the premiere ______ already.",
        "options": ["has been sold", "is sold", "had been sold", "was selling"],
        "correctIndex": 2,
        "explanation": "Geçmişteki bir andan ('When we reached') daha önce tamamlanmış edilgen eylemi anlatmak için Past Perfect Passive ('had been sold') kullanılır.",
        "distractors": {
          "0": "'has been sold' Present Perfect Passive olup geçmişteki 'reached' fiiliyle uyumsuzdur.",
          "1": "'is sold' şimdiki/genel edilgen biçimidir; geçmiş anlatıma uymaz.",
          "3": "'was selling' etken yapıdır; koltukların kendi kendine satıldığını gösteremez."
        },
        "rule": "Geçmişten önceki edilgen olay: had + been + V3."
      },
      {
        "id": "gen-cp-17",
        "unit": "conditionals-passive",
        "level": "B2",
        "difficulty": "İleri",
        "context": null,
        "prompt": "The bronze coin found near the harbour ______ to date back to the fourth century BCE.",
        "options": ["believes", "is believed", "is believing", "has believed"],
        "correctIndex": 1,
        "explanation": "Akademik ve haber dilinde genel kanıları bildirirken 'is believed to + V1' edilgen aktarma yapısı kullanılır.",
        "distractors": {
          "0": "'believes' etken fiildir; bir madeni para inanamaz.",
          "2": "'is believing' hem etkendir hem de durum fiili kuralına aykırıdır.",
          "3": "'has believed' etken yapıdır ve özneyle uyumsuzdur."
        },
        "rule": "Edilgen aktarma yapısı: Özne + is/are + believed/said/thought + to + V1."
      },
      {
        "id": "gen-cp-18",
        "unit": "conditionals-passive",
        "level": "B2",
        "difficulty": "İleri",
        "context": null,
        "prompt": "Every volunteer at the festival ______ a complimentary pass to the science museum.",
        "options": ["was given", "gave", "was giving", "has giving"],
        "correctIndex": 0,
        "explanation": "'give' iki nesneli bir fiildir. Edilgen cümlede alıcı ('every volunteer') özne olduğunda 'was given + nesne' ('a complimentary pass') yapısı kurulur.",
        "distractors": {
          "1": "'gave' gönüllünün müzeye geçiş kartı verdiğini ima eder; anlam bağlamla ters düşer.",
          "2": "'was giving' etken devamlı yapıdır.",
          "3": "'has giving' dilbilgisi açısından hatalı bir birleşimdir."
        },
        "rule": "İki nesneli fiillerde (give, offer, send) kişi özneye geçerek edilgen kurulur: was/were given + nesne."
      },

      /* ═══════════════════════════════════════════════════
         UNIT 3: modals-clauses (B1–B2, 18 questions)
      ═══════════════════════════════════════════════════ */
      {
        "id": "gen-mc-01",
        "unit": "modals-clauses",
        "level": "B1",
        "difficulty": "Temel",
        "context": null,
        "prompt": "Attendance is completely optional, so you ______ come to Saturday's review session.",
        "options": ["mustn't", "can't", "don't have to", "shouldn't"],
        "correctIndex": 2,
        "explanation": "Katılımın isteğe bağlı olması zorunluluk olmadığını gösterir. 'Gerek yok, zorunlu değilsin' anlamı 'don't have to' ile verilir.",
        "distractors": {
          "0": "'mustn't' kesin yasak bildirir ('gelmemelisin / gelmen yasak'); isteğe bağlı anlamla çelişir.",
          "1": "'can't' imkânsızlık veya izin yokluğu ifade eder.",
          "3": "'shouldn't' olumsuz tavsiye ('gelmemen daha iyi') verir; tarafsız bir zorunluluk yokluğu bildirmez."
        },
        "rule": "don't have to = zorunluluk yok · mustn't = yasak."
      },
      {
        "id": "gen-mc-02",
        "unit": "modals-clauses",
        "level": "B1",
        "difficulty": "Temel",
        "context": null,
        "prompt": "For safety reasons, passengers ______ leave baggage unattended near the boarding gates.",
        "options": ["mustn't", "don't have to", "needn't", "might not"],
        "correctIndex": 0,
        "explanation": "Güvenlik gerekçesiyle konulan kesin yasağı ifade etmek için 'mustn't' kullanılır.",
        "distractors": {
          "1": "'don't have to' 'bırakmak zorunda değilsin' anlamına gelir; güvenlik yasağını ifade etmez.",
          "2": "'needn't' gereksizlik bildirir, yasak değil.",
          "3": "'might not' olasılık ('bırakmayabilir') anlamı taşır."
        },
        "rule": "Resmi kurallar ve güvenlik yasakları için 'mustn't' kullanılır."
      },
      {
        "id": "gen-mc-03",
        "unit": "modals-clauses",
        "level": "B1",
        "difficulty": "Temel",
        "context": null,
        "prompt": "You look exhausted after that twelve-hour shift; you ______ get some proper sleep tonight.",
        "options": ["mustn't", "might not", "hadn't", "should"],
        "correctIndex": 3,
        "explanation": "Birine iyi niyetli tavsiye ve öneri verirken en doğal kip 'should' ('...malısın') olur.",
        "distractors": {
          "0": "'mustn't' yasaklama anlamı verir; uyuması için öneride bulunulan cümleye terstir.",
          "1": "'might not' olasılık bildirir ve tavsiye cümlesine uymaz.",
          "2": "'hadn't' bu şekilde tek başına tavsiye kipi olarak kullanılamaz."
        },
        "rule": "Tavsiye ve öneri vermek için should / shouldn't + V1."
      },
      {
        "id": "gen-mc-04",
        "unit": "modals-clauses",
        "level": "B1",
        "difficulty": "Orta",
        "context": null,
        "prompt": "The lights in the studio are still on and her coat is on the chair — the architect ______ still be inside.",
        "options": ["can't", "must", "shouldn't", "needn't"],
        "correctIndex": 1,
        "explanation": "Mevcut kanıtlara (açık ışıklar, sandalyedeki palto) dayanarak yapılan güçlü olumlu çıkarım 'must' ('olmalı') ile kurulur.",
        "distractors": {
          "0": "'can't' güçlü olumsuz çıkarım ('olamaz') bildirir; kanıtlar içeride olduğunu gösteriyor.",
          "2": "'shouldn't' tavsiye bildirir; kanıta dayalı çıkarım yapmaz.",
          "3": "'needn't' zorunluluk yokluğu anlamındadır."
        },
        "rule": "Güçlü şimdiki çıkarım (kanıta dayalı): must be (olumlu) / can't be (olumsuz)."
      },
      {
        "id": "gen-mc-05",
        "unit": "modals-clauses",
        "level": "B1",
        "difficulty": "Orta",
        "context": null,
        "prompt": "That ______ be Elena across the street; she sent me a boarding pass from Lisbon an hour ago.",
        "options": ["must", "should", "can't", "might"],
        "correctIndex": 2,
        "explanation": "Lizbon'da olduğuna dair kesin bilgi bulunduğundan karşıdaki kişinin Elena olması imkânsızdır. Şimdiki olumsuz çıkarım 'can't' ('olamaz') ile yapılır.",
        "distractors": {
          "0": "'must' tam tersi şekilde 'kesinlikle o olmalı' anlamı verir.",
          "1": "'should' beklenti veya tavsiye ifade eder; imkânsızlık bildirmez.",
          "3": "'might' 'olabilir' diyerek belirsiz bir olasılık taşır; kanıtla çelişir."
        },
        "rule": "Bir durumun şu an imkânsız olduğuna dair çıkarım: can't + V1."
      },
      {
        "id": "gen-mc-06",
        "unit": "modals-clauses",
        "level": "B1",
        "difficulty": "Orta",
        "context": null,
        "prompt": "Pack a light sweater in your daypack because it ______ turn breezy by the lake.",
        "options": ["might", "mustn't", "can't", "has to"],
        "correctIndex": 0,
        "explanation": "Kesin olmayan gelecek/genel olasılığı belirtmek için 'might' ('...olabilir / esebilir') kullanılır.",
        "distractors": {
          "1": "'mustn't' yasak bildirir; hava durumu için kullanılamaz.",
          "2": "'can't' imkânsızlık anlatır; kazak almayı öneren cümleyle çelişir.",
          "3": "'has to' dışsal zorunluluk bildirir; hava tahmini olasılığını karşılamaz."
        },
        "rule": "Zayıf veya belirsiz olasılık: might / could + V1."
      },
      {
        "id": "gen-mc-07",
        "unit": "modals-clauses",
        "level": "B2",
        "difficulty": "İleri",
        "context": null,
        "prompt": "We ______ booked the ferry seats last week; now every cabin is completely sold out.",
        "options": ["must have", "can't have", "needn't have", "should have"],
        "correctIndex": 3,
        "explanation": "Geçmişte yapılmadığı için pişmanlık duyulan doğru hareket 'should have + V3' ('ayırtmalıydık') ile ifade edilir.",
        "distractors": {
          "0": "'must have' geçmişte kesin yapıldığı çıkarımını verir; biletlerin tükendiği gerçeğiyle uyuşmaz.",
          "1": "'can't have' 'ayırtmış olamayız' anlamı taşır; pişmanlık vurgusu yapmaz.",
          "2": "'needn't have' 'ayırtmamıza gerek yoktu (ama boşuna ayırttık)' anlamındadır."
        },
        "rule": "Geçmiş pişmanlık veya eleştiri: should have + V3."
      },
      {
        "id": "gen-mc-08",
        "unit": "modals-clauses",
        "level": "B2",
        "difficulty": "İleri",
        "context": null,
        "prompt": "The garden bench is drenched and full of puddles — it ______ rained heavily overnight.",
        "options": ["should have", "must have", "can't have", "might not have"],
        "correctIndex": 1,
        "explanation": "Şu anki net kanıtlara (ıslak bank, su birikintileri) bakarak geçmişte yaşanmış bir olay hakkında güçlü çıkarım yaparken 'must have + V3' kullanılır.",
        "distractors": {
          "0": "'should have' tavsiye/eleştiri bildirir; hava durumuyla ilgili çıkarım için kullanılmaz.",
          "2": "'can't have' 'yağmış olamaz' anlamı verir ve su birikintileriyle çelişir.",
          "3": "'might not have' 'yağmamış olabilir' anlamıyla kanıtla ters düşer."
        },
        "rule": "Geçmişe dair kanıtlı güçlü çıkarım: must have + V3."
      },
      {
        "id": "gen-mc-09",
        "unit": "modals-clauses",
        "level": "B2",
        "difficulty": "İleri",
        "context": null,
        "prompt": "Owen ______ scratched the conference table; he was working remotely from home all week.",
        "options": ["must have", "should have", "can't have", "would have"],
        "correctIndex": 2,
        "explanation": "Tüm hafta evden çalıştığı bilindiğinden masayı onun çizmiş olması imkânsızdır. Geçmişe dair imkânsızlık çıkarımı 'can't have + V3' ile yapılır.",
        "distractors": {
          "0": "'must have' tam zıt anlam ('kesin o çizmiş olmalı') verir.",
          "1": "'should have' 'çizmesi gerekirdi' gibi mantıksız bir tavsiye anlamı doğurur.",
          "3": "'would have' bir koşul cümlesinin varsayımsal sonucudur; bu kanıtlı çıkarıma uymaz."
        },
        "rule": "Geçmişte imkânsız olduğu düşünülen olay: can't/couldn't have + V3."
      },
      {
        "id": "gen-mc-10",
        "unit": "modals-clauses",
        "level": "B2",
        "difficulty": "Orta",
        "context": null,
        "prompt": "You ______ bought extra coffee beans — we already have two unopened bags in the pantry.",
        "options": ["needn't have", "must have", "should have", "can't have"],
        "correctIndex": 0,
        "explanation": "Bir eylemin aslında gereksiz olmasına rağmen yapılmış olduğunu belirtmek için 'needn't have + V3' ('almana gerek yoktu ama almışsın') kullanılır.",
        "distractors": {
          "1": "'must have' geçmişe dair güçlü çıkarım bildirir.",
          "2": "'should have' 'almalıydın' anlamına gelir; kilerde zaten iki paket olduğu için çelişir.",
          "3": "'can't have' 'almış olamazsın' anlamında olumsuz çıkarım yapar."
        },
        "rule": "needn't have + V3 = gerek yoktu (ama yapıldı)."
      },
      {
        "id": "gen-mc-11",
        "unit": "modals-clauses",
        "level": "B1",
        "difficulty": "Temel",
        "context": null,
        "prompt": "The marine biologist ______ guided our boat tour explained how seagrass protects coastlines.",
        "options": ["which", "whose", "where", "who"],
        "correctIndex": 3,
        "explanation": "Nitelenen isim bir insan ('the marine biologist') olduğu ve yan cümlede özne görevi gördüğü için 'who' kullanılır.",
        "distractors": {
          "0": "'which' insan dışı varlık ve nesneler için kullanılır.",
          "1": "'whose' iyelik bildirir ve arkasından bir isim gelmelidir (ör. whose book).",
          "2": "'where' yer bildiren bağlaçtır; 'guided' fiilinin öznesi olamaz."
        },
        "rule": "İnsanları niteleyen özne relative pronoun = who."
      },
      {
        "id": "gen-mc-12",
        "unit": "modals-clauses",
        "level": "B1",
        "difficulty": "Temel",
        "context": null,
        "prompt": "Her latest documentary, ______ was filmed in northern Norway, won two festival awards.",
        "options": ["that", "which", "who", "where"],
        "correctIndex": 1,
        "explanation": "Virgüller arasına alınmış ek bilgi cümlesi (non-defining relative clause) bir nesneyi ('documentary') nitelediğinde yalnızca 'which' kullanılır; 'that' kullanılmaz.",
        "distractors": {
          "0": "'that' virgülle ayrılan non-defining relative clause'larda kullanılamaz.",
          "2": "'who' yalnızca insanlar için kullanılır.",
          "3": "'where' yer bağlacıdır; burada fiilin öznesi ('was filmed') gereklidir."
        },
        "rule": "Non-defining relative clause (virgüllü) + nesne → which ('that' yasak!)."
      },
      {
        "id": "gen-mc-13",
        "unit": "modals-clauses",
        "level": "B1",
        "difficulty": "Orta",
        "context": null,
        "prompt": "Could you contact the cyclist ______ folding bike was left near the reception desk?",
        "options": ["who", "which", "whose", "where"],
        "correctIndex": 2,
        "explanation": "Bisikletin o bisikletçiye ait olduğu (iyelik) anlatılmaktadır. 'folding bike' isim öbeğinin önüne iyelik bildiren 'whose' getirilir.",
        "distractors": {
          "0": "'who' özne/nesne yerine geçer; sahiplik bildirmez.",
          "1": "'which' nesneler içindir ve iyelik ifade etmez.",
          "3": "'where' yer bildirir; bir ismin sahibini bağlamaz."
        },
        "rule": "İyelik (sahiplik) bildiren relative clause: whose + isim."
      },
      {
        "id": "gen-mc-14",
        "unit": "modals-clauses",
        "level": "B1",
        "difficulty": "Orta",
        "context": null,
        "prompt": "That corner bakery is the place ______ my parents used to pick up warm rye bread every Sunday.",
        "options": ["where", "which", "whose", "who"],
        "correctIndex": 0,
        "explanation": "Yan cümlede 'pick up warm rye bread' eyleminin gerçekleştiği yer ('at that place') ifade edildiğinden 'where' kullanılır.",
        "distractors": {
          "1": "'which' bu cümlede 'in/at' edatı olmadan yer zarfı görevi göremez.",
          "2": "'whose' iyelik bildirir ve devamında bir isim gerektirir.",
          "3": "'who' yalnızca kişiler için kullanılır."
        },
        "rule": "Bir eylemin gerçekleştiği mekânı nitelemek için: where (= in/at which)."
      },
      {
        "id": "gen-mc-15",
        "unit": "modals-clauses",
        "level": "B2",
        "difficulty": "Orta",
        "context": null,
        "prompt": "I vividly remember the afternoon ______ the sudden storm knocked out the streetlights.",
        "options": ["which", "where", "whose", "when"],
        "correctIndex": 3,
        "explanation": "'the afternoon' bir zaman ifadesidir. Fırtınanın gerçekleştiği zaman dilimini bağlamak için 'when' kullanılır.",
        "distractors": {
          "0": "'which' edatsız ('on which') kullanıldığında 'the afternoon' zaman zarfının yerini tutamaz.",
          "1": "'where' mekân içindir, zaman ifadeleri için kullanılmaz.",
          "2": "'whose' sahiplik bildirir."
        },
        "rule": "Zaman bildiren isimleri (the day, the year, the afternoon) nitelemek için: when."
      },
      {
        "id": "gen-mc-16",
        "unit": "modals-clauses",
        "level": "B2",
        "difficulty": "İleri",
        "context": null,
        "prompt": "Dr. Halvorsen, ______ retired from the department last spring, still mentors graduate researchers.",
        "options": ["that", "who", "whom", "whose"],
        "correctIndex": 1,
        "explanation": "Virgüllerle ayrılmış ek bilgi cümlesinde bir kişiyi ('Dr. Halvorsen') özne olarak nitelemek için 'who' kullanılır.",
        "distractors": {
          "0": "'that' virgülle ayrılan non-defining relative clause'larda kullanılmaz.",
          "2": "'whom' yalnızca nesne konumunda kullanılır; burada 'retired' fiilinin öznesi gereklidir.",
          "3": "'whose' iyelik bildirir ve ardından isim ister."
        },
        "rule": "Non-defining relative clause (virgüllü) + kişi özne → who."
      },
      {
        "id": "gen-mc-17",
        "unit": "modals-clauses",
        "level": "B2",
        "difficulty": "İleri",
        "context": null,
        "prompt": "The regional train was delayed by two hours, ______ meant we missed the opening keynote.",
        "options": ["what", "that", "which", "where"],
        "correctIndex": 2,
        "explanation": "Bir önceki cümlenin tamamını (trenin iki saat gecikmesi olayını) niteleyen virgülden sonraki bağlaç her zaman 'which' olur.",
        "distractors": {
          "0": "'what' virgülden sonra önceki tüm cümleye gönderme yapan bir relative pronoun olarak kullanılmaz.",
          "1": "'that' virgülden sonra (non-defining) kullanılamaz.",
          "3": "'where' yalnızca yer bildirir."
        },
        "rule": "Önceki cümlenin tamamına gönderme yapmak için: , which + fiil."
      },
      {
        "id": "gen-mc-18",
        "unit": "modals-clauses",
        "level": "B2",
        "difficulty": "İleri",
        "context": null,
        "prompt": "The environmental grant ______ our laboratory applied was finally approved yesterday.",
        "options": ["for which", "which for", "for that", "for who"],
        "correctIndex": 0,
        "explanation": "'apply for something' (bir şeye başvurmak) fiilinde edat resmi İngilizcede relative pronoun'un hemen önüne alınır: 'for which'.",
        "distractors": {
          "1": "Edat relative pronoun'un arkasına değil önüne ('for which') gelir.",
          "2": "Edatlardan hemen sonra 'that' kullanılmaz.",
          "3": "'for who' hem nesne/kişi uyumsuzluğu ('grant' bir nesnedir) hem de edat sonrası yapı açısından yanlıştır."
        },
        "rule": "Resmi edatlı relative clause: preposition + which (nesne) / whom (kişi)."
      },

      /* ═══════════════════════════════════════════════════
         UNIT 4: phrasal-vocab (B1–B2, 18 questions)
      ═══════════════════════════════════════════════════ */
      {
        "id": "gen-pv-01",
        "unit": "phrasal-vocab",
        "level": "B1",
        "difficulty": "Temel",
        "context": null,
        "prompt": "Due to the heavy fog, the organisers decided to ______ the outdoor screening until Sunday.",
        "options": ["take off", "put off", "turn on", "give in"],
        "correctIndex": 1,
        "explanation": "'put off' bir etkinliği veya görevi ileri bir tarihe 'ertelemek' (postpone) anlamına gelir.",
        "distractors": {
          "0": "'take off' uçağın kalkması veya kıyafet çıkarmak anlamındadır.",
          "2": "'turn on' elektronik bir cihazı açmak demektir.",
          "3": "'give in' pes etmek, boyun eğmek anlamı taşır."
        },
        "rule": "put off = ertelemek (postpone)."
      },
      {
        "id": "gen-pv-02",
        "unit": "phrasal-vocab",
        "level": "B1",
        "difficulty": "Temel",
        "context": null,
        "prompt": "Let's stop at the next village because the camper van is about to ______ petrol.",
        "options": ["keep up with", "look forward to", "put up with", "run out of"],
        "correctIndex": 3,
        "explanation": "'run out of' bir kaynağın (benzin, zaman, kâğıt vb.) 'tükenmek üzere olması / bitmesi' anlamını taşır.",
        "distractors": {
          "0": "'keep up with' birine veya bir hıza ayak uydurmak demektir.",
          "1": "'look forward to' bir şeyi dört gözle beklemek anlamındadır.",
          "2": "'put up with' rahatsız edici bir şeye katlanmak demektir."
        },
        "rule": "run out of + isim = ... kalmamak / tükenmek."
      },
      {
        "id": "gen-pv-03",
        "unit": "phrasal-vocab",
        "level": "B1",
        "difficulty": "Temel",
        "context": null,
        "prompt": "Although the salary was generous, Clara chose to ______ the offer because it required weekly relocation.",
        "options": ["turn down", "bring back", "take after", "set off"],
        "correctIndex": 0,
        "explanation": "'turn down' bir teklifi, daveti veya başvuruyu 'reddetmek' (reject) anlamına gelir.",
        "distractors": {
          "1": "'bring back' geri getirmek veya eski bir şeyi yeniden canlandırmak anlamındadır.",
          "2": "'take after' aile büyüğüne benzemek demektir.",
          "3": "'set off' yola çıkmak anlamı taşır."
        },
        "rule": "turn down = reddetmek (ayrıca sesi kısmak)."
      },
      {
        "id": "gen-pv-04",
        "unit": "phrasal-vocab",
        "level": "B1",
        "difficulty": "Orta",
        "context": null,
        "prompt": "Whenever I encounter an unfamiliar technical term, I ______ in a reliable glossary.",
        "options": ["look up it", "take it up", "look it up", "turn it up"],
        "correctIndex": 2,
        "explanation": "Sözlükte veya kaynakta bilgi aramak 'look up' ile ifade edilir. Ayrılabilir phrasal verb'lerde nesne zamir ('it') ise her zaman fiil ile edatın arasına konur: 'look it up'.",
        "distractors": {
          "0": "Zamir nesneler ('it/them') ayrılabilir phrasal verb'lerde sona konulamaz ('look up it' hatalıdır).",
          "1": "'take up' yeni bir hobiye başlamak veya yer/zaman kaplamak anlamındadır.",
          "3": "'turn up' sesi açmak ya da beklenmedik şekilde ortaya çıkmak demektir."
        },
        "rule": "Ayrılabilir phrasal verb + zamir → fiil + zamir + particle (look it up)."
      },
      {
        "id": "gen-pv-05",
        "unit": "phrasal-vocab",
        "level": "B1",
        "difficulty": "Orta",
        "context": null,
        "prompt": "Engineers are examining the logs to ______ why the backup server stopped responding overnight.",
        "options": ["drop off", "find out", "break down", "call off"],
        "correctIndex": 1,
        "explanation": "'find out' araştırarak bir bilgiyi veya nedeni 'öğrenmek / ortaya çıkarmak' anlamına gelir.",
        "distractors": {
          "0": "'drop off' birini/bir şeyi bir yere bırakmak veya uyuyakalmak anlamındadır.",
          "2": "'break down' makinenin arızalanması veya bozulması demektir; 'nedenini incelemek' bağlamına uymaz.",
          "3": "'call off' planlanmış bir etkinliği iptal etmek demektir."
        },
        "rule": "find out = araştırıp öğrenmek / keşfetmek."
      },
      {
        "id": "gen-pv-06",
        "unit": "phrasal-vocab",
        "level": "B1",
        "difficulty": "Orta",
        "context": null,
        "prompt": "It took Tomas nearly ten days to ______ the cold he caught on the overnight flight.",
        "options": ["get off", "get along", "get through", "get over"],
        "correctIndex": 3,
        "explanation": "'get over' bir hastalıktan, şoktan veya zorluktan 'iyileşmek / atlatmak' anlamına gelir.",
        "distractors": {
          "0": "'get off' otobüsten/trenden inmek demektir.",
          "1": "'get along' biriyle iyi geçinmek anlamındadır.",
          "2": "'get through' telefonla ulaşmak veya bir işi bitirmek anlamı taşır."
        },
        "rule": "get over = iyileşmek / atlatmak (hastalık, hayal kırıklığı vb.)."
      },
      {
        "id": "gen-pv-07",
        "unit": "phrasal-vocab",
        "level": "B2",
        "difficulty": "Orta",
        "context": null,
        "prompt": "The ecology department plans to ______ a three-year survey on urban bird populations.",
        "options": ["carry out", "show off", "fade away", "look after"],
        "correctIndex": 0,
        "explanation": "Akademik ve resmi bağlamda araştırma, anket veya deney 'yürütmek / gerçekleştirmek' için 'carry out' kullanılır.",
        "distractors": {
          "1": "'show off' gösteriş yapmak anlamındadır.",
          "2": "'fade away' yavaşça solmak veya kaybolmak demektir.",
          "3": "'look after' birine bakmak / ilgilenmek anlamı taşır."
        },
        "rule": "carry out + research / survey / experiment = yürütmek, gerçekleştirmek."
      },
      {
        "id": "gen-pv-08",
        "unit": "phrasal-vocab",
        "level": "B2",
        "difficulty": "İleri",
        "context": null,
        "prompt": "After several hours of testing, the designers finally ______ a lighter hinge for the folding scooter.",
        "options": ["gave away", "ran into", "came up with", "fell apart"],
        "correctIndex": 2,
        "explanation": "'come up with' bir fikir, çözüm veya tasarım 'bulmak / geliştirmek / ortaya koymak' anlamındadır.",
        "distractors": {
          "0": "'gave away' ücretsiz dağıtmak veya bir sırrı ele vermek demektir.",
          "1": "'ran into' biriyle tesadüfen karşılaşmak veya bir sorunla yüz yüze gelmek anlamındadır.",
          "3": "'fell apart' parçalara ayrılmak veya çökmek demektir."
        },
        "rule": "come up with + idea / plan / solution = yeni bir fikir/çözüm üretmek."
      },
      {
        "id": "gen-pv-09",
        "unit": "phrasal-vocab",
        "level": "B2",
        "difficulty": "İleri",
        "context": null,
        "prompt": "During the committee meeting, Nora hesitated to ______ the rising cost of lab supplies.",
        "options": ["put aside", "bring up", "turn out", "wear off"],
        "correctIndex": 1,
        "explanation": "'bring up' bir toplantıda veya sohbette yeni bir konuyu 'gündeme getirmek / açmak' anlamındadır.",
        "distractors": {
          "0": "'put aside' kenara koymak (para veya zaman ayırmak) anlamındadır.",
          "2": "'turn out' bir şeyin belirli bir şekilde sonuçlanması demektir.",
          "3": "'wear off' bir etkinin (ağrı kesici vb.) yavaşça geçmesi anlamındadır."
        },
        "rule": "bring up + topic / issue = konuyu gündeme getirmek."
      },
      {
        "id": "gen-pv-10",
        "unit": "phrasal-vocab",
        "level": "B2",
        "difficulty": "İleri",
        "context": null,
        "prompt": "Nutritionists often encourage busy commuters to ______ sugary drinks instead of skipping breakfast.",
        "options": ["catch up on", "look down on", "live up to", "cut down on"],
        "correctIndex": 3,
        "explanation": "'cut down on' tüketimi (şeker, kafein, harcama vb.) 'azaltmak' anlamına gelir.",
        "distractors": {
          "0": "'catch up on' birikmiş işi veya uykuyu telafi etmek demektir.",
          "1": "'look down on' birini küçümsemek anlamındadır.",
          "2": "'live up to' beklentileri karşılamak demektir."
        },
        "rule": "cut down on + isim = tüketimi/miktarı azaltmak."
      },
      {
        "id": "gen-pv-11",
        "unit": "phrasal-vocab",
        "level": "B1",
        "difficulty": "Temel",
        "context": null,
        "prompt": "Before we sign the studio lease, we need to ______ a final decision about the floor plan.",
        "options": ["make", "do", "put", "keep"],
        "correctIndex": 0,
        "explanation": "'decision' kelimesiyle kullanılan yerleşik eşdizim (collocation) 'make a decision' (karar vermek) şeklindedir.",
        "distractors": {
          "1": "'do' görev ve çalışma isimleriyle kullanılır (ör. do homework, do research); 'decision' ile kullanılmaz.",
          "2": "'put a decision' doğal bir eşdizim değildir.",
          "3": "'keep a decision' İngilizcede yaygın ve doğru bir kullanım değildir."
        },
        "rule": "Yerleşik eşdizim: make a decision / make a mistake / make progress."
      },
      {
        "id": "gen-pv-12",
        "unit": "phrasal-vocab",
        "level": "B1",
        "difficulty": "Orta",
        "context": null,
        "prompt": "Before launching the mobile app, the team plans to ______ careful research on reader habits.",
        "options": ["make", "take", "do", "say"],
        "correctIndex": 2,
        "explanation": "Araştırma yapmak İngilizcede 'do research' (veya resmi olarak 'conduct research') eşdizimiyle kurulur.",
        "distractors": {
          "0": "'make research' yaygın bir hatadır; 'research' fiil eşdizimi olarak 'do' alır.",
          "1": "'take research' doğal bir eşdizim değildir.",
          "3": "'say research' anlam ve yapı olarak hatalıdır."
        },
        "rule": "Yerleşik eşdizim: do research / do business / do a favour."
      },
      {
        "id": "gen-pv-13",
        "unit": "phrasal-vocab",
        "level": "B1",
        "difficulty": "Orta",
        "context": null,
        "prompt": "Cyclists and drivers should both ______ close attention to wet tram tracks in rainy weather.",
        "options": ["give", "pay", "make", "set"],
        "correctIndex": 1,
        "explanation": "'attention' kelimesine 'dikkat göstermek / dikkat etmek' anlamını veren doğru eşdizim 'pay attention (to)' şeklindedir.",
        "distractors": {
          "0": "İngilizcede 'give attention to' yerine çok daha yerleşik ve doğru yapı 'pay attention to'dur.",
          "2": "'make attention' hatalı bir eşdizimdir.",
          "3": "'set attention' kullanılmaz."
        },
        "rule": "Yerleşik eşdizim: pay (close) attention to something."
      },
      {
        "id": "gen-pv-14",
        "unit": "phrasal-vocab",
        "level": "B2",
        "difficulty": "Orta",
        "context": null,
        "prompt": "First-year students should ______ advantage of the free writing clinic offered at the campus library.",
        "options": ["do", "keep", "put", "take"],
        "correctIndex": 3,
        "explanation": "Bir fırsattan veya imkândan yararlanmak 'take advantage of' eşdizimiyle ifade edilir.",
        "distractors": {
          "0": "'do advantage of' hatalı bir eşdizimdir.",
          "1": "'keep advantage of' İngilizcede kullanılmaz.",
          "2": "'put advantage of' anlam ve yapı açısından hatalıdır."
        },
        "rule": "Yerleşik eşdizim: take advantage of (bir fırsattan/imkândan yararlanmak)."
      },
      {
        "id": "gen-pv-15",
        "unit": "phrasal-vocab",
        "level": "B1",
        "difficulty": "Temel",
        "context": null,
        "prompt": "We switched to this local courier because it is far more ______ than the cheaper delivery options.",
        "options": ["fragile", "careless", "reliable", "temporary"],
        "correctIndex": 2,
        "explanation": "Daha ucuz seçeneklerin yerine tercih edilmesini açıklayan olumlu özellik 'reliable' (güvenilir) sıfatıdır.",
        "distractors": {
          "0": "'fragile' (kırılgan) bir kargo firmasını tercih etme gerekçesi olamaz.",
          "1": "'careless' (dikkatsiz) olumsuz bir anlam taşır.",
          "3": "'temporary' (geçici) kalıcı ve iyi bir hizmet seçimiyle örtüşmez."
        },
        "rule": "reliable = güvenilir, sözünde duran / istikrarlı çalışan."
      },
      {
        "id": "gen-pv-16",
        "unit": "phrasal-vocab",
        "level": "B2",
        "difficulty": "Orta",
        "context": null,
        "prompt": "Adding triple-glazed windows produced a ______ drop in winter heating bills across all twenty flats.",
        "options": ["significant", "hesitant", "shallow", "optional"],
        "correctIndex": 0,
        "explanation": "Akademik ve günlük B2 bağlamında ölçülebilir ve kayda değer bir düşüşü niteleyen kelime 'significant' (önemli / belirgin) olur.",
        "distractors": {
          "1": "'hesitant' (tereddütlü) insanlar için kullanılır; bir düşüşü niteleyemez.",
          "2": "'shallow' (sığ) su veya yüzeysel düşünceler için kullanılır.",
          "3": "'optional' (isteğe bağlı) faturalardaki düşüş miktarını tanımlamaz."
        },
        "rule": "significant (AWL) = kayda değer, önemli, belirgin."
      },
      {
        "id": "gen-pv-17",
        "unit": "phrasal-vocab",
        "level": "B2",
        "difficulty": "İleri",
        "context": null,
        "prompt": "An independent jury will ______ each community proposal for originality, budget, and long-term impact.",
        "options": ["postpone", "evaluate", "exaggerate", "wander"],
        "correctIndex": 1,
        "explanation": "Özgünlük, bütçe ve uzun vadeli etki ölçütlerine göre projeleri 'değerlendirmek' anlamında akademik fiil 'evaluate' kullanılır.",
        "distractors": {
          "0": "'postpone' (ertelemek) ölçütlerle birlikte değerlendirme anlamına uymaz.",
          "2": "'exaggerate' (abartmak) bağımsız bir jürinin görev tanımına aykırıdır.",
          "3": "'wander' (amaçsızca dolaşmak) bağlamla ilgisizdir."
        },
        "rule": "evaluate (AWL) = belirli ölçütlere göre değerlendirmek."
      },
      {
        "id": "gen-pv-18",
        "unit": "phrasal-vocab",
        "level": "B2",
        "difficulty": "İleri",
        "context": null,
        "prompt": "Several small bookshops were ______ to switch to digital receipts until the processing fees dropped.",
        "options": ["generous", "frequent", "accurate", "reluctant"],
        "correctIndex": 3,
        "explanation": "İşlem ücretleri düşene kadar geçiş yapmakta çekingen/isteksiz davranmalarını en doğru anlatan sıfat 'reluctant' (isteksiz, tereddütlü) olur.",
        "distractors": {
          "0": "'generous' (cömert) ücret düşmesini bekleyen işletme davranışını açıklamaz.",
          "1": "'frequent' (sık) 'be frequent to do' yapısıyla kullanılmaz ve anlam uyumsuzdur.",
          "2": "'accurate' (doğru, isabetli) insanların bir kararı erteleme tutumunu vermez."
        },
        "rule": "be reluctant to + V1 = bir şeyi yapmaya isteksiz/çekingen olmak."
      }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
