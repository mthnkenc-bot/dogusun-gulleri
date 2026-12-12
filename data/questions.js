(function (root) {
  "use strict";

  var data = {
  "meta": {
    "brand": "DOĞUŞUN GÜLLERİ",
    "course": "ING 203",
    "subtitle": "Doğuş Üniversitesi · ING 203 Final",
    "isDraft": false,
    "defaultQuizSize": 10,
    "examQuizSize": 20,
    "examMinutes": 30
  },
  "units": [
    {
      "id": "comparatives",
      "label": "Comparatives & as...as",
      "short": "Comparatives",
      "icon": "sliders",
      "description": "Ünite 7 · -er than, more ... than, better/worse ve (not) as ... as karşılaştırmaları."
    },
    {
      "id": "describe",
      "label": "be like & look like",
      "short": "be / look like",
      "icon": "user",
      "description": "Ünite 8 · Kişilik, dış görünüş, aile benzerliği ve kıyafet/sıfat kelimeleri."
    },
    {
      "id": "can-places",
      "label": "can / can't & Places",
      "short": "can & Places",
      "icon": "map-pin",
      "description": "Ünite 9–10 · İzin/yasak, telefon kalıpları, there is/are ve some/any."
    },
    {
      "id": "past",
      "label": "Simple Past (was/were & did)",
      "short": "Simple Past",
      "icon": "clock",
      "description": "Ünite 11 · Geçmiş zaman fiilleri (V2), did/didn't + V1, was/were ve tatil kelimeleri."
    },
    {
      "id": "future-grammar",
      "label": "be going to & Karma Gramer",
      "short": "Going to & Gramer",
      "icon": "calendar",
      "description": "Ünite 12 & Temel Tekrar · Gelecek planları, soru kelimeleri ve Present Simple/Continuous."
    },
    {
      "id": "reading",
      "label": "Okuma & Smart Choice Final",
      "short": "Okuma & Final",
      "icon": "book",
      "description": "Smart Choice 1 Resmi Final · My Vacation in Prague okuma parçası ve True/False analizi."
    }
  ],
  "questions": [
    {
      "id": "fp1-01",
      "unit": "future-grammar",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: ______ is your birthday?\nB: It’s in March.",
      "options": [
        "Where",
        "When",
        "Who",
        "Why",
        "How many"
      ],
      "correctIndex": 1,
      "explanation": "Cevapta 'in March' (Mart ayında) şeklinde bir zaman bilgisi verildiği için zaman soran 'When' (Ne zaman) soru kelimesi kullanılır.",
      "distractors": {
        "0": "'Where' yer/mekan sorar; cevapta ay/zaman belirtilmiş.",
        "2": "'Who' kişi sorar; doğum gününün tarihini sormaz.",
        "3": "'Why' sebep sorar; cevabı 'Because...' yapısında beklenir.",
        "4": "'How many' sayılabilen çoğul isimlerin sayısını sorar."
      },
      "rule": "Zaman ve tarih (in March, on Monday) sorarken 'When' kullanılır."
    },
    {
      "id": "fp1-02",
      "unit": "future-grammar",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: ______ do you go to the gym?\nB: Three times a week.",
      "options": [
        "How often",
        "What",
        "Where",
        "Who",
        "Why"
      ],
      "correctIndex": 0,
      "explanation": "Cevapta 'Three times a week' (Haftada üç kez) şeklinde sıklık ifadesi olduğu için 'How often' (Ne sıklıkla) sorulmalıdır.",
      "distractors": {
        "1": "'What' nesne veya eylem sorar; sıklık ölçmez.",
        "2": "'Where' mekan sorar; burada sıklık bildirilmiş.",
        "3": "'Who' kişi sorar; cevapla uyumsuz.",
        "4": "'Why' neden sorar; sıklık cevabıyla eşleşmez."
      },
      "rule": "'once a day / twice a week / three times a month' gibi sıklık cevapları 'How often' sorusuna gelir."
    },
    {
      "id": "fp1-03",
      "unit": "future-grammar",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: What is she doing now?\nB: ______",
      "options": [
        "She is 20 years old.",
        "She lives in Ankara.",
        "She likes tea.",
        "She is from Spain.",
        "She is cooking dinner."
      ],
      "correctIndex": 4,
      "explanation": "Soru 'now' (şu anda) ile Present Continuous Tense (is + V-ing) sorulduğu için cevap da aynı zamanda kurulu devam eden bir eylem olmalıdır: 'She is cooking dinner.'",
      "distractors": {
        "0": "Yaş bilgisidir; 'How old is she?' sorusunun cevabıdır.",
        "1": "Yaşadığı yeri anlatan geniş zaman (Simple Present) bilgisidir.",
        "2": "Sevdiği şeyi anlatır; 'What does she like?' sorusuna yanıt olur.",
        "3": "Memleket/köken bilgisidir; 'Where is she from?' sorusuna uyar."
      },
      "rule": "'What is ... doing now?' sorusuna 'am/is/are + V-ing' ile şu an yapılan eylem cevabı verilir."
    },
    {
      "id": "fp1-04",
      "unit": "comparatives",
      "difficulty": "Temel",
      "context": null,
      "prompt": "This red bag is ______ the green one.",
      "options": [
        "expensive",
        "more expensive than",
        "expensive as",
        "more expensive as",
        "as more expensive"
      ],
      "correctIndex": 1,
      "explanation": "'expensive' çok heceli (uzun) bir sıfattır. İki şeyi karşılaştırırken uzun sıfatların başına 'more', sonuna da 'than' gelir: 'more expensive than'.",
      "distractors": {
        "0": "Yalın sıfat iki nesneyi karşılaştıran cümlede tek başına bağlanamaz.",
        "2": "Eşitlik kalıbında sıfatın başında da 'as' bulunmalıdır ('as expensive as').",
        "3": "'more ... than' ve 'as ... as' kalıpları karıştırılamaz ('than' yerine 'as' gelmez).",
        "4": "Hem söz dizimi hatalı hem de 'than' eksik."
      },
      "rule": "Uzun sıfatlarda karşılaştırma kalıbı her zaman 'more + sıfat + than' şeklindedir."
    },
    {
      "id": "fp1-05",
      "unit": "comparatives",
      "difficulty": "Temel",
      "context": null,
      "prompt": "Summer is hotter ______ spring.",
      "options": [
        "than",
        "as",
        "for",
        "so",
        "in"
      ],
      "correctIndex": 0,
      "explanation": "Sıfat 'hotter' (-er eki almış comparative form) olduğu için karşılaştırma bağlacı mutlaka 'than' olmalıdır.",
      "distractors": {
        "1": "'as' eşitlik karşılaştırmasında yalın sıfatla ('as hot as') kullanılır, -er sonrası gelmez.",
        "2": "'for' edatı karşılaştırma kurmaz.",
        "3": "'so' sonuç bildirir, iki mevsimi kıyaslamaz.",
        "4": "'in' yer/zaman edatıdır."
      },
      "rule": "Comparative (-er veya more) yapılardan hemen sonra karşılaştırma öğesini bağlamak için 'than' kullanılır."
    },
    {
      "id": "fp1-06",
      "unit": "describe",
      "difficulty": "Orta",
      "context": null,
      "prompt": "A: What’s your brother like?\nB: ______",
      "options": [
        "He looks like Dad.",
        "He likes football.",
        "He is kind and friendly.",
        "He is playing tennis.",
        "He is 20 years old."
      ],
      "correctIndex": 2,
      "explanation": "'What is ... like?' sorusu kişinin karakterini ve kişilik özelliklerini sorar. 'He is kind and friendly' (Nazik ve arkadaş canlısıdır) tam cevaptır.",
      "distractors": {
        "0": "Aile benzerliğini soran 'Who does he look like?' sorusunun cevabıdır.",
        "1": "Hobisini/ilgisini soran 'What does he like?' sorusuna uyar.",
        "3": "Şu an ne yaptığını ('What is he doing?') anlatır.",
        "4": "Yaşını ('How old is he?') söyler."
      },
      "rule": "'What + am/is/are + özne + like?' = Kişilik/karakter sorar (kind, friendly, shy)."
    },
    {
      "id": "fp1-07",
      "unit": "describe",
      "difficulty": "Orta",
      "context": null,
      "prompt": "A: ______? Is she young or old?\nB: She is young with long brown hair.",
      "options": [
        "What is Anna like",
        "What does Anna look like",
        "Who does Anna like",
        "What does Anna like",
        "Where is Anna"
      ],
      "correctIndex": 1,
      "explanation": "Cevap ve devam sorusu yaş ve saç rengi gibi fiziksel dış görünüşü anlattığı için 'What does Anna look like?' (Dış görünüşü nasıl?) sorusu seçilmelidir.",
      "distractors": {
        "0": "'What is ... like?' dış görünüş değil karakter/izlenim sorar.",
        "2": "'Who does Anna like?' kimi sevdiğini sorar.",
        "3": "'What does Anna like?' neleri sevdiğini (hobi/ilgi) sorar.",
        "4": "'Where is Anna?' nerede olduğunu sorar."
      },
      "rule": "Dış görünüş (hair, eyes, tall/short, young/old) sorulurken 'What + do/does + özne + look like?' kullanılır."
    },
    {
      "id": "fp1-08",
      "unit": "describe",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: Who do you look like?\nB: ______",
      "options": [
        "I like my sister.",
        "I am shy.",
        "I go out with my mom.",
        "I like chocolate.",
        "I look like my mother."
      ],
      "correctIndex": 4,
      "explanation": "'Who do you look like?' sorusu dış görünüş olarak ailede/çevrede kime benzediğini sorar; cevap da 'look like + kişi' olmalıdır.",
      "distractors": {
        "0": "'Kimi seviyorsun?' anlamındadır, fiziksel benzerlik bildirmez.",
        "1": "Kişilik sıfatıdır ('What are you like?' sorusuna uyar).",
        "2": "Kiminle dışarı çıktığını anlatır.",
        "3": "Sevilen yiyeceği söyler."
      },
      "rule": "'Who + do/does + özne + look like?' sorusu 'look like + kişi' (kime benziyor?) cevabı ister."
    },
    {
      "id": "fp1-09",
      "unit": "describe",
      "difficulty": "Temel",
      "context": null,
      "prompt": "For the wedding, he wears a black ______ (a jacket and trousers) and a white shirt.",
      "options": [
        "suit",
        "scarf",
        "boots",
        "skirt",
        "belt"
      ],
      "correctIndex": 0,
      "explanation": "Parantez içindeki ipucu olan 'a jacket and trousers' (ceket ve pantolon) takım elbiseyi yani 'suit' kelimesini tanımlar.",
      "distractors": {
        "1": "'scarf' atkı/fular demektir.",
        "2": "'boots' çizme/bot anlamına gelir ve çoğuldur ('a' ile gelmez).",
        "3": "'skirt' etektir; ceket-pantolon tanımıyla uyuşmaz.",
        "4": "'belt' kemer demektir."
      },
      "rule": "Ünite 7–8 kıyafet kelimeleri: 'suit' = ceket + pantolondan oluşan takım elbise."
    },
    {
      "id": "fp1-10",
      "unit": "can-places",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: Can I speak to Ms. Clark?\nB: ______",
      "options": [
        "She is a teacher.",
        "Sure. It is on the desk.",
        "I’m looking for the bank.",
        "I’m sorry, she is out at the moment.",
        "Very well."
      ],
      "correctIndex": 3,
      "explanation": "Telefonla bir kişiyi isterken ('Can I speak to...') karşıdaki kişinin müsait olmadığını nazikçe bildiren standart kalıp 'I'm sorry, she is out at the moment'tır.",
      "distractors": {
        "0": "Mesleğini söyler; telefon görüşmesini yanıtlamaz.",
        "1": "İnsan için 'It' zamiri kullanılmaz ve masa üzerinde olduğu söylenmez.",
        "2": "Adres tarifi arayan kişinin cümlesidir.",
        "4": "'How are you?' sorusunun cevabıdır."
      },
      "rule": "Telefon diyaloglarında 'Can I speak to...?' isteğine 'Hold on, please' veya 'I'm sorry, he/she is out / in a meeting' denir."
    },
    {
      "id": "fp1-11",
      "unit": "can-places",
      "difficulty": "Temel",
      "context": null,
      "prompt": "You ______ your phone in the exam.",
      "options": [
        "can’t uses",
        "aren’t use",
        "can’t using",
        "don’t using",
        "can’t use"
      ],
      "correctIndex": 4,
      "explanation": "'can / can't' yardımcı fiilinden sonra ana fiil her öznede yalın (V1) olarak gelir, ek (-s, -ing, to) almaz: 'can't use'.",
      "distractors": {
        "0": "'can't' sonrası fiile '-s' takısı eklenmez.",
        "1": "'are/aren't' + yalın fiil ('use') İngilizcede kurulmaz.",
        "2": "'can't' sonrası fiile '-ing' getirilmez.",
        "3": "'don't' sonrası fiil '-ing' değil yalın (V1) olur, ayrıca cümle kural/yasak bildirdiği için 'can't' gerekir."
      },
      "rule": "'can / can't' bütün öznelerde değişmez ve arkasından mutlaka yalın fiil (V1) gelir."
    },
    {
      "id": "fp1-12",
      "unit": "can-places",
      "difficulty": "Temel",
      "context": null,
      "prompt": "The old ______ in the city is 500 years old and has beautiful windows.",
      "options": [
        "cathedral",
        "market",
        "bridge",
        "zoo",
        "statue"
      ],
      "correctIndex": 0,
      "explanation": "500 yıllık tarihi yapı ve güzel vitraylı pencereler tanımı 'cathedral' (katedral) kelimesine işaret eder.",
      "distractors": {
        "1": "'market' pazar/çarşı demektir; 500 yıllık pencereli yapı tanımıyla zayıftır.",
        "2": "'bridge' köprüdür; penceresi olmaz.",
        "3": "'zoo' hayvanat bahçesidir.",
        "4": "'statue' heykeldir; pencereleri yoktur."
      },
      "rule": "Ünite 9–10 şehir yerleri: cathedral (katedral), bridge (köprü), statue (heykel), market (pazar)."
    },
    {
      "id": "fp1-13",
      "unit": "can-places",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: Can I use your pen?\nB: ______",
      "options": [
        "Yes, I can.",
        "Yes, you are.",
        "Yes, you can.",
        "No, can’t.",
        "Yes, can."
      ],
      "correctIndex": 2,
      "explanation": "İzin isteyen 'Can I...?' sorusuna karşımızdaki kişiye dönük özneyle 'Yes, you can.' şeklinde kısa cevap verilir.",
      "distractors": {
        "0": "'Can I...?' sorusuna 'Ben yapabilirim (I)' değil 'Evet yapabilirsin (you)' diye yanıt verilir.",
        "1": "Soru 'Are' ile değil 'Can' ile sorulmuştur.",
        "3": "Kısa cevapta özne ('you') atlanamaz.",
        "4": "Özne ('you') eksik olduğu için dilbilgisel olarak yanlıştır."
      },
      "rule": "'Can I ...?' izin sorularının kısa cevabı özne uyumuyla 'Yes, you can. / No, you can't.' olur."
    },
    {
      "id": "fp1-14",
      "unit": "future-grammar",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: What are you going to do this weekend?\nB: ______",
      "options": [
        "Two days.",
        "By bus.",
        "In Istanbul.",
        "I’m going to visit my grandparents.",
        "Last week."
      ],
      "correctIndex": 3,
      "explanation": "Soru gelecek planı ('going to do') sorduğu için cevap da 'am/is/are + going to + V1' yapısında bir plan olmalıdır.",
      "distractors": {
        "0": "'How long...' (Ne kadar süre?) sorusunun cevabıdır.",
        "1": "'How...' (Nasıl / hangi araçla?) sorusunun cevabıdır.",
        "2": "'Where...' (Nerede?) sorusuna yer bildirir, eylem söylemez.",
        "4": "'Last week' geçmiş zaman ifadesidir, gelecek planına uymaz."
      },
      "rule": "'What are you going to do?' gelecek planı sorusuna 'I'm going to + V1' kalıbıyla yanıt verilir."
    },
    {
      "id": "fp1-15",
      "unit": "can-places",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: Is there a bank near your school?\nB: ______",
      "options": [
        "Yes, there isn’t.",
        "Yes, there is.",
        "No, there is.",
        "Yes, there are.",
        "No, there are."
      ],
      "correctIndex": 1,
      "explanation": "Tekil 'Is there a bank...?' sorusunun olumlu kısa cevabı 'Yes, there is.', olumsuz kısa cevabı ise 'No, there isn't.' olur.",
      "distractors": {
        "0": "'Yes' olumlu, 'isn't' olumsuz olduğu için çelişkilidir.",
        "2": "'No' olumsuz, 'is' olumlu olduğu için hatalıdır.",
        "3": "Soru tekil ('Is there') olduğu için çoğul 'there are' kullanılmaz.",
        "4": "Hem 'No' ile 'are' çelişir hem de soru tekildir."
      },
      "rule": "'Is there ...?' tekil sorusuna yalnızca 'Yes, there is.' veya 'No, there isn't.' yanıtı verilir."
    },
    {
      "id": "fp1-16",
      "unit": "can-places",
      "difficulty": "Temel",
      "context": null,
      "prompt": "Are there ______ shops near the station?",
      "options": [
        "a",
        "an",
        "the",
        "a bit",
        "any"
      ],
      "correctIndex": 4,
      "explanation": "Çoğul isimle ('shops') kurulan soru ('Are there...?') ve olumsuz ('There aren't...') cümlelerde 'any' kullanılır.",
      "distractors": {
        "0": "'a' yalnız tekil isimlerle kullanılır ('shops' çoğul).",
        "1": "'an' ünlü harfle başlayan tekil isimler içindir.",
        "2": "Genel 'hiç dükkan var mı?' sorusunda belirsiz miktar için 'any' gerekir.",
        "3": "'a bit' sıfatlarla veya sayılamayan isimlerle ('a bit of') kullanılır."
      },
      "rule": "Çoğul olumlu cümlede 'some', çoğul olumsuz ve soru cümlelerinde ('Are there...?') 'any' kullanılır."
    },
    {
      "id": "fp1-17",
      "unit": "can-places",
      "difficulty": "Temel",
      "context": null,
      "prompt": "There ______ two chairs in the room.",
      "options": [
        "is",
        "do",
        "does",
        "are",
        "did"
      ],
      "correctIndex": 3,
      "explanation": "'two chairs' (iki sandalye) çoğul isim olduğu için varlık bildiren kalıp çoğul 'There are' ile kurulur.",
      "distractors": {
        "0": "'is' yalnız tekil veya sayılamayan isimlerde ('There is a chair') kullanılır.",
        "1": "Varlık/bulunma bildirmek için 'There do' yapısı yoktur.",
        "2": "'There does' şeklinde bir kalıp yoktur.",
        "4": "'There did' dilbilgisel olarak kullanılmaz."
      },
      "rule": "İki veya daha fazla nesneden bahsederken 'There are + çoğul isim' kullanılır."
    },
    {
      "id": "fp1-18",
      "unit": "past",
      "difficulty": "Temel",
      "context": null,
      "prompt": "I always ______ the bus because I wake up late.",
      "options": [
        "break",
        "park",
        "miss",
        "buy",
        "wear"
      ],
      "correctIndex": 2,
      "explanation": "Geç uyanmak nedeniyle otobüsü 'kaçırmak' fiili İngilizcede 'miss the bus' kalıbıyla ifade edilir.",
      "distractors": {
        "0": "'break' kırmak demektir.",
        "1": "'park' araba park etmektir.",
        "3": "'buy' satın almaktır; geç uyanmayla ilgisi yok.",
        "4": "'wear' giymek anlamına gelir."
      },
      "rule": "Kalıp ifadeler: 'miss the bus/train/flight' = otobüsü/treni/uçağı kaçırmak."
    },
    {
      "id": "fp1-19",
      "unit": "past",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: ______ you watch TV last night?\nB: No, I ______.",
      "options": [
        "Were / wasn’t",
        "Was / was",
        "Are / am",
        "Did / didn’t",
        "Did / did"
      ],
      "correctIndex": 3,
      "explanation": "Cümlede 'watch' gibi bir eylem fiili ve 'last night' (dün gece) geçmiş zaman ifadesi olduğu için soru 'Did', olumsuz kısa cevap da 'didn't' ile kurulur.",
      "distractors": {
        "0": "'watch' fiiliyle 'Were' birlikte kullanılmaz (Was/Were durum/yer sorar).",
        "1": "Hem 'you' ile 'Was' gelmez hem eylem fiili var.",
        "2": "'last night' geçmiş zamandır, 'Are / am' şimdiki/geniş zamandır.",
        "4": "'No' olumsuzdur; 'did' değil 'didn't' gelmelidir."
      },
      "rule": "Geçmişte eylem ('Did + özne + V1?') sorulur ve 'No, I didn't.' diye yanıtlanır."
    },
    {
      "id": "fp1-20",
      "unit": "past",
      "difficulty": "Temel",
      "context": null,
      "prompt": "We ______ to London by plane last summer.",
      "options": [
        "made",
        "lost",
        "flew",
        "visited",
        "stayed"
      ],
      "correctIndex": 2,
      "explanation": "Uçakla ('by plane') gitmek eylemi 'fly' (uçmak) fiilinin geçmiş hali olan düzensiz 'flew' ile tamamlanır.",
      "distractors": {
        "0": "'make' yapmak demektir; 'made to London' denmez.",
        "1": "'lose' kaybetmektir; seyahat etmeyi anlatmaz.",
        "3": "'visit' doğrudan yer adı alır ('visited London'), önüne 'to' almaz.",
        "4": "'stay' kalmaktır ('stayed in London'), 'to London' almaz."
      },
      "rule": "Düzensiz fiiller: 'fly → flew' (uçmak) + 'to <şehir> by plane'."
    },
    {
      "id": "fp1-21",
      "unit": "future-grammar",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: ______ is your teacher?\nB: Mr. Smith.",
      "options": [
        "Who",
        "Where",
        "When",
        "Why",
        "How"
      ],
      "correctIndex": 0,
      "explanation": "Cevap bir kişi adı ('Mr. Smith') olduğu için kişi soran 'Who' (Kim) kullanılır.",
      "distractors": {
        "1": "'Where' yer sorar.",
        "2": "'When' zaman sorar.",
        "3": "'Why' neden sorar.",
        "4": "'How' durum veya ulaşım biçimi sorar."
      },
      "rule": "Bir kişinin kim olduğunu sorarken 'Who' kullanılır."
    },
    {
      "id": "fp1-22",
      "unit": "future-grammar",
      "difficulty": "Orta",
      "context": null,
      "prompt": "A: ______ does your mother do?\nB: She is a pilot.",
      "options": [
        "Where",
        "How",
        "How often",
        "When",
        "What"
      ],
      "correctIndex": 4,
      "explanation": "Cevapta meslek ('She is a pilot') verildiği için meslek sorma kalıbı 'What does ... do?' (Ne iş yapıyor?) kullanılır.",
      "distractors": {
        "0": "'Where does she work?' olsaydı yer sorulabilirdi, 'do' ile meslek sorulmaz.",
        "1": "'How does...' yöntem/nasıl olduğunu sorar.",
        "2": "'How often' sıklık sorar.",
        "3": "'When' zaman sorar."
      },
      "rule": "'What + do/does + özne + do?' = Meslek sorar (What does she do? → She is a pilot)."
    },
    {
      "id": "fp1-23",
      "unit": "future-grammar",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: What are the children doing now?\nB: ______",
      "options": [
        "They go to school by bus.",
        "They ate ice cream.",
        "They live in Rome.",
        "They are playing in the garden.",
        "They are from Italy."
      ],
      "correctIndex": 3,
      "explanation": "'are doing now' şu anda yapılan eylemi sorduğu için cevap 'are playing' (oynuyorlar) olmalıdır.",
      "distractors": {
        "0": "Günlük rutini (Simple Present) anlatır.",
        "1": "'ate' geçmiş zamandır; 'now' ile uyuşmaz.",
        "2": "Yaşadıkları şehri bildirir.",
        "4": "Nereli olduklarını bildirir."
      },
      "rule": "Soru 'are ... doing now?' ise yanıt da mutlaka 'am/is/are + V-ing' olmalıdır."
    },
    {
      "id": "fp1-24",
      "unit": "comparatives",
      "difficulty": "Temel",
      "context": null,
      "prompt": "My new phone is ______ my old one.",
      "options": [
        "as good",
        "gooder than",
        "better than",
        "more good than",
        "good"
      ],
      "correctIndex": 2,
      "explanation": "'good' düzensiz bir sıfattır; comparative (daha iyi) biçimi 'gooder' veya 'more good' değil 'better' olur ve ardından 'than' gelir.",
      "distractors": {
        "0": "Eşitlik kalıbının ikinci 'as' kelimesi eksik ('as good as').",
        "1": "'good' düzensizdir, '-er' eki almaz.",
        "3": "'good' başına 'more' almaz.",
        "4": "İki nesneyi kıyaslayan bağlaç eksik."
      },
      "rule": "Düzensiz karşılaştırmalar: 'good → better than', 'bad → worse than'."
    },
    {
      "id": "fp1-25",
      "unit": "comparatives",
      "difficulty": "Temel",
      "context": null,
      "prompt": "This test is ______ the last one.",
      "options": [
        "difficulter than",
        "more difficult as",
        "difficult",
        "more difficult",
        "more difficult than"
      ],
      "correctIndex": 4,
      "explanation": "'difficult' uzun (3 heceli) bir sıfattır; iki testi kıyaslarken 'more difficult than' kullanılır.",
      "distractors": {
        "0": "Uzun sıfatlar '-er' almaz, 'more' ile kurulur.",
        "1": "'more' yapısından sonra 'as' değil 'than' gelir.",
        "2": "İki testi kıyaslama bağlacı yok.",
        "3": "İkinci karşılaştırma ögesi cümlede yer aldığı için 'than' zorunludur."
      },
      "rule": "İkinci nesne cümlede ('the last one') geçiyorsa comparative sonrası 'than' unutulmaz."
    },
    {
      "id": "fp1-26",
      "unit": "describe",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: What is your teacher like?\nB: ______",
      "options": [
        "She looks like my aunt.",
        "She likes music.",
        "She is reading a book.",
        "She is kind and patient.",
        "She is from London."
      ],
      "correctIndex": 3,
      "explanation": "'What is ... like?' kişilik sorduğu için 'kind and patient' (nazik ve sabırlı) sıfatları doğru cevaptır.",
      "distractors": {
        "0": "Dış benzerliği soran 'Who does she look like?' cevabıdır.",
        "1": "Zevk/hobi soran 'What does she like?' cevabıdır.",
        "2": "Şu an yaptığı eylemi anlatır.",
        "4": "Memleketini söyler."
      },
      "rule": "'What is X like?' → Kişilik sıfatları (kind, patient, funny, friendly)."
    },
    {
      "id": "fp1-27",
      "unit": "describe",
      "difficulty": "Orta",
      "context": null,
      "prompt": "A: ______? Is he young or old?\nB: He is old with short white hair.",
      "options": [
        "What does Tom like",
        "What does Tom look like",
        "What is Tom like",
        "Who is Tom",
        "Where is Tom"
      ],
      "correctIndex": 1,
      "explanation": "Yaşlı/genç ve kısa beyaz saç dış görünüş özelliği olduğu için 'What does Tom look like?' sorusu doğru seçenektir.",
      "distractors": {
        "0": "Hobilerini/neleri sevdiğini sorar.",
        "2": "Karakterini sorar, saç veya fiziksel görünüş sormaz.",
        "3": "Kim olduğunu sorar.",
        "4": "Nerede olduğunu sorar."
      },
      "rule": "'does ... look like' sorusunda fiil zaten 'does' aldığı için 'look' yalın kalır."
    },
    {
      "id": "fp1-28",
      "unit": "describe",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: Who does she look like?\nB: ______",
      "options": [
        "She is very friendly.",
        "She likes her uncle.",
        "She looks like her father.",
        "She goes with her sister.",
        "She is shy."
      ],
      "correctIndex": 2,
      "explanation": "'Who does she look like?' (Kime benziyor?) sorusuna 'She looks like her father.' (Babasına benziyor) diye cevap verilir.",
      "distractors": {
        "0": "Kişilik özelliğidir ('friendly').",
        "1": "Sevdiği kişiyi söyler ('likes'), benzerlik anlatmaz.",
        "3": "Kiminle gittiğini belirtir.",
        "4": "Kişilik sıfatıdır ('utangaç')."
      },
      "rule": "3. tekil şahısta (he/she) olumlu cümlede 'looks like' şeklinde '-s' takısı eklenir."
    },
    {
      "id": "fp1-29",
      "unit": "describe",
      "difficulty": "Temel",
      "context": null,
      "prompt": "At the party, my sister wore a long red ______ with short sleeves.",
      "options": [
        "dress",
        "scarf",
        "tie",
        "belt",
        "glove"
      ],
      "correctIndex": 0,
      "explanation": "Uzun kırmızı ve kısa kollu ('with short sleeves') bir parti kıyafeti 'dress' (elbise) olur.",
      "distractors": {
        "1": "Atkının kolları ('sleeves') olmaz.",
        "2": "Kravatın kolları yoktur.",
        "3": "Kemerde kol bulunmaz.",
        "4": "Eldivende kol değil parmak bulunur."
      },
      "rule": "Kıyafet özellikleri: 'sleeves' (kollar) genellikle gömlek (shirt) veya elbise (dress) için kullanılır."
    },
    {
      "id": "fp1-30",
      "unit": "can-places",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: May I speak to Dr. Lee?\nB: ______",
      "options": [
        "Sure. Here it is.",
        "He is a good doctor.",
        "I’m fine, thanks.",
        "Sure. Hold on, please.",
        "It is next to the bank."
      ],
      "correctIndex": 3,
      "explanation": "'May I speak to Dr. Lee?' telefon isteğine 'Tabii, lütfen hatta kalın/bekleyin' anlamına gelen 'Sure. Hold on, please.' kalıbı uygundur.",
      "distractors": {
        "0": "Bir nesne uzatılırken ('Here it is') söylenir, kişi için kullanılmaz.",
        "1": "Kişiyle görüşmek isteyen kişiye telefonu bağlama cevabı vermez.",
        "2": "Hal hatır sorusunun cevabıdır.",
        "4": "Yer/konum tarifi cümlesidir."
      },
      "rule": "Telefonu aktarırken/bekletirken 'Sure. Hold on, please.' (Tabii, bekleyin lütfen) kalıbı kullanılır."
    },
    {
      "id": "fp1-31",
      "unit": "can-places",
      "difficulty": "Temel",
      "context": null,
      "prompt": "Students ______ in the exam room.",
      "options": [
        "can’t talks",
        "aren’t talk",
        "can’t talking",
        "don’t talking",
        "can’t talk"
      ],
      "correctIndex": 4,
      "explanation": "Sınav odasında yasak kuralı bildirilirken 'can't' + yalın fiil (V1) kullanılır: 'can't talk'.",
      "distractors": {
        "0": "'can't' sonrası fiil '-s' almaz.",
        "1": "'aren't' yalın fiille ('talk') kullanılmaz.",
        "2": "'can't' sonrası fiil '-ing' almaz.",
        "3": "'don't' sonrası '-ing' eklenmez."
      },
      "rule": "Kural ve yasaklar ('...yapamazsın / konuşamazlar') için 'can't + V1' kalıbı tek doğrudur."
    },
    {
      "id": "fp1-32",
      "unit": "can-places",
      "difficulty": "Temel",
      "context": null,
      "prompt": "We walked across the ______ over the river.",
      "options": [
        "zoo",
        "statue",
        "market",
        "bridge",
        "museum"
      ],
      "correctIndex": 3,
      "explanation": "'across ... over the river' (nehir üzerinden karşıya geçmek) ifadesi açıkça 'bridge' (köprü) kelimesini ister.",
      "distractors": {
        "0": "Hayvanat bahçesinin üzerinden nehri geçilmez.",
        "1": "Heykel üzerinden karşıya yürünmez.",
        "2": "Pazar nehir üstünden geçirmez.",
        "4": "Müze bu bağlama uymaz."
      },
      "rule": "'bridge over the river' = nehir üzerindeki köprü; 'walk across' = karşıdan karşıya yürümek."
    },
    {
      "id": "fp1-33",
      "unit": "can-places",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: Can I sit here?\nB: ______",
      "options": [
        "Yes, you does.",
        "Yes, you can.",
        "Yes, can.",
        "No, can’t.",
        "Yes, you are."
      ],
      "correctIndex": 1,
      "explanation": "'Can I sit here?' sorusuna karşınızdaki kişiye 'Evet, oturabilirsin' demek için 'Yes, you can.' cevabı verilir.",
      "distractors": {
        "0": "Hem 'can' sorusuna 'does' gelmez hem 'you' öznesine 'does' uymaz.",
        "2": "Özne ('you') eksik.",
        "3": "Özne ('you') eksik.",
        "4": "Yardımcı fiil 'are' değil 'can' olmalıdır."
      },
      "rule": "Kısa cevaplarda özne asla düşürülmez: 'Yes, you can.' (<s>Yes, can.</s>)"
    },
    {
      "id": "fp1-34",
      "unit": "future-grammar",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: What are you going to do tonight?\nB: ______",
      "options": [
        "I’m going to cook dinner.",
        "I watch TV.",
        "I cooked for my friends.",
        "I never eat meat.",
        "I flew to Ankara."
      ],
      "correctIndex": 0,
      "explanation": "'tonight' ve 'going to' gelecek planı sorduğu için cevap 'I'm going to cook dinner.' (Akşam yemeği pişireceğim) olur.",
      "distractors": {
        "1": "Genel alışkanlıktır, bu akşamki planı vermez.",
        "2": "Geçmiş zamandır ('cooked').",
        "3": "Beslenme alışkanlığıdır, bu akşamki planı yanıtlamaz.",
        "4": "Geçmiş zaman eylemidir ('flew')."
      },
      "rule": "Soru 'What are you going to do...' ise zaman uyumu gereği 'am/is/are going to' ile yanıt verilir."
    },
    {
      "id": "fp1-35",
      "unit": "can-places",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: Is there a hospital near here?\nB: ______",
      "options": [
        "No, there is.",
        "Yes, there are.",
        "Yes, there isn’t.",
        "No, there are.",
        "Yes, there is."
      ],
      "correctIndex": 4,
      "explanation": "Tekil 'Is there...?' sorusunun olumlu kısa cevabı 'Yes, there is.' olur.",
      "distractors": {
        "0": "'No' ile 'is' birleşemez ('isn't' gerekirdi).",
        "1": "Soru tekil ('Is there'), cevap çoğul ('there are') olamaz.",
        "2": "'Yes' ile olumsuz 'isn't' çelişir.",
        "3": "Hem özne sayısı uyumsuz hem 'No' ile 'are' çelişir."
      },
      "rule": "Olumlu kısa cevapta 'Yes + olumlu yardımcı fiil', olumsuzda 'No + olumsuz yardımcı fiil' uyumu şarttır."
    },
    {
      "id": "fp1-36",
      "unit": "can-places",
      "difficulty": "Temel",
      "context": null,
      "prompt": "There are ______ eggs in the fridge.",
      "options": [
        "a",
        "an",
        "some",
        "any",
        "the"
      ],
      "correctIndex": 2,
      "explanation": "Olumlu çoğul bir cümlede ('There are ... eggs') belirsiz çoğul miktar için 'some' (birkaç/bazı) kullanılır.",
      "distractors": {
        "0": "'a' tekil isimlerle kullanılır ('eggs' çoğul).",
        "1": "'an' tekil isimlerle kullanılır.",
        "3": "'any' yalnız olumsuz ve soru cümlelerinde kullanılır.",
        "4": "'the' belirli bilinen şey içindir; 'dolapta yumurta var' derken 'some' kullanılır."
      },
      "rule": "Olumlu çoğul cümlelerde 'There are some + çoğul isim' kullanılır."
    },
    {
      "id": "fp1-37",
      "unit": "can-places",
      "difficulty": "Temel",
      "context": null,
      "prompt": "There ______ some apples on the table.",
      "options": [
        "is",
        "are",
        "do",
        "does",
        "did"
      ],
      "correctIndex": 1,
      "explanation": "'some apples' çoğul olduğu için 'There are' kullanılır.",
      "distractors": {
        "0": "'is' tekillerde kullanılır ('apples' çoğul).",
        "2": "'There do' yapısı yoktur.",
        "3": "'There does' yapısı yoktur.",
        "4": "'There did' yapısı yoktur."
      },
      "rule": "'There ...' cümlesinde is/are seçimini boşluktan sonraki ismin tekil ya da çoğul olması belirler."
    },
    {
      "id": "fp1-38",
      "unit": "past",
      "difficulty": "Temel",
      "context": null,
      "prompt": "I want to ______ a new laptop, but it costs a lot.",
      "options": [
        "park",
        "break",
        "buy",
        "miss",
        "lose"
      ],
      "correctIndex": 2,
      "explanation": "'but it costs a lot' (ama çok pahalıya mal oluyor) ipucu yeni bir laptop 'satın almak' ('buy') istediğini gösterir.",
      "distractors": {
        "0": "Laptop park edilmez.",
        "1": "Yeni laptopu kırmak istemesi mantıksızdır.",
        "3": "'miss' kaçırmak/özlemek demektir.",
        "4": "Laptopu kaybetmek istemek bağlama terstir."
      },
      "rule": "Ünite 11 fiilleri: 'buy' (satın almak, V2: bought), 'cost' (maliyeti olmak)."
    },
    {
      "id": "fp1-39",
      "unit": "past",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: ______ she at home yesterday?\nB: Yes, she ______.",
      "options": [
        "Did / did",
        "Was / was",
        "Were / was",
        "Was / wasn’t",
        "Did / was"
      ],
      "correctIndex": 1,
      "explanation": "Cümlede eylem fiili yok, yer/durum ('at home' — evde) soruluyor ve özne 'she' olduğu için 'Was' + 'Yes, she was.' kullanılır.",
      "distractors": {
        "0": "Eylem fiili ('go/stay') olmadığı için 'Did' gelmez.",
        "2": "'she' tekil öznesiyle 'Were' değil 'Was' kullanılır.",
        "3": "'Yes' ile olumsuz 'wasn't' çelişir.",
        "4": "Soru ve cevap yardımcı fiilleri aynı tür ('Was/was') olmalıdır."
      },
      "rule": "Geçmişte isim/yer/sıfat cümlelerinde ('at home, happy, 19') fiil yoksa 'did' değil 'was / were' kullanılır."
    },
    {
      "id": "fp1-40",
      "unit": "past",
      "difficulty": "Temel",
      "context": null,
      "prompt": "We ______ in a small hotel near the beach last week.",
      "options": [
        "stayed",
        "made",
        "lost",
        "visited",
        "flew"
      ],
      "correctIndex": 0,
      "explanation": "Otelde konaklamak 'stay in/at a hotel' ifadesiyle kurulur; 'last week' geçmiş zaman olduğu için düzenli fiil 'stayed' seçilir.",
      "distractors": {
        "1": "Otel 'yapılmaz' ('made in a hotel' konaklama anlatmaz).",
        "2": "'lost in a hotel' anlamca uyumsuzdur.",
        "3": "'visit' doğrudan nesne alır ('visited the museum'), 'in' ile konaklama bildirmez.",
        "4": "'fly' uçmak demektir; otelde kalmayı anlatmaz."
      },
      "rule": "Tatil kalıpları: 'stay in/at a hotel' (otelde kalmak), 'visit a museum' (müze gezmek)."
    },
    {
      "id": "fp2-01",
      "unit": "future-grammar",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: ______ students are in your class?\nB: Twenty-five.",
      "options": [
        "Where",
        "Who",
        "How many",
        "How often",
        "Why"
      ],
      "correctIndex": 2,
      "explanation": "Cevap 'Twenty-five' (25) şeklinde sayılabilen çoğul bir miktar ('students') verdiği için 'How many' (Kaç tane) soru kalıbı gerekir.",
      "distractors": {
        "0": "'Where' yer sorar, sayı sormaz.",
        "1": "'Who' kim olduğunu sorar, sınıf mevcudunu sormaz.",
        "3": "'How often' sıklık sorar.",
        "4": "'Why' neden sorar."
      },
      "rule": "Sayılabilen çoğul isimlerin adedini sorarken 'How many + çoğul isim' kullanılır."
    },
    {
      "id": "fp2-02",
      "unit": "future-grammar",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: ______ is this jacket?\nB: It's 300 lira.",
      "options": [
        "How much",
        "What",
        "Who",
        "How",
        "Why"
      ],
      "correctIndex": 0,
      "explanation": "Cevapta '300 lira' şeklinde fiyat belirtildiği için fiyat soran 'How much' (Ne kadar) kullanılır.",
      "distractors": {
        "1": "'What' nesnenin ne olduğunu sorar, fiyatını sormaz.",
        "2": "'Who' kişi sorar.",
        "3": "'How' durum veya ulaşım yolu sorar.",
        "4": "'Why' sebep sorar."
      },
      "rule": "Fiyat veya sayılamayan miktar sorarken 'How much' kullanılır."
    },
    {
      "id": "fp2-03",
      "unit": "future-grammar",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: What are the students doing now?\nB: ______",
      "options": [
        "They are 15.",
        "They like math.",
        "They live in Bursa.",
        "They are taking an exam.",
        "They are from Greece."
      ],
      "correctIndex": 3,
      "explanation": "Soru 'doing now' ile şu anki eylemi sorduğu için 'They are taking an exam.' (Sınava giriyorlar) tek doğru Present Continuous yanıtıdır.",
      "distractors": {
        "0": "Yaş bilgisidir.",
        "1": "Sevdikleri dersi (Simple Present) anlatır.",
        "2": "Yaşadıkları şehri bildirir.",
        "4": "Ülkelerini söyler."
      },
      "rule": "'take an exam' = sınava girmek; 'now' ile şimdiki zaman ('are taking') kullanılır."
    },
    {
      "id": "fp2-04",
      "unit": "comparatives",
      "difficulty": "Orta",
      "context": null,
      "prompt": "This film is ______ that film. That film isn’t as good as this film.",
      "options": [
        "interesting as",
        "interesting",
        "more interesting than",
        "more interesting as",
        "as more interesting"
      ],
      "correctIndex": 2,
      "explanation": "'interesting' uzun bir sıfat olduğundan karşılaştırma 'more interesting than' kalıbıyla kurulur.",
      "distractors": {
        "0": "Eşitlik kalıbında ilk 'as' eksiktir.",
        "1": "İki film arasında karşılaştırma eki/bağlacı yoktur.",
        "3": "'more' ile 'than' kullanılır, 'as' gelmez.",
        "4": "Söz dizimi hatalıdır; 'as ... as' içine 'more' girmez."
      },
      "rule": "2+ heceli sıfatlarda (interesting, beautiful, expensive) karşılaştırma 'more + adj + than' olur."
    },
    {
      "id": "fp2-05",
      "unit": "future-grammar",
      "difficulty": "Orta",
      "context": null,
      "prompt": "My father usually ______ to work by bus, but today he ______ his car.",
      "options": [
        "goes / is driving",
        "is going / drives",
        "go / is driving",
        "goes / drives",
        "is going / is driving"
      ],
      "correctIndex": 0,
      "explanation": "'usually' düzenli alışkanlık olduğu için 3. tekil şahısta Simple Present ('goes'), 'but today' bugüne özel geçici durum olduğu için Present Continuous ('is driving') gerektirir.",
      "distractors": {
        "1": "İki zaman tam tersi yerleştirilmiş.",
        "2": "'My father' (he) öznesinde Simple Present fiil '-es' alarak 'goes' olmalıdır.",
        "3": "'but today' o günkü geçici farklı eylemi vurguladığı için şimdiki zaman ister.",
        "4": "'usually' ile sürekli şimdiki zaman ('is going') kullanılmaz."
      },
      "rule": "'usually / always' → Simple Present (V1/V-s); 'today / now / Look!' → Present Continuous (am/is/are + V-ing)."
    },
    {
      "id": "fp2-06",
      "unit": "describe",
      "difficulty": "Orta",
      "context": null,
      "prompt": "A: What's your teacher like?\nB: ______",
      "options": [
        "He looks like my uncle.",
        "He is kind and funny.",
        "He likes music.",
        "He is reading a book.",
        "He is wearing a blue shirt."
      ],
      "correctIndex": 1,
      "explanation": "'What's your teacher like?' kişilik ve karakter sorduğu için 'He is kind and funny.' (Nazik ve eğlenceli) yanıtı doğrudur.",
      "distractors": {
        "0": "Fiziksel benzerliği soran 'Who does he look like?' cevabıdır.",
        "2": "İlgi alanını soran 'What does he like?' cevabıdır.",
        "3": "Şu an yaptığı işi anlatır.",
        "4": "Üzerindeki kıyafeti anlatır; 'like' kişilik sorar."
      },
      "rule": "'What's X like?' açılımı 'What is X like?' olup daima karakter/kişilik sıfatlarıyla cevaplanır."
    },
    {
      "id": "fp2-07",
      "unit": "describe",
      "difficulty": "Orta",
      "context": null,
      "prompt": "A: ______? Is she tall or short?\nB: She is short with curly red hair.",
      "options": [
        "What is Sara like",
        "What does Sara look like",
        "What does Sara like",
        "Who does Sara like",
        "Where is Sara"
      ],
      "correctIndex": 1,
      "explanation": "Boy ('tall/short') ve saç ('curly red hair') fiziksel dış görünüş olduğu için 'What does Sara look like?' sorulmalıdır.",
      "distractors": {
        "0": "Kişilik/karakter sorar.",
        "2": "Neleri sevdiğini sorar.",
        "3": "Kimi sevdiğini sorar.",
        "4": "Konumunu/nerede olduğunu sorar."
      },
      "rule": "Fiziksel özelliklerde (tall/short, hair, eyes): 'What does he/she look like?'"
    },
    {
      "id": "fp2-08",
      "unit": "describe",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: Who do you look like?\nB: ______",
      "options": [
        "I like pizza.",
        "I am shy.",
        "I look like my grandfather.",
        "I go to school with my cousin.",
        "I like my neighbours."
      ],
      "correctIndex": 2,
      "explanation": "'Who do you look like?' (Kime benziyorsun?) sorusuna 'I look like my grandfather.' (Dedeme benziyorum) şeklinde cevap verilir.",
      "distractors": {
        "0": "Sevilen yiyeceği anlatır.",
        "1": "Kişilik sıfatıdır.",
        "3": "Okula kiminle gittiğini anlatır.",
        "4": "Komşularını sevdiğini söyler."
      },
      "rule": "Aile içi fiziksel benzerliklerde 'Who do you look like? → I look like + aile bireyi'."
    },
    {
      "id": "fp2-09",
      "unit": "describe",
      "difficulty": "Orta",
      "context": null,
      "prompt": "A person who plays many sports and is very strong is ______.",
      "options": [
        "stylish",
        "messy",
        "athletic",
        "funny",
        "helpful"
      ],
      "correctIndex": 2,
      "explanation": "Birçok spor yapan ve çok güçlü olan kişi 'athletic' (atletik/sportif) olarak tanımlanır.",
      "distractors": {
        "0": "'stylish' şık/tarz giyinen demektir.",
        "1": "'messy' dağınık demektir.",
        "3": "'funny' komik/eğlenceli demektir.",
        "4": "'helpful' yardımsever demektir."
      },
      "rule": "Ünite 8 sıfatları: athletic (sportif), stylish (şık), messy (dağınık), helpful (yardımsever)."
    },
    {
      "id": "fp2-10",
      "unit": "can-places",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: Can I speak to Mr. Green?\nB: ______",
      "options": [
        "I'm looking for the bank.",
        "Sure. You can open it.",
        "Sure. It's in the bag.",
        "I'm sorry, but he is in a meeting.",
        "I am fine."
      ],
      "correctIndex": 3,
      "explanation": "Telefonda aranan Mr. Green müsait olmadığında verilen uygun yanıt 'I'm sorry, but he is in a meeting.' (Üzgünüm ama toplantıda) olur.",
      "distractors": {
        "0": "Adres soran kişinin ifadesidir.",
        "1": "'Can I open the window?' gibi bir nesne iznine yanıt olur.",
        "2": "İnsan için 'It's in the bag' denmez.",
        "4": "Hal hatır sorusuna cevaptır."
      },
      "rule": "Telefonda 'in a meeting' (toplantıda) veya 'busy at the moment' (şu an meşgul) en sık çıkan mazeret kalıplarıdır."
    },
    {
      "id": "fp2-11",
      "unit": "future-grammar",
      "difficulty": "Orta",
      "context": null,
      "prompt": "Look! The children ______ football in the garden, but they usually ______ in the park.",
      "options": [
        "play / are playing",
        "are playing / play",
        "plays / play",
        "are playing / are playing",
        "play / play"
      ],
      "correctIndex": 1,
      "explanation": "Başta 'Look!' (Bak!) şu an gözlemlenen eylemi gösterir, bu yüzden 'are playing' (oynuyorlar); ikinci kısımda 'usually' rutin olduğu için 'play' kullanılır.",
      "distractors": {
        "0": "Zamanlar ters sırada verilmiş.",
        "2": "Hem ilk boşluk şimdiki zaman olmalı hem 'the children' (çoğul) için 'plays' gelmez.",
        "3": "'usually' rutin bildirdiğinden ikinci kısım şimdiki zaman olmaz.",
        "4": "'Look!' şimdiki zaman belirtecidir, Simple Present almaz."
      },
      "rule": "'Look! / Listen!' ünlemleri olayın tam şu an yaşandığını gösterdiği için 'am/is/are + V-ing' ister."
    },
    {
      "id": "fp2-12",
      "unit": "can-places",
      "difficulty": "Temel",
      "context": null,
      "prompt": "I like buying fresh fruit, so I often go to the ______.",
      "options": [
        "market",
        "cathedral",
        "zoo",
        "statue",
        "library"
      ],
      "correctIndex": 0,
      "explanation": "Taze meyve ('fresh fruit') satın alınan yer 'market' (pazar/market)tir.",
      "distractors": {
        "1": "'cathedral' katedral/kilisedir.",
        "2": "'zoo' hayvanat bahçesidir.",
        "3": "'statue' heykeldir.",
        "4": "'library' kütüphanedir."
      },
      "rule": "Mekan kelimeleri: fresh fruit → market; books → library; animals → zoo."
    },
    {
      "id": "fp2-13",
      "unit": "can-places",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: Can I open the window?\nB: ______",
      "options": [
        "Yes, you do.",
        "Yes, you can.",
        "Yes, can.",
        "No, can't.",
        "Yes, you are."
      ],
      "correctIndex": 1,
      "explanation": "'Can I ...?' izin sorusuna doğru özne ve yardımcı fiille 'Yes, you can.' cevabı verilir.",
      "distractors": {
        "0": "Soru 'Do' ile sorulmamıştır.",
        "2": "Özne ('you') eksiktir.",
        "3": "Özne ('you') eksiktir.",
        "4": "Soru 'Are' ile değil 'Can' ile sorulmuştur."
      },
      "rule": "'Can I...?' izin sorusu 'Can' yardımcı fiiliyle ve 'you' öznesiyle yanıtlanır: 'Yes, you can.'"
    },
    {
      "id": "fp2-14",
      "unit": "future-grammar",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: What are you going to do tonight?\nB: ______",
      "options": [
        "I cooked pasta.",
        "Paris, maybe.",
        "I'm going to cook dinner.",
        "We are watching TV.",
        "Sue is going to fly to Japan next Sunday."
      ],
      "correctIndex": 2,
      "explanation": "'What are you going to do?' doğrudan senin ('you') bu akşamki planını sorduğu için 'I'm going to cook dinner.' doğru cevaptır.",
      "distractors": {
        "0": "Geçmiş zamandır ('cooked').",
        "1": "'Where' sorusunun yanıtı olur, 'do' eylemini yanıtlamaz.",
        "3": "Şu anki eylemdir, plan değildir.",
        "4": "'you' sorusuna 'Sue / next Sunday' ilgisiz özne ve zamandır."
      },
      "rule": "'you' ile sorulan plan sorusuna özne 'I' (veya 'we') ve aynı zaman ('going to') ile yanıt verilir."
    },
    {
      "id": "fp2-15",
      "unit": "can-places",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: Is there a bank near your school?\nB: ______",
      "options": [
        "Yes, there isn't.",
        "No, there is.",
        "Yes, there aren't.",
        "No, there are.",
        "No, there isn’t."
      ],
      "correctIndex": 4,
      "explanation": "Tekil 'Is there...?' sorusunun uyumlu olumsuz kısa cevabı 'No, there isn't.'tır.",
      "distractors": {
        "0": "'Yes' olumlu iken 'isn't' olumsuz olamaz.",
        "1": "'No' olumsuz iken 'is' olumlu olamaz.",
        "2": "Hem Yes/aren't çelişkili hem soru tekildir.",
        "3": "Hem No/are çelişkili hem soru tekildir."
      },
      "rule": "'Is there a...?' → 'Yes, there is.' ya da 'No, there isn't.'"
    },
    {
      "id": "fp2-16",
      "unit": "can-places",
      "difficulty": "Temel",
      "context": null,
      "prompt": "There are ______ cheap hotels near here.",
      "options": [
        "a",
        "an",
        "some",
        "the",
        "any"
      ],
      "correctIndex": 2,
      "explanation": "Olumlu çoğul cümlede ('There are ... cheap hotels') birkaç/bazı anlamında 'some' kullanılır.",
      "distractors": {
        "0": "'a' çoğul isimlerle ('hotels') gelmez.",
        "1": "'an' yalnız tekil isimlerle kullanılır.",
        "3": "Belirsiz çoğul varlık anlatırken 'the' yerine 'some' seçilir.",
        "4": "'any' olumlu cümlede kullanılmaz (olumsuz/soru ister)."
      },
      "rule": "Olumlu çoğul cümlede 'some', olumsuz/soruda 'any' kullanılır."
    },
    {
      "id": "fp2-17",
      "unit": "can-places",
      "difficulty": "Temel",
      "context": null,
      "prompt": "There ______ a cat on the sofa.",
      "options": [
        "did",
        "do",
        "is",
        "are",
        "does"
      ],
      "correctIndex": 2,
      "explanation": "'a cat' tekil olduğu için 'There is' yapısı seçilir.",
      "distractors": {
        "0": "'There did' yapısı kullanılmaz.",
        "1": "'There do' yapısı kullanılmaz.",
        "3": "'are' yalnız çoğul isimler içindir ('a cat' tekil).",
        "4": "'There does' yapısı kullanılmaz."
      },
      "rule": "Tekil isimlerle ('a / an + isim') her zaman 'There is' kullanılır."
    },
    {
      "id": "fp2-18",
      "unit": "past",
      "difficulty": "Temel",
      "context": null,
      "prompt": "I bought some ______ for my friends in Istanbul: magnets and postcards.",
      "options": [
        "souvenirs",
        "a phone",
        "a luggage",
        "a passport",
        "a credit card"
      ],
      "correctIndex": 0,
      "explanation": "Magnet ve kartpostal ('magnets and postcards') turistik hediyelik eşyalardır ('souvenirs'); ayrıca 'some' sonrası çoğul isim gerekir.",
      "distractors": {
        "1": "'some' ile 'a' belgisiz artikeli yan yana gelemez ve magnet/kartpostal telefon değildir.",
        "2": "'luggage' sayılamaz ('a luggage' yanlıştır) ve hediyelik eşya değildir.",
        "3": "Pasaport arkadaşa alınan hediye değildir.",
        "4": "Kredi kartı ödeme aracıdır, ayrıca 'some + a' hatalıdır."
      },
      "rule": "Hediyelik eşyalar = 'souvenirs' (magnet, postcard); 'luggage' ise sayılamaz isimdir ('a luggage' denmez)."
    },
    {
      "id": "fp2-19",
      "unit": "past",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: ______ you eat breakfast this morning?\nB: No, I ______.",
      "options": [
        "Were / wasn't",
        "Did / did",
        "Did / didn't",
        "Are / am",
        "Was / wasn't"
      ],
      "correctIndex": 2,
      "explanation": "'eat' eylem fiili olduğu ve 'this morning' geçmiş zamanı anlattığı için soru 'Did', olumsuz kısa cevap 'didn't' ile tamamlanır.",
      "distractors": {
        "0": "'eat' fiiliyle 'Were' kullanılamaz.",
        "1": "'No' olumsuzuna olumlu 'did' gelemez.",
        "3": "Cümle geçmiş eylem sormaktadır; 'Are/am' uyumsuzdur.",
        "4": "'you' ile 'Was' kullanılmaz ve fiil eylem fiilidir."
      },
      "rule": "Cümlede eylem fiili varsa geçmiş zaman sorusu mutlaka 'Did + özne + V1?' şeklinde kurulur."
    },
    {
      "id": "fp2-20",
      "unit": "past",
      "difficulty": "Temel",
      "context": null,
      "prompt": "Last summer, we ______ a high mountain.",
      "options": [
        "went",
        "stayed",
        "visited",
        "climbed",
        "lost"
      ],
      "correctIndex": 3,
      "explanation": "Yüksek bir dağa ('a high mountain') tırmanmak anlamına gelen fiil 'climbed' (climb → climbed)dır.",
      "distractors": {
        "0": "'went' fiili bir yere giderken 'to' gerektirir ('went to the mountain').",
        "1": "'stayed' konaklamak demektir; dağ ile edatsız kullanılmaz.",
        "2": "Dağ genellikle gezilmekten ziyade tırmanılır ('climbed a high mountain' ders notu kalıbıdır).",
        "4": "'lost' kaybetmektir; anlamca uyumsuz."
      },
      "rule": "Ders notu fiil eşleşmeleri: 'climb a mountain' (dağa tırmanmak), 'stay in a hotel', 'visit a museum'."
    },
    {
      "id": "fp2-21",
      "unit": "future-grammar",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: ______ is your best friend?\nB: Ali is.",
      "options": [
        "Where",
        "Who",
        "How many",
        "How often",
        "Why"
      ],
      "correctIndex": 1,
      "explanation": "Cevapta 'Ali is.' şeklinde kişi adı verildiği için 'Who' (Kim) sorulmalıdır.",
      "distractors": {
        "0": "Yer sorar.",
        "2": "Sayı sorar.",
        "3": "Sıklık sorar.",
        "4": "Sebep sorar."
      },
      "rule": "'Who is ...?' kişi kimliğini sorar."
    },
    {
      "id": "fp2-22",
      "unit": "future-grammar",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: ______ do you go to school?\nB: By bus.",
      "options": [
        "How much",
        "What",
        "Who",
        "How",
        "Why"
      ],
      "correctIndex": 3,
      "explanation": "Cevap 'By bus' (Otobüsle) şeklinde ulaşım yöntemini verdiği için 'How' (Nasıl) sorusu kullanılır.",
      "distractors": {
        "0": "Fiyat veya sayılamayan miktar sorar.",
        "1": "Nesne/eylem sorar.",
        "2": "Kişi sorar.",
        "4": "Neden sorar."
      },
      "rule": "Ulaşım şekli ('by bus, by train, on foot') sorulurken 'How do/did/are you going to...?' kalıbı kullanılır."
    },
    {
      "id": "fp2-23",
      "unit": "future-grammar",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: What is your dad doing now?\nB: ______",
      "options": [
        "He is 45 years old.",
        "He likes fishing.",
        "He is washing the car.",
        "He lives in Izmir.",
        "He is from Spain."
      ],
      "correctIndex": 2,
      "explanation": "'What is ... doing now?' sorusuna uygun olarak şu anda yapılan eylem 'He is washing the car.' seçilir.",
      "distractors": {
        "0": "Yaşını söyler.",
        "1": "Hobisini anlatır.",
        "3": "Yaşadığı şehri söyler.",
        "4": "Memleketini belirtir."
      },
      "rule": "'doing now' sorularına her zaman 'am/is/are + V-ing' ile cevap verilir."
    },
    {
      "id": "fp2-24",
      "unit": "comparatives",
      "difficulty": "Orta",
      "context": null,
      "prompt": "My room is ______ your room.",
      "options": [
        "bigger",
        "big",
        "as big as",
        "more big as",
        "as bigger"
      ],
      "correctIndex": 2,
      "explanation": "Boşluktan sonra 'than' olmadığı için comparative form ('bigger') tek başına bağlanamaz; eşitlik kalıbı 'as big as' tek doğru yapıdır.",
      "distractors": {
        "0": "'than' eksik olduğu için 'bigger your room' yazılamaz ('bigger than your room' gerekirdi).",
        "1": "İki oda arasında karşılaştırma bağı yok.",
        "3": "'big' başına 'more' almaz ve 'as' ile kullanılmaz.",
        "4": "'as ... as' içine '-er' ekli sıfat gelmez, yalın sıfat gerekir."
      },
      "rule": "'as + yalın sıfat + as' eşitlik bildirir; comparative gibi 'than' gerektirmez."
    },
    {
      "id": "fp2-25",
      "unit": "past",
      "difficulty": "Orta",
      "context": null,
      "prompt": "A: ______\nB: Thanks. I was on vacation last week.",
      "options": [
        "I just bought my ticket.",
        "We went to a great restaurant.",
        "Were you on vacation last week?",
        "You look great!",
        "Where were you yesterday?"
      ],
      "correctIndex": 3,
      "explanation": "Cevap 'Thanks.' (Teşekkürler) diye başladığı ve sebebini tatille açıkladığı için öncesinde bir iltifat olan 'You look great!' (Harika görünüyorsun!) gelmelidir.",
      "distractors": {
        "0": "Bilet aldığını söylemek 'Teşekkürler' cevabını getirmez.",
        "1": "Restorana gitmekten bahsetmek bağlama uymaz.",
        "2": "Evet/Hayır sorusuna 'Thanks' değil 'Yes, I was' diye cevap verilir.",
        "4": "'Where' sorusuna 'Thanks' ile karşılık verilmez."
      },
      "rule": "Diyalog sorularında yanıtın ilk kelimesine ('Thanks', 'Yes/No', 'Because') dikkat et."
    },
    {
      "id": "fp2-26",
      "unit": "describe",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: What's your neighbour like?\nB: ______",
      "options": [
        "She is friendly and quiet.",
        "She is wearing a hat.",
        "She looks like my aunt.",
        "She likes tea.",
        "She is cooking."
      ],
      "correctIndex": 0,
      "explanation": "'What's ... like?' karakter sorduğu için 'friendly and quiet' (arkadaş canlısı ve sakin) doğru yanıttır.",
      "distractors": {
        "1": "O an ne giydiğini söyler.",
        "2": "Kime benzediğini söyler.",
        "3": "Ne sevdiğini söyler.",
        "4": "Şu an ne yaptığını söyler."
      },
      "rule": "Kişilik sıfatları ('friendly, quiet, patient, serious') 'What's ... like?' sorusuna yanıt olur."
    },
    {
      "id": "fp2-27",
      "unit": "describe",
      "difficulty": "Orta",
      "context": null,
      "prompt": "A: ______? Is he young or old?\nB: He is old with short gray hair.",
      "options": [
        "What is Tom like",
        "What does Tom like",
        "What does Tom look like",
        "Who does Tom like",
        "Where is Tom"
      ],
      "correctIndex": 2,
      "explanation": "Yaşlı/genç ve kısa gri saç dış görünüş özellikleridir; dış görünüşü 'What does Tom look like?' sorar.",
      "distractors": {
        "0": "Karakteri sorar, dış görünüşü sormaz.",
        "1": "Sevdiği şeyleri sorar.",
        "3": "Kimi sevdiğini sorar.",
        "4": "Nerede olduğunu sorar."
      },
      "rule": "Soruda 'hair / eyes / young or old / tall or short' geçiyorsa daima 'look like' seçilir."
    },
    {
      "id": "fp2-28",
      "unit": "describe",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: Who does your sister look like?\nB: ______",
      "options": [
        "She likes her cat.",
        "She is very smart.",
        "She goes to the cinema.",
        "She looks like our father.",
        "She likes our parents."
      ],
      "correctIndex": 3,
      "explanation": "Kime benzediği ('Who does she look like?') sorulunca 'She looks like our father.' cevabı verilir.",
      "distractors": {
        "0": "Kedisini sevdiğini söyler.",
        "1": "Zeki olduğunu (karakter) söyler.",
        "2": "Sinemaya gittiğini söyler.",
        "4": "Anne-babasını sevdiğini söyler."
      },
      "rule": "'Who does [X] look like?' = '[X] dış görünüş olarak kime benziyor?'"
    },
    {
      "id": "fp2-29",
      "unit": "describe",
      "difficulty": "Temel",
      "context": null,
      "prompt": "She wears beautiful clothes. She is very ______.",
      "options": [
        "stylish",
        "messy",
        "athletic",
        "funny",
        "helpful"
      ],
      "correctIndex": 0,
      "explanation": "Güzel ve özenli kıyafetler giyen kişi 'stylish' (şık, tarz sahibi)tir.",
      "distractors": {
        "1": "'messy' dağınık demektir; güzel kıyafet giymenin tam zıttıdır.",
        "2": "'athletic' sportif demektir.",
        "3": "'funny' komik demektir.",
        "4": "'helpful' yardımsever demektir."
      },
      "rule": "'wears beautiful clothes' = stylish (şık); 'plays many sports' = athletic."
    },
    {
      "id": "fp2-30",
      "unit": "can-places",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: Hello, can I speak to Ms. Adams?\nB: ______",
      "options": [
        "She is a good teacher.",
        "Sure. It's on the table.",
        "I’m afraid, she is busy at the moment.",
        "I'm looking for Room 5.",
        "Very good."
      ],
      "correctIndex": 2,
      "explanation": "Telefonda istenen kişinin meşgul olduğunu kibarca söyleme kalıbı 'I'm afraid, she is busy at the moment.'tır.",
      "distractors": {
        "0": "Mesleğini över, telefon görüşmesine cevap vermez.",
        "1": "İnsan için 'It's on the table' kullanılmaz.",
        "3": "Oda numarası arayan kişinin cümlesidir.",
        "4": "Bağlamsız kısa onay ifadesidir."
      },
      "rule": "'I'm afraid, he/she is busy at the moment.' = Üzgünüm, şu an meşgul (telefon kalıbı)."
    },
    {
      "id": "fp2-31",
      "unit": "past",
      "difficulty": "Temel",
      "context": null,
      "prompt": "Sue had a terrible day. She ______ all her money and her luggage.",
      "options": [
        "sent",
        "missed",
        "made",
        "lost",
        "did"
      ],
      "correctIndex": 3,
      "explanation": "Kötü bir gün geçiren Sue tüm parasını ve bavulunu 'kaybetmiştir': 'lose → lost'.",
      "distractors": {
        "0": "'sent' göndermek anlamındadır, kötü tatil/gün nedenine uymaz.",
        "1": "'missed' kaçırmak (otobüs/tren); para veya bavul kaçırılmaz.",
        "2": "'made' yapmak/üretmektir.",
        "4": "'did' para/bavul ile kullanılmaz."
      },
      "rule": "Düzensiz fiiller: 'lose → lost' (para, telefon veya bagaj kaybetmek)."
    },
    {
      "id": "fp2-32",
      "unit": "can-places",
      "difficulty": "Temel",
      "context": null,
      "prompt": "There is a big ______ of a man on a horse in the square.",
      "options": [
        "market",
        "cathedral",
        "zoo",
        "statue",
        "library"
      ],
      "correctIndex": 3,
      "explanation": "Meydanda at üzerindeki adam figürü bir heykeli yani 'statue' kelimesini anlatır.",
      "distractors": {
        "0": "'market' pazar/çarşıdır.",
        "1": "'cathedral' katedraldir.",
        "2": "'zoo' hayvanat bahçesidir.",
        "4": "'library' kütüphanedir."
      },
      "rule": "'statue of ...' = ... heykeli (genelde 'in the square' — meydanda bulunur)."
    },
    {
      "id": "fp2-33",
      "unit": "can-places",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: Can I park here?\nB: ______",
      "options": [
        "Yes, you do.",
        "Yes, can.",
        "No, you can't.",
        "No, can't.",
        "Yes, can you."
      ],
      "correctIndex": 2,
      "explanation": "'Can I park here?' sorusuna doğru özne ve yardımcı fiille verilen tek geçerli kısa cevap 'No, you can't.'tır.",
      "distractors": {
        "0": "'Can' sorusuna 'do' ile yanıt verilmez.",
        "1": "Özne ('you') eksik.",
        "3": "Özne ('you') eksik.",
        "4": "Kısa cevapta devrik soru sırası ('can you') kullanılmaz."
      },
      "rule": "'Can I...?' kısa cevaplarında kelime sırası: Yes/No + özne + can/can't."
    },
    {
      "id": "fp2-34",
      "unit": "past",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: What did you do yesterday?\nB: ______",
      "options": [
        "I met my friends.",
        "I am going to watch a film.",
        "I always eat two eggs for breakfast.",
        "I am on the beach.",
        "My friends are going to visit me."
      ],
      "correctIndex": 0,
      "explanation": "'did you do yesterday' (dün ne yaptın?) geçmiş zaman sorusuna V2 geçmiş zamanlı 'I met my friends.' (Arkadaşlarımla buluştum) cevabı uygundur.",
      "distractors": {
        "1": "'am going to' gelecek planıdır, dünü anlatmaz.",
        "2": "'always eat' genel alışkanlıktır.",
        "3": "'I am on the beach' şimdiki yer bilgisidir.",
        "4": "Gelecek zaman planıdır."
      },
      "rule": "Düzensiz fiiller: 'meet → met'; 'yesterday' sorularına mutlaka Simple Past (V2/was-were) ile yanıt verilir."
    },
    {
      "id": "fp2-35",
      "unit": "can-places",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: Is there a bus stop near your school?\nB: ______",
      "options": [
        "Yes, there isn't.",
        "No, there is.",
        "Yes, there are.",
        "Yes, there is.",
        "No, there are."
      ],
      "correctIndex": 3,
      "explanation": "'Is there a bus stop...?' tekil sorusunun doğru olumlu kısa cevabı 'Yes, there is.' olur.",
      "distractors": {
        "0": "'Yes' ile olumsuz 'isn't' uyuşmaz.",
        "1": "'No' ile olumlu 'is' uyuşmaz.",
        "2": "Soru tekil ('Is there') olduğu için çoğul 'there are' kullanılmaz.",
        "4": "Hem 'No/are' çelişkili hem soru tekildir."
      },
      "rule": "Soruda 'Is there' varsa kısa cevap da mutlaka 'there is / there isn't' içerir."
    },
    {
      "id": "fp2-36",
      "unit": "can-places",
      "difficulty": "Temel",
      "context": null,
      "prompt": "There weren’t ______ chairs in the room.",
      "options": [
        "a",
        "an",
        "the",
        "any",
        "some"
      ],
      "correctIndex": 3,
      "explanation": "Geçmiş zamanlı olsa da cümle olumsuz çoğul ('There weren't ... chairs') olduğu için 'hiç' anlamında 'any' kullanılır.",
      "distractors": {
        "0": "'a' yalnız tekil isimlerle kullanılır.",
        "1": "'an' yalnız tekil isimlerle kullanılır.",
        "2": "Olumsuz varlık cümlesinde ('hiç sandalye yoktu') 'the' değil 'any' gerekir.",
        "4": "'some' olumlu cümlelerde kullanılır, 'weren't' içinde kullanılmaz."
      },
      "rule": "Zaman geçmiş de olsa ('weren't'), çoğul olumsuz cümlede her zaman 'any' kullanılır."
    },
    {
      "id": "fp2-37",
      "unit": "comparatives",
      "difficulty": "Orta",
      "context": null,
      "prompt": "Jack ______ his brother. He is shorter.",
      "options": [
        "is taller",
        "isn’t as tall as",
        "isn’t tall",
        "is taller than",
        "is as tall as"
      ],
      "correctIndex": 1,
      "explanation": "İkinci cümle 'He is shorter' (O daha kısa) dediği için Jack erkek kardeşi kadar uzun değildir: 'isn't as tall as'.",
      "distractors": {
        "0": "Hem anlamca ters ('daha kısa') hem 'than' eksik.",
        "2": "Kardeşini bağlayan karşılaştırma yapısı yok ('isn't tall his brother' dilbilgisel olarak yanlıştır).",
        "3": "'He is shorter' bilgisiyle tam zıt anlamdadır.",
        "4": "Eşit boyda olduklarını söyler, oysa 'He is shorter' denmiş."
      },
      "rule": "'isn't as [sıfat] as' = '... kadar [sıfat] değil' (ör. Jack isn't as tall as his brother = Jack is shorter)."
    },
    {
      "id": "fp2-38",
      "unit": "past",
      "difficulty": "Temel",
      "context": null,
      "prompt": "You can pay in a shop without cash if you have ______.",
      "options": [
        "souvenirs",
        "a phone",
        "a luggage",
        "a passport",
        "a credit card"
      ],
      "correctIndex": 4,
      "explanation": "Nakit olmadan ('without cash') ödeme yapmayı sağlayan şey 'a credit card' (kredi kartı)dır.",
      "distractors": {
        "0": "Hediyelik eşya ödeme aracı değildir.",
        "1": "Ünite kelime bilgisinde 'pay without cash' doğrudan 'credit card' tanımıdır.",
        "2": "'luggage' bavuldur ve sayılamaz ('a luggage' hatalıdır).",
        "3": "Pasaport kimlik/seyahat belgesidir, ödeme aracı değildir."
      },
      "rule": "Seyahat & alışveriş kelimeleri: 'pay without cash' → credit card; magnets/postcards → souvenirs."
    },
    {
      "id": "fp2-39",
      "unit": "past",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: ______ they at the party last night?\nB: Yes, they ______.",
      "options": [
        "Did / did",
        "Were / were",
        "Was / wasn't",
        "Are / are",
        "Did / were"
      ],
      "correctIndex": 1,
      "explanation": "Cümlede eylem fiili yok, yer/durum ('at the party') var ve özne çoğul 'they' olduğu için 'Were / were' kullanılır.",
      "distractors": {
        "0": "Eylem fiili olmadığı için 'Did' kullanılamaz.",
        "2": "'they' çoğuldur ('Was' gelmez) ve 'Yes' ile 'wasn't' çelişir.",
        "3": "'last night' geçmiş zamandır, 'Are' şimdiki zamandır.",
        "4": "Soru ve cevap yardımcı fiilleri uyumlu olmalıdır ('Were / were')."
      },
      "rule": "Geçmiş zamanda 'you / we / they' ile fiilsiz yer/durum sorularında 'Were' kullanılır."
    },
    {
      "id": "fp2-40",
      "unit": "future-grammar",
      "difficulty": "Temel",
      "context": null,
      "prompt": "We went to the cinema ______ bus.",
      "options": [
        "with",
        "by",
        "the",
        "in",
        "near"
      ],
      "correctIndex": 1,
      "explanation": "Ulaşım araçlarıyla genel seyahat bildirirken 'by + araç' (artikelsiz!) kullanılır: 'by bus'.",
      "distractors": {
        "0": "Araçlarla 'with bus' denmez.",
        "2": "'the bus' edatsız olarak gitme aracı bağlamaz.",
        "3": "'in' taksi/araba gibi araçlar için 'in a car/taxi' şeklinde artikel alır, artikelsiz 'in bus' denmez.",
        "4": "'near' yakınında demektir."
      },
      "rule": "Ulaşım edatı: 'by bus / by train / by plane / by car' (arada 'a' veya 'the' yok!), istisna: 'on foot'."
    },
    {
      "id": "sc-01",
      "unit": "past",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: ______ they visit some art galleries last weekend?\nB: Yes, they did.",
      "options": [
        "Are",
        "Did",
        "Do",
        "Were"
      ],
      "correctIndex": 1,
      "explanation": "'last weekend' geçmiş zamanı gösterir ve cümlede 'visit' eylem fiili vardır; kısa cevap da 'Yes, they did.' olduğu için soru 'Did' ile sorulur.",
      "distractors": {
        "0": "'Are' şimdiki/geniş zaman yardımcı fiilidir; ayrıca 'visit' yalın fiiliyle gelmez.",
        "2": "'Do' geniş zamandır, 'last weekend' ve 'did' ile uyuşmaz.",
        "3": "'Were' fiilsiz durum/yer cümlelerinde kullanılır ('visit' ile kurulmaz)."
      },
      "rule": "Geçmişte eylem fiili içeren sorularda 'Did + özne + V1?' kurulur; kısa cevapta 'did/didn't' gelir."
    },
    {
      "id": "sc-02",
      "unit": "future-grammar",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: What's Matteo ______ to do tonight?\nB: He's going to go to a show.",
      "options": [
        "goes",
        "going",
        "doing",
        "does"
      ],
      "correctIndex": 1,
      "explanation": "'What's Matteo ___ to do tonight?' kalıbı gelecek planı soran 'be going to + V1' yapısıdır ('What is Matteo going to do...?').",
      "distractors": {
        "0": "'is Matteo goes' İngilizcede gramer olarak imkansızdır.",
        "2": "'What is Matteo doing to do?' hatalı ve anlamsız bir yapı kurar.",
        "3": "'is' yardımcı fiiliyle 'does' birlikte kullanılamaz."
      },
      "rule": "Gelecek planı yapısı daima 'am/is/are + going to + V1' şeklindedir."
    },
    {
      "id": "sc-03",
      "unit": "can-places",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: Can they take a taxi?\nB: No, they ______.",
      "options": [
        "aren't",
        "can't",
        "didn't",
        "don't"
      ],
      "correctIndex": 1,
      "explanation": "Soru 'Can' ile sorulduğu için olumsuz kısa cevap da aynı yardımcı fiille 'No, they can't.' şeklinde verilmelidir.",
      "distractors": {
        "0": "'Are' ile sorulmadığı için 'aren't' gelmez.",
        "2": "Geçmiş zaman sorusu ('Did') değildir.",
        "3": "Geniş zaman ('Do') sorusu değildir."
      },
      "rule": "Evet/Hayır sorularında kısa cevap her zaman sorunun başındaki yardımcı fiili ('Can → can/can't') tekrarlar."
    },
    {
      "id": "sc-04",
      "unit": "past",
      "difficulty": "Orta",
      "context": null,
      "prompt": "A: Are you at the airport?\nB: Yes, I am, but they ______ my luggage.",
      "options": [
        "lose",
        "losing",
        "losed",
        "lost"
      ],
      "correctIndex": 3,
      "explanation": "Havalimanındayken bagajın kaybolmuş olma durumu geçmişte gerçekleştiği için düzensiz 'lose' fiilinin V2 hali olan 'lost' kullanılır.",
      "distractors": {
        "0": "'lose' geniş zaman veya yalın haldir; 'her gün bagajımı kaybederler' gibi genel alışkanlık anlamı verir.",
        "1": "Önünde 'are' yardımcı fiili olmadan '-ing' tek başına yüklem olamaz.",
        "2": "'lose' düzenli değildir; İngilizcede 'losed' diye bir kelime yoktur."
      },
      "rule": "'lose' fiili düzensizdir: V1 lose → V2 lost (kesinlikle 'losed' yazılmaz)."
    },
    {
      "id": "sc-05",
      "unit": "future-grammar",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: What are your plans for the weekend?\nB: We ______ go to the mountains.",
      "options": [
        "are going to",
        "didn't",
        "don't",
        "are going"
      ],
      "correctIndex": 0,
      "explanation": "Hafta sonu planları sorulduğu ve boşluktan hemen sonra 'go' (V1) fiili geldiği için tam gelecek kalıbı 'are going to' gerekir.",
      "distractors": {
        "1": "'didn't' geçmiş zamandır; hafta sonu planını ifade etmez.",
        "2": "'don't' olumsuz alışkanlıktır; plan bildirmez.",
        "3": "'We are going go' hatalıdır — ardından yalın fiil ('go') gelebilmesi için 'to' zorunludur."
      },
      "rule": "'going to + V1' kalıbında iki fiil arasına 'to' koymayı unutma ('We are going TO go')."
    },
    {
      "id": "sc-06",
      "unit": "can-places",
      "difficulty": "Orta",
      "context": "Diyalogu dilbilgisi (grammar) açısından incele:\n\nA: Is there a department store next door?\nB: No, there aren't.",
      "prompt": "Yukarıdaki konuşma dilbilgisi kurallarına göre doğru mu, yanlış mı?",
      "options": [
        "Doğru (Correct)",
        "Yanlış (Incorrect)"
      ],
      "correctIndex": 1,
      "explanation": "Soru 'Is there a department store...?' şeklinde TEKİL sorulmuştur. Cevapta çoğul 'aren't' değil tekil 'No, there isn't.' kullanılmalıydı; bu yüzden cümle YANLIŞTIR.",
      "distractors": {
        "0": "'Is there' (tekil) ile 'aren't' (çoğul) uyuşmadığı için doğru kabul edilemez."
      },
      "rule": "'Is there a ...?' tekil sorusu asla 'aren't' ile yanıtlanmaz; doğru cevap 'No, there isn't.'tır."
    },
    {
      "id": "sc-07",
      "unit": "describe",
      "difficulty": "Temel",
      "context": "Diyalogu dilbilgisi (grammar) açısından incele:\n\nA: What's the movie star like?\nB: He's smart and funny.",
      "prompt": "Yukarıdaki konuşma dilbilgisi kurallarına göre doğru mu, yanlış mı?",
      "options": [
        "Doğru (Correct)",
        "Yanlış (Incorrect)"
      ],
      "correctIndex": 0,
      "explanation": "'What's ... like?' sorusu karakter/izlenim sorar ve cevap 'He's smart and funny.' (Zeki ve eğlencelidir) şeklinde tam uyumlu kişilik sıfatları vermiştir; konuşma DOĞRUDUR.",
      "distractors": {
        "1": "Soru yapısı ('What's = What is') ve cevaptaki kişilik sıfatları tamamen doğrudur."
      },
      "rule": "'What's [X] like?' sorusu + kişilik sıfatı cevabı (%100 doğru eşleşme)."
    },
    {
      "id": "sc-08",
      "unit": "future-grammar",
      "difficulty": "Orta",
      "context": "Diyalogu dilbilgisi (grammar) açısından incele:\n\nA: Are we going to take a tour?\nB: No, we aren't going.",
      "prompt": "Yukarıdaki konuşma dilbilgisi kurallarına göre doğru mu, yanlış mı?",
      "options": [
        "Doğru (Correct)",
        "Yanlış (Incorrect)"
      ],
      "correctIndex": 1,
      "explanation": "'Are we going to take a tour?' sorusuna kısa cevap verirken 'going' tekrarlanmaz; sadece yardımcı fiille 'No, we aren't.' (veya tam olarak 'No, we aren't going to take a tour.') denmelidir.",
      "distractors": {
        "0": "Kısa cevapta 'aren't going' şeklinde eksik bırakmak gramer hatasıdır ('No, we aren't.' gerekir)."
      },
      "rule": "'be going to' kısa cevapları sadece 'be' fiiliyle biter: 'Yes, we are. / No, we aren't.' ('going' eklenmez)."
    },
    {
      "id": "sc-09",
      "unit": "past",
      "difficulty": "Temel",
      "context": "Diyalogu dilbilgisi (grammar) açısından incele:\n\nA: Where did she buy those souvenirs?\nB: No, she didn't.",
      "prompt": "Yukarıdaki konuşma dilbilgisi kurallarına göre doğru mu, yanlış mı?",
      "options": [
        "Doğru (Correct)",
        "Yanlış (Incorrect)"
      ],
      "correctIndex": 1,
      "explanation": "Soru 'Where' (Nerede?) diye bir mekan soran Wh- sorusudur; Evet/Hayır ('No, she didn't.') ile cevap verilemez (ör. 'She bought them at the museum.' gibi yer vermeliydi).",
      "distractors": {
        "0": "'Where / What / When' gibi bilgi sorularına 'Yes/No' cevabı verilmesi anlamsal/dilbilgisel hatadır."
      },
      "rule": "'Where / What / When / Why' sorularına asla 'Yes/No' ile kısa cevap verilmez; istenen bilgi verilir."
    },
    {
      "id": "sc-10",
      "unit": "can-places",
      "difficulty": "Temel",
      "context": "Diyalogu dilbilgisi (grammar) açısından incele:\n\nA: Can I take the subway to Brooklyn?\nB: Yes, you can.",
      "prompt": "Yukarıdaki konuşma dilbilgisi kurallarına göre doğru mu, yanlış mı?",
      "options": [
        "Doğru (Correct)",
        "Yanlış (Incorrect)"
      ],
      "correctIndex": 0,
      "explanation": "'Can I take the subway...?' sorusuna doğru özne değişimiyle ('I → you') ve aynı yardımcı fiille 'Yes, you can.' cevabı verilmiştir; tamamen DOĞRUDUR.",
      "distractors": {
        "1": "'Can I ...?' → 'Yes, you can.' kalıbı kurallara tamamen uygundur."
      },
      "rule": "'Can I + V1?' sorusu için 'Yes, you can.' standart doğru kısa cevaptır."
    },
    {
      "id": "sc-11",
      "unit": "reading",
      "difficulty": "Temel",
      "context": "My Vacation in Prague — by Charlie Andover\n\nI went to Prague ten years ago. It wasn't the best vacation, but it was interesting. There are a lot of great museums in Prague. My favorite was the National Gallery. I saw some old and famous European paintings there. I took a tour by boat on the Vltava River. And I walked in the city every day. That’s usually the best way to see things. I also visited the Prague Castle.\n\nMost of the time, I ate at a restaurant across from my hotel. The food wasn't great, but it was cheap. It was a lot cheaper than food in my town. I took buses, and I took the subway, too. They were good. The bus drivers were friendly. The subway stations were clean. They were cleaner than our subway stations at home.\n\nMy hotel was awful. The bed was older than my grandmother, and there weren't any chairs. But I met an interesting person there. He's a doctor from Brazil. He speaks Portuguese, English, and some Czech. We are still friends. Next spring, I'm going to go to Vienna with him and his wife.",
      "prompt": "Metne göre şu ifade Doğru mu (True) Yanlış mı (False)?\n\"Charlie went to Prague last year.\"",
      "options": [
        "Doğru (True)",
        "Yanlış (False)"
      ],
      "correctIndex": 1,
      "explanation": "Metnin ilk cümlesi 'I went to Prague ten years ago.' (On yıl önce gittim) demektedir. Geçen yıl ('last year') gitmediği için ifade YANLIŞTIR (False).",
      "distractors": {
        "0": "Metinde açıkça 'ten years ago' (10 yıl önce) yazmaktadır."
      },
      "rule": "Okuma sorularında zaman ifadelerini ('ten years ago' ≠ 'last year') mutlaka karşılaştır."
    },
    {
      "id": "sc-12",
      "unit": "reading",
      "difficulty": "Temel",
      "context": "My Vacation in Prague — by Charlie Andover\n\nI went to Prague ten years ago. It wasn't the best vacation, but it was interesting. There are a lot of great museums in Prague. My favorite was the National Gallery. I saw some old and famous European paintings there. I took a tour by boat on the Vltava River. And I walked in the city every day. That’s usually the best way to see things. I also visited the Prague Castle.\n\nMost of the time, I ate at a restaurant across from my hotel. The food wasn't great, but it was cheap. It was a lot cheaper than food in my town. I took buses, and I took the subway, too. They were good. The bus drivers were friendly. The subway stations were clean. They were cleaner than our subway stations at home.\n\nMy hotel was awful. The bed was older than my grandmother, and there weren't any chairs. But I met an interesting person there. He's a doctor from Brazil. He speaks Portuguese, English, and some Czech. We are still friends. Next spring, I'm going to go to Vienna with him and his wife.",
      "prompt": "Metne göre şu ifade Doğru mu (True) Yanlış mı (False)?\n\"Charlie did not see art.\"",
      "options": [
        "Doğru (True)",
        "Yanlış (False)"
      ],
      "correctIndex": 1,
      "explanation": "İlk paragrafta 'I saw some old and famous European paintings there.' (Eski ve ünlü Avrupa tablolarını gördüm) diyor. Yani sanat eserleri gördü; bu yüzden 'did not see art' ifadesi YANLIŞTIR (False).",
      "distractors": {
        "0": "Ulusal Galeri'de ünlü tablolar ('paintings') gördüğünü açıkça söylüyor."
      },
      "rule": "'paintings / museums / National Gallery' ifadeleri metinde sanat ('art') gördüğünü kanıtlar."
    },
    {
      "id": "sc-13",
      "unit": "reading",
      "difficulty": "Orta",
      "context": "My Vacation in Prague — by Charlie Andover\n\nI went to Prague ten years ago. It wasn't the best vacation, but it was interesting. There are a lot of great museums in Prague. My favorite was the National Gallery. I saw some old and famous European paintings there. I took a tour by boat on the Vltava River. And I walked in the city every day. That’s usually the best way to see things. I also visited the Prague Castle.\n\nMost of the time, I ate at a restaurant across from my hotel. The food wasn't great, but it was cheap. It was a lot cheaper than food in my town. I took buses, and I took the subway, too. They were good. The bus drivers were friendly. The subway stations were clean. They were cleaner than our subway stations at home.\n\nMy hotel was awful. The bed was older than my grandmother, and there weren't any chairs. But I met an interesting person there. He's a doctor from Brazil. He speaks Portuguese, English, and some Czech. We are still friends. Next spring, I'm going to go to Vienna with him and his wife.",
      "prompt": "Metne göre şu ifade Doğru mu (True) Yanlış mı (False)?\n\"The food in Prague was not as expensive as the food in Charlie's town.\"",
      "options": [
        "Doğru (True)",
        "Yanlış (False)"
      ],
      "correctIndex": 0,
      "explanation": "İkinci paragrafta 'It was a lot cheaper than food in my town.' (Memleketimdeki yemekten çok daha ucuzdu) yazıyor. Daha ucuz olması = 'memleketindeki kadar pahalı değil (not as expensive as)' demektir. İfade DOĞRUDUR (True).",
      "distractors": {
        "1": "'cheaper than X' ile 'not as expensive as X' aynı anlama gelen eşdeğer yapılardır."
      },
      "rule": "'A is cheaper than B' ile 'A is not as expensive as B' anlamca birbirinin aynısıdır."
    },
    {
      "id": "sc-14",
      "unit": "reading",
      "difficulty": "Orta",
      "context": "My Vacation in Prague — by Charlie Andover\n\nI went to Prague ten years ago. It wasn't the best vacation, but it was interesting. There are a lot of great museums in Prague. My favorite was the National Gallery. I saw some old and famous European paintings there. I took a tour by boat on the Vltava River. And I walked in the city every day. That’s usually the best way to see things. I also visited the Prague Castle.\n\nMost of the time, I ate at a restaurant across from my hotel. The food wasn't great, but it was cheap. It was a lot cheaper than food in my town. I took buses, and I took the subway, too. They were good. The bus drivers were friendly. The subway stations were clean. They were cleaner than our subway stations at home.\n\nMy hotel was awful. The bed was older than my grandmother, and there weren't any chairs. But I met an interesting person there. He's a doctor from Brazil. He speaks Portuguese, English, and some Czech. We are still friends. Next spring, I'm going to go to Vienna with him and his wife.",
      "prompt": "Metne göre şu ifade Doğru mu (True) Yanlış mı (False)?\n\"The subway stations weren't as clean as the stations in Charlie's town.\"",
      "options": [
        "Doğru (True)",
        "Yanlış (False)"
      ],
      "correctIndex": 1,
      "explanation": "Metin 'They were cleaner than our subway stations at home.' (Bizim memleketimizdeki metro istasyonlarından daha temizdi) diyor. Yani Prag'daki istasyonlar DAHA temizdi; bu cümle tam tersini söylediği için YANLIŞTIR (False).",
      "distractors": {
        "0": "'weren't as clean as' daha kirli olduklarını ima eder, oysa metin Prag metro istasyonlarının daha temiz olduğunu söylüyor."
      },
      "rule": "'cleaner than home' ≠ 'weren't as clean as home'; olumsuz 'not as...as' kıyaslamayı ters çevirir."
    },
    {
      "id": "sc-15",
      "unit": "reading",
      "difficulty": "Orta",
      "context": "My Vacation in Prague — by Charlie Andover\n\nI went to Prague ten years ago. It wasn't the best vacation, but it was interesting. There are a lot of great museums in Prague. My favorite was the National Gallery. I saw some old and famous European paintings there. I took a tour by boat on the Vltava River. And I walked in the city every day. That’s usually the best way to see things. I also visited the Prague Castle.\n\nMost of the time, I ate at a restaurant across from my hotel. The food wasn't great, but it was cheap. It was a lot cheaper than food in my town. I took buses, and I took the subway, too. They were good. The bus drivers were friendly. The subway stations were clean. They were cleaner than our subway stations at home.\n\nMy hotel was awful. The bed was older than my grandmother, and there weren't any chairs. But I met an interesting person there. He's a doctor from Brazil. He speaks Portuguese, English, and some Czech. We are still friends. Next spring, I'm going to go to Vienna with him and his wife.",
      "prompt": "Metne göre şu ifade Doğru mu (True) Yanlış mı (False)?\n\"Charlie met a Portuguese doctor.\"",
      "options": [
        "Doğru (True)",
        "Yanlış (False)"
      ],
      "correctIndex": 1,
      "explanation": "Son paragrafta doktor için 'He's a doctor from Brazil. He speaks Portuguese...' diyor. Yani doktor Portekizli değil Brezilyalıdır (sadece Portekizce konuşuyor); ifade YANLIŞTIR (False).",
      "distractors": {
        "0": "'speaks Portuguese' (Portekizce konuşuyor) ile 'Portuguese' (Portekiz vatandaşı) tuzağına düşmemelisin; ülkesi Brezilya'dır."
      },
      "rule": "Okumada milliyet-dil tuzağına dikkat: Brezilyalılar Portekizce konuşur ama milliyetleri 'Brazilian'dır."
    },
    {
      "id": "sc-16",
      "unit": "reading",
      "difficulty": "Temel",
      "context": "My Vacation in Prague — by Charlie Andover\n\nI went to Prague ten years ago. It wasn't the best vacation, but it was interesting. There are a lot of great museums in Prague. My favorite was the National Gallery. I saw some old and famous European paintings there. I took a tour by boat on the Vltava River. And I walked in the city every day. That’s usually the best way to see things. I also visited the Prague Castle.\n\nMost of the time, I ate at a restaurant across from my hotel. The food wasn't great, but it was cheap. It was a lot cheaper than food in my town. I took buses, and I took the subway, too. They were good. The bus drivers were friendly. The subway stations were clean. They were cleaner than our subway stations at home.\n\nMy hotel was awful. The bed was older than my grandmother, and there weren't any chairs. But I met an interesting person there. He's a doctor from Brazil. He speaks Portuguese, English, and some Czech. We are still friends. Next spring, I'm going to go to Vienna with him and his wife.",
      "prompt": "According to the text, what didn't Charlie like in Prague?",
      "options": [
        "the museums",
        "the subway",
        "the hotel"
      ],
      "correctIndex": 2,
      "explanation": "Son paragraf 'My hotel was awful.' (Otelim berbattı) diyerek başlar; müzeler ve metro için ise 'great' ve 'good/clean' demiştir.",
      "distractors": {
        "0": "Müzeler için 'There are a lot of great museums' (harika müzeler var) diyerek beğendiğini belirtiyor.",
        "1": "Metro ve otobüsler için 'They were good' ve istasyonlar için 'clean' diyor."
      },
      "rule": "Okuma parçasında 'awful' (berbat) kelimesi olumsuz değerlendirmeyi gösterir."
    },
    {
      "id": "sc-17",
      "unit": "reading",
      "difficulty": "Orta",
      "context": "My Vacation in Prague — by Charlie Andover\n\nI went to Prague ten years ago. It wasn't the best vacation, but it was interesting. There are a lot of great museums in Prague. My favorite was the National Gallery. I saw some old and famous European paintings there. I took a tour by boat on the Vltava River. And I walked in the city every day. That’s usually the best way to see things. I also visited the Prague Castle.\n\nMost of the time, I ate at a restaurant across from my hotel. The food wasn't great, but it was cheap. It was a lot cheaper than food in my town. I took buses, and I took the subway, too. They were good. The bus drivers were friendly. The subway stations were clean. They were cleaner than our subway stations at home.\n\nMy hotel was awful. The bed was older than my grandmother, and there weren't any chairs. But I met an interesting person there. He's a doctor from Brazil. He speaks Portuguese, English, and some Czech. We are still friends. Next spring, I'm going to go to Vienna with him and his wife.",
      "prompt": "How did Charlie go around Prague?",
      "options": [
        "by boat, by taxi, by bus, and by train",
        "by bus, by subway, by taxi, and on foot",
        "on foot, by boat, by bus, and by subway"
      ],
      "correctIndex": 2,
      "explanation": "Metinde geçen 4 ulaşım şekli şunlardır: 'took a tour by boat', 'walked in the city (= on foot)', 'took buses (= by bus)' ve 'took the subway (= by subway)'. Taksi veya tren hiç geçmiyor.",
      "distractors": {
        "0": "Metinde 'taxi' ve 'train' kelimeleri hiç geçmemektedir.",
        "1": "Metinde 'taxi' geçmemekte, bunun yerine 'by boat' (tekne) geçmektedir."
      },
      "rule": "'walked in the city' ifadesi şıklarda genellikle eşanlamlısı olan 'on foot' (yürüyerek) ile verilir."
    },
    {
      "id": "sc-18",
      "unit": "reading",
      "difficulty": "Temel",
      "context": "My Vacation in Prague — by Charlie Andover\n\nI went to Prague ten years ago. It wasn't the best vacation, but it was interesting. There are a lot of great museums in Prague. My favorite was the National Gallery. I saw some old and famous European paintings there. I took a tour by boat on the Vltava River. And I walked in the city every day. That’s usually the best way to see things. I also visited the Prague Castle.\n\nMost of the time, I ate at a restaurant across from my hotel. The food wasn't great, but it was cheap. It was a lot cheaper than food in my town. I took buses, and I took the subway, too. They were good. The bus drivers were friendly. The subway stations were clean. They were cleaner than our subway stations at home.\n\nMy hotel was awful. The bed was older than my grandmother, and there weren't any chairs. But I met an interesting person there. He's a doctor from Brazil. He speaks Portuguese, English, and some Czech. We are still friends. Next spring, I'm going to go to Vienna with him and his wife.",
      "prompt": "Where was the hotel?",
      "options": [
        "next to a restaurant",
        "across from a restaurant",
        "around the corner from a restaurant"
      ],
      "correctIndex": 1,
      "explanation": "İkinci paragrafta 'Most of the time, I ate at a restaurant across from my hotel.' yazıyor; yani otel bir restoranın tam karşısındaydı ('across from').",
      "distractors": {
        "0": "'next to' bitişiğinde demektir; metinde 'across from' (karşısında) geçiyor.",
        "2": "'around the corner' köşeyi dönünce demektir; metinde geçmiyor."
      },
      "rule": "Yer edatları: 'across from' = karşısında, 'next to' = bitişiğinde, 'around the corner' = köşede."
    },
    {
      "id": "sc-19",
      "unit": "reading",
      "difficulty": "Temel",
      "context": "My Vacation in Prague — by Charlie Andover\n\nI went to Prague ten years ago. It wasn't the best vacation, but it was interesting. There are a lot of great museums in Prague. My favorite was the National Gallery. I saw some old and famous European paintings there. I took a tour by boat on the Vltava River. And I walked in the city every day. That’s usually the best way to see things. I also visited the Prague Castle.\n\nMost of the time, I ate at a restaurant across from my hotel. The food wasn't great, but it was cheap. It was a lot cheaper than food in my town. I took buses, and I took the subway, too. They were good. The bus drivers were friendly. The subway stations were clean. They were cleaner than our subway stations at home.\n\nMy hotel was awful. The bed was older than my grandmother, and there weren't any chairs. But I met an interesting person there. He's a doctor from Brazil. He speaks Portuguese, English, and some Czech. We are still friends. Next spring, I'm going to go to Vienna with him and his wife.",
      "prompt": "What problems did he have at the hotel?",
      "options": [
        "the chairs were old and there was no lamp",
        "the bed was old and there were no chairs",
        "the chairs were broken and the bed was small"
      ],
      "correctIndex": 1,
      "explanation": "Son paragrafta aynen 'The bed was older than my grandmother, and there weren't any chairs.' (Yatak eskiydi ve hiç sandalye yoktu) yazmaktadır.",
      "distractors": {
        "0": "Eski olan sandalye değil yataktı ve lamba hakkında bilgi yok.",
        "2": "Sandalyeler kırık değil hiç yoktu ('weren't any chairs') ve yatak küçük değil eskiydi."
      },
      "rule": "Okumada 'weren't any chairs' (hiç sandalye yoktu) ile 'no chairs' birebir eşanlamlıdır."
    },
    {
      "id": "sc-20",
      "unit": "reading",
      "difficulty": "Temel",
      "context": "My Vacation in Prague — by Charlie Andover\n\nI went to Prague ten years ago. It wasn't the best vacation, but it was interesting. There are a lot of great museums in Prague. My favorite was the National Gallery. I saw some old and famous European paintings there. I took a tour by boat on the Vltava River. And I walked in the city every day. That’s usually the best way to see things. I also visited the Prague Castle.\n\nMost of the time, I ate at a restaurant across from my hotel. The food wasn't great, but it was cheap. It was a lot cheaper than food in my town. I took buses, and I took the subway, too. They were good. The bus drivers were friendly. The subway stations were clean. They were cleaner than our subway stations at home.\n\nMy hotel was awful. The bed was older than my grandmother, and there weren't any chairs. But I met an interesting person there. He's a doctor from Brazil. He speaks Portuguese, English, and some Czech. We are still friends. Next spring, I'm going to go to Vienna with him and his wife.",
      "prompt": "Where is Charlie going to go next spring?",
      "options": [
        "to Prague",
        "to Brazil",
        "to Vienna"
      ],
      "correctIndex": 2,
      "explanation": "Son cümlede 'Next spring, I'm going to go to Vienna with him and his wife.' yazıyor; önümüzdeki bahar Viyana'ya gidecek.",
      "distractors": {
        "0": "Prag 10 yıl önce gittiği yerdi, gelecek planı değil.",
        "1": "Brezilya tanıştığı doktor arkadaşının memleketi, gelecek planı olarak Viyana'ya gidecek."
      },
      "rule": "Metnin son cümlesindeki 'Next spring + going to' gelecek planı sorusunun yanıtını verir."
    },
    {
      "id": "sl-01",
      "unit": "comparatives",
      "difficulty": "Orta",
      "context": null,
      "prompt": "My bag is ______ than your bag.",
      "options": [
        "more heavy",
        "heavier",
        "heavyer",
        "as heavy"
      ],
      "correctIndex": 1,
      "explanation": "Ünite 7 slayt kuralı: Sonu sessiz harf + '-y' ile biten kısa sıfatlarda ('heavy', 'happy', 'easy') 'y' harfi düşer ve '-ier' gelir: 'heavier'.",
      "distractors": {
        "0": "İki heceli olup '-y' ile biten sıfatlarda 'more heavy' değil '-ier' kullanılır.",
        "2": "Yazım kuralı hatası: '-y' düşmeden '-er' eklenmez.",
        "3": "'than' ile 'as heavy' kullanılamaz."
      },
      "rule": "Ünsüz + y ile biten sıfatlar comparative olurken '-y' düşer, '-ier' eklenir (heavy → heavier, easy → easier)."
    },
    {
      "id": "sl-02",
      "unit": "comparatives",
      "difficulty": "Orta",
      "context": null,
      "prompt": "The food today is ______ than the food yesterday.",
      "options": [
        "badder",
        "more bad",
        "worse",
        "worst"
      ],
      "correctIndex": 2,
      "explanation": "Ünite 7 slayt ve çalışma kağıdından: 'bad' düzensiz sıfattır; iki günü kıyaslayan comparative hali 'worse' olur ('bad → worse').",
      "distractors": {
        "0": "'bad' düzenli değildir, 'badder' yazılmaz.",
        "1": "'bad' başına 'more' almaz.",
        "3": "'worst' superlative (en kötü) biçimidir; iki şeyi karşılaştıran 'than' ile 'worse' kullanılır."
      },
      "rule": "'bad' karşılaştırması daima düzensiz 'worse than' biçimindedir (badder / more bad olmaz)."
    },
    {
      "id": "sl-03",
      "unit": "describe",
      "difficulty": "Orta",
      "context": null,
      "prompt": "A: What does your cousin ______ like?\nB: She has dark hair and brown eyes.",
      "options": [
        "is",
        "be",
        "look",
        "looks"
      ],
      "correctIndex": 2,
      "explanation": "Ünite 8 slayt alıştırması: Soruda başta 'does' yardımcı fiili zaten kullanıldığı için ardından fiil yalın (V1) olarak 'look' gelmelidir: 'What does your cousin look like?'",
      "distractors": {
        "0": "'does' ve 'is' yardımcı fiilleri aynı soruda yan yana gelemez.",
        "1": "Fiziksel görünüş ('dark hair, brown eyes') için 'be' değil 'look' kullanılır.",
        "3": "Soruda 'does' olduğu için ana fiile '-s' takısı eklenmez."
      },
      "rule": "'What is X like?' içinde 'look' yok; 'What does X look like?' içinde 'is' yok ve 'look' yalındır."
    },
    {
      "id": "sl-04",
      "unit": "describe",
      "difficulty": "Zor",
      "context": null,
      "prompt": "A: What does Ayşe like?\nB: ______",
      "options": [
        "She is very generous and polite.",
        "She likes playing tennis and drinking tea.",
        "She looks like her grandmother.",
        "She is tall with glasses."
      ],
      "correctIndex": 1,
      "explanation": "Ünite 8 slayt uyarısı ('Watch out!'): 'What is Ayşe like?' kişilik sorarken, 'What does Ayşe like?' (be olmadan, look olmadan!) onun NELERİ SEVDİĞİNİ / hobilerini sorar!",
      "distractors": {
        "0": "Kişilik cevabıdır ('What is Ayşe like?' sorusuna verilir).",
        "2": "Benzerlik cevabıdır ('Who does Ayşe look like?').",
        "3": "Fiziksel görünüş cevabıdır ('What does Ayşe look like?')."
      },
      "rule": "Dikkat tuzağı: 'What does X like?' (be ve look yok) = Neleri sever / hobileri nelerdir?"
    },
    {
      "id": "sl-05",
      "unit": "can-places",
      "difficulty": "Temel",
      "context": null,
      "prompt": "Ünite 9 slayt kuralına göre aşağıdaki cümlelerden hangisi dilbilgisi açısından DOĞRUDUR?",
      "options": [
        "She cans swim very fast.",
        "I can to go to the museum.",
        "Can you to take a photo here?",
        "She can swim very well."
      ],
      "correctIndex": 3,
      "explanation": "'can' tüm öznelerde (-s almadan) aynı kalır ve arkasından 'to' olmadan doğrudan yalın fiil (V1) gelir: 'She can swim very well.'",
      "distractors": {
        "0": "'he/she/it' öznesinde bile 'can' kelimesine '-s' eklenmez ('cans' yanlıştır).",
        "1": "'can' sonrası araya 'to' gelmez.",
        "2": "Soru halinde de 'can' ile ana fiil arasına 'to' girmez."
      },
      "rule": "'can' sonrası asla 'to' veya '-s / -ing' gelmez (<s>cans</s>, <s>can to go</s>)."
    },
    {
      "id": "sl-06",
      "unit": "can-places",
      "difficulty": "Orta",
      "context": null,
      "prompt": "There ______ any tickets for the concert tonight.",
      "options": [
        "is",
        "isn't",
        "aren't",
        "are"
      ],
      "correctIndex": 2,
      "explanation": "Ünite 10 slayt alıştırması: 'tickets' çoğul olduğu ve cümlede olumsuz/soru belirteci olan 'any' bulunduğu için olumsuz çoğul 'aren't' seçilir.",
      "distractors": {
        "0": "'tickets' çoğul olduğu için 'is' gelmez.",
        "1": "'tickets' çoğul olduğu için 'isn't' gelmez.",
        "3": "Olumlu çoğul cümlede 'any' değil 'some' kullanılır."
      },
      "rule": "'any + çoğul isim' olumsuz cümlede mutlaka 'aren't' (veya 'weren't') ister."
    },
    {
      "id": "sl-07",
      "unit": "past",
      "difficulty": "Temel",
      "context": null,
      "prompt": "Did your sister ______ her aunt last Sunday?",
      "options": [
        "visited",
        "visits",
        "visit",
        "visiting"
      ],
      "correctIndex": 2,
      "explanation": "Ünite 11 slayt kuralı: Soruda veya olumsuz cümlede 'did / didn't' kullanıldığında fiil ikinci halini kaybeder ve yalın haline (V1) döner: 'visit'.",
      "distractors": {
        "0": "'Did' zaten geçmişi gösterdiği için fiile tekrar '-ed' ('visited') eklenmez.",
        "1": "'-s' takısı yalnız geniş zamanda (Simple Present olumlu) olur.",
        "3": "'Did' yardımcı fiiliyle '-ing' kullanılmaz."
      },
      "rule": "Altın kural: Cümlede 'did' veya 'didn't' varsa ana fiil her zaman V1'e döner ('didn't lose', 'Did you visit?')."
    },
    {
      "id": "sl-08",
      "unit": "past",
      "difficulty": "Orta",
      "context": null,
      "prompt": "A: Where ______ you two days ago?\nB: I ______ at my grandmother's house.",
      "options": [
        "did / didn't",
        "were / was",
        "was / were",
        "are / am"
      ],
      "correctIndex": 1,
      "explanation": "12. Hafta boşluk doldurma alıştırmasından: Cümlede eylem fiili yok, yer soruluyor ('two days ago' — iki gün önce). 'you' öznesiyle 'were', cevapta 'I' öznesiyle 'was' kullanılır.",
      "distractors": {
        "0": "Eylem fiili ('go/stay') olmayan cümlede 'did' kullanılamaz.",
        "2": "'you' ile 'was', 'I' ile 'were' ters yazılmıştır.",
        "3": "'two days ago' geçmiş zaman zarfıdır, 'are/am' kullanılmaz."
      },
      "rule": "Geçmişte eylem fiili yoksa 'did' değil: 'I/he/she/it → was', 'you/we/they → were'."
    },
    {
      "id": "sl-09",
      "unit": "future-grammar",
      "difficulty": "Orta",
      "context": null,
      "prompt": "Hangi cümle 'be going to' soru yapısına göre DOĞRU kurulmuştur?",
      "options": [
        "Are they going to watch TV?",
        "Do they going to watch TV?",
        "Are they going watch TV?",
        "Is they going to watch TV?"
      ],
      "correctIndex": 0,
      "explanation": "Ünite 12 slayt Ex. 2: 'going to' sorularında 'am / is / are' cümle başına gelir ('Are they going to watch TV?').",
      "distractors": {
        "1": "'going to' cümleleri 'Do' ile değil 'Am/Is/Are' ile sorulur.",
        "2": "'going' ile fiil arasında 'to' unutulmuş.",
        "3": "'they' çoğul öznesiyle 'Is' değil 'Are' kullanılır."
      },
      "rule": "'be going to' sorusunda kelime sırası: 'Am/Is/Are + özne + going to + V1?'"
    },
    {
      "id": "sl-10",
      "unit": "future-grammar",
      "difficulty": "Temel",
      "context": null,
      "prompt": "A: How long are you going to stay in Antalya?\nB: ______",
      "options": [
        "By train.",
        "At the library.",
        "For one week.",
        "Tomorrow morning."
      ],
      "correctIndex": 2,
      "explanation": "Ünite 12 slayt Ex. 3: 'How long...?' (Ne kadar süre?) sorusuna süre bildiren 'For one week.' (Bir hafta boyunca) cevabı verilir.",
      "distractors": {
        "0": "'How are you going to travel?' (Nasıl seyahat edeceksin?) sorusunun cevabıdır.",
        "1": "'Where...?' (Nerede?) sorusunun cevabıdır.",
        "3": "'When...?' (Ne zaman?) sorusunun cevabıdır."
      },
      "rule": "'How long' = Ne kadar süre? (For a week / Two days); 'When' = Ne zaman?; 'How' = Nasıl/Hangi araçla?"
    }
  ]
};

  root.INGStudioData = data;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = data;
  }
})(typeof window !== "undefined" ? window : globalThis);
