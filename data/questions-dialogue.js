(function (root) {
  "use strict";
  root.EngliStudyPacks = root.EngliStudyPacks || {};
  root.EngliStudyPacks.dialogue = {
    units: [
      {
        id: "everyday-dialogue",
        label: "Günlük Diyalog & İş İngilizcesi",
        short: "Diyalog & İş",
        icon: "user",
        description: "A2–B2 · Seyahat, kafe/sosyal sohbet, yazılım ekibi toplantıları, kibar istekler ve günlük kalıplar."
      },
      {
        id: "reading-b1b2",
        label: "B1–B2 Okuma Parçaları",
        short: "Okuma B1–B2",
        icon: "book",
        description: "B1–B2 · 4 özgün makale üzerinden ana fikir, çıkarım, detay ve bağlamda kelime soruları."
      }
    ],
    questions: [
      {
        id: "dlg-01",
        unit: "everyday-dialogue",
        level: "A2",
        difficulty: "Temel",
        context: null,
        prompt: "Barista: Good morning! What can I get for you today?\nCustomer: ______",
        options: [
          "Give me one oat milk latte right now.",
          "Could I have an oat milk latte, please?",
          "I am taking an oat milk latte yesterday.",
          "Do you like an oat milk latte with me?"
        ],
        correctIndex: 1,
        explanation: "Kafede veya restoranda kibar bir şekilde sipariş vermek için \"Could I have ..., please?\" kalıbı kullanılır.",
        distractors: {
          "0": "Emir kipi (\"Give me...\") ve \"right now\" ifadesi kaba ve buyurgan bir ton oluşturur.",
          "2": "\"am taking\" ve geçmiş zaman zarfı \"yesterday\" zaman bakımından uyumsuzdur; sipariş vermek için kullanılmaz.",
          "3": "Anlamca bozuk bir ifadedir; sipariş değil garip bir soru bildirir."
        },
        rule: "Kibar siparişlerde \"Could I have ... / Can I get ..., please?\" kalıplarını tercih edin."
      },
      {
        id: "dlg-02",
        unit: "everyday-dialogue",
        level: "A2",
        difficulty: "Temel",
        context: null,
        prompt: "Check-in Agent: Good afternoon. May I see your passport, please?\nTraveller: Here you go. ______",
        options: [
          "Where can I buy a window for this plane?",
          "Is the seat sitting next to the pilot?",
          "Do you have a window seat available?",
          "Can I drive near the window today?"
        ],
        correctIndex: 2,
        explanation: "Uçuş check-in sırasında pencere kenarı koltuk boş olup olmadığını sormak için \"Do you have a window seat available?\" kullanılır.",
        distractors: {
          "0": "Uçak penceresi satın almak anlamına gelir; koltuk tercihi sormaz.",
          "1": "\"seat sitting\" anlamsızdır ve pilotun yanı ifadesi gerçekçi bir check-in talebi değildir.",
          "3": "\"drive\" araba sürmek anlamına gelir; uçak koltuğu için kullanılmaz."
        },
        rule: "Ulaşım rezervasyonlarında uygunluk sormak için \"Do you have ... available?\" kalıbı standarttır."
      },
      {
        id: "dlg-03",
        unit: "everyday-dialogue",
        level: "A2",
        difficulty: "Temel",
        context: null,
        prompt: "Tourist: Excuse me, how do I get to the central library?\nLocal: ______ It's right next to the post office.",
        options: [
          "Go straight ahead and take the second left.",
          "Look straight ahead and buy the second left.",
          "Turn straight back and stay at the second left.",
          "Walk straight under and pass the post office."
        ],
        correctIndex: 0,
        explanation: "Yol tarifinde \"dümdüz git\" için \"go straight ahead\", \"ikinci soldan dön\" için \"take the second left\" kullanılır.",
        distractors: {
          "1": "\"buy the second left\" (ikinci solu satın al) anlamca yanlıştır.",
          "2": "\"Turn straight back\" çelişkilidir; yön tarifinde \"take the second left\" kullanılır.",
          "3": "\"Walk straight under\" ifadesi bir nesnenin altından geçmek anlamı verir; bu bağlamda uygun değildir."
        },
        rule: "Yol tarifi kalıpları: \"go straight ahead\" (dümdüz git), \"take the first/second left\" (ilk/ikinci soldan dön)."
      },
      {
        id: "dlg-04",
        unit: "everyday-dialogue",
        level: "A2",
        difficulty: "Temel",
        context: null,
        prompt: "Receptionist: Welcome to the Harbor Hotel. How can I help you?\nGuest: ______ We booked a double room for two nights.",
        options: [
          "I stay a reservation of the name Deniz Kaya.",
          "I made a room under calling Deniz Kaya.",
          "I keep the booking below name Deniz Kaya.",
          "I have a reservation under the name Deniz Kaya."
        ],
        correctIndex: 3,
        explanation: "Bir isim adına rezervasyon olduğunu belirtmek için \"I have a reservation under the name ...\" doğru ve doğal kalıptır.",
        distractors: {
          "0": "\"stay a reservation\" ve \"of the name\" dilbilgisi ve eşdizimlilik (collocation) açısından yanlıştır.",
          "1": "\"under calling\" ve \"made a room\" doğal olmayan, hatalı ifadelerdir.",
          "2": "\"below name\" yerine mutlaka \"under the name\" edat kalıbı kullanılır."
        },
        rule: "Rezervasyonlarda isim belirtirken \"under the name ...\" edat kalıbı kullanılır."
      },
      {
        id: "dlg-05",
        unit: "everyday-dialogue",
        level: "A2",
        difficulty: "Temel",
        context: null,
        prompt: "Waiter: Would you like any dessert or coffee?\nDiner: No, thank you. Everything was delicious. ______",
        options: [
          "Please pay our food quickly.",
          "Could we get the bill when you have a moment?",
          "Should you make the money for us?",
          "Can we sell the receipt now?"
        ],
        correctIndex: 1,
        explanation: "Restoranda hesabı nazikçe istemek için \"Could we get the bill when you have a moment?\" (veya Amerikan İngilizcesinde \"the check\") kullanılır.",
        distractors: {
          "0": "\"pay our food\" yerine \"pay for our food\" gerekir; ayrıca \"quickly\" kaba kaçar ve hesabı isteyen garson değil müşteridir.",
          "2": "\"make the money\" para kazanmak anlamına gelir; hesap istemez.",
          "3": "\"sell the receipt\" (fişi satmak) bağlama tamamen aykırıdır."
        },
        rule: "Hesap isterken \"Could we get the bill/check, please?\" veya \"when you have a moment\" yumuşatıcısı kullanılır."
      },
      {
        id: "dlg-06",
        unit: "everyday-dialogue",
        level: "A2",
        difficulty: "Temel",
        context: null,
        prompt: "Customer: This jacket fits a little tightly around the shoulders. ______\nShop Assistant: Let me check the stockroom for you.",
        options: [
          "Could you wash this jacket in medium?",
          "Do you know this jacket is a medium?",
          "Do you happen to have this jacket in medium?",
          "Are you wearing this jacket on medium?"
        ],
        correctIndex: 2,
        explanation: "Bir ürünün başka bedeninin bulunup bulunmadığını nazikçe sormak için \"Do you happen to have ... in [size]?\" kullanılır.",
        distractors: {
          "0": "\"wash\" (yıkamak) mağazada beden sormakla ilgisizdir.",
          "1": "\"is a medium\" zaten elindeki ceketin bedeniyle ilgili garip bir soru olur; stok sormaz.",
          "3": "Beden belirtirken \"on\" değil \"in\" kullanılır ve satış görevlisinin onu giyip giymediğini sormak mantıksızdır."
        },
        rule: "Kıyafet bedeni ve rengi belirtirken \"in\" edatı kullanılır: \"in medium\", \"in blue\"."
      },
      {
        id: "dlg-07",
        unit: "everyday-dialogue",
        level: "A2",
        difficulty: "Temel",
        context: null,
        prompt: "Coworker A: I moved to Bristol a few years ago before joining this team.\nCoworker B: ______ Do you miss it?",
        options: [
          "Really? How long have you been living there?",
          "Sure. What time do you move yesterday?",
          "Never mind. I didn't ask for your city.",
          "That's fine. Why did you buy the team?"
        ],
        correctIndex: 0,
        explanation: "Günlük sohbette karşı tarafın söylediğine ilgi göstermek için \"Really?\" gibi tepki verip devam sorusu sormak (\"How long...?\") doğaldır.",
        distractors: {
          "1": "\"do you move yesterday\" zaman bakımından yanlıştır ve soru akışa uymaz.",
          "2": "\"I didn't ask for your city\" kaba ve sohbeti kesen bir cevaptır.",
          "3": "\"buy the team\" (ekibi satın almak) anlamca mantıksızdır."
        },
        rule: "Küçük sohbette (small talk) ilgi göstermek için kısa tepki (\"Really?\", \"Oh, nice!\") + açık uçlu takip sorusu kullanın."
      },
      {
        id: "dlg-08",
        unit: "everyday-dialogue",
        level: "B1",
        difficulty: "Orta",
        context: null,
        prompt: "Friend: I just found out I got the senior developer role I interviewed for!\nYou: ______ Let's celebrate this week.",
        options: [
          "I suppose you had nothing better to do.",
          "That's a shame—better luck next time.",
          "Make sure you don't tell anyone else.",
          "That's fantastic news—you really deserve it!"
        ],
        correctIndex: 3,
        explanation: "İyi bir haberi içtenlikle kutlamak için \"That's fantastic news—you really deserve it!\" kullanılır.",
        distractors: {
          "0": "Küçümseyici ve kırıcı bir ifadedir; kutlama tonu taşımaz.",
          "1": "\"That's a shame\" kötü haberlere üzüntü bildirmek için kullanılır, iyi haberlere değil.",
          "2": "Kutlama ve destek bildirmek yerine gereksiz bir uyarı verir."
        },
        rule: "İyi haberlere tepki: \"That's fantastic/great news!\", \"I'm so pleased for you!\", \"You really deserve it!\""
      },
      {
        id: "dlg-09",
        unit: "everyday-dialogue",
        level: "B1",
        difficulty: "Orta",
        context: null,
        prompt: "Maya: ______ before I share them with the client at three?\nLiam: Not at all—drop the link in Slack and I'll review them now.",
        options: [
          "Do you hate taking a quick look at these slides",
          "Would you mind to take a quick look at these slides",
          "Would you mind taking a quick look at these slides",
          "Must you be taking a quick look at these slides"
        ],
        correctIndex: 2,
        explanation: "\"Would you mind + V-ing?\" kibar bir rica kalıbıdır. Karşıdaki \"Not at all\" (Hiç sakıncası yok) diyerek kabul etmiştir.",
        distractors: {
          "0": "\"Do you hate...\" doğal olmayan ve olumsuz anlam taşıyan bir ifadedir.",
          "1": "\"Would you mind\" yapısından sonra mastar (\"to take\") değil, -ing (\"taking\") gelir.",
          "3": "\"Must you...\" zorunluluk ve hafif şikâyet bildirir; rica değildir."
        },
        rule: "\"Would you mind + V-ing?\" yapısına olumlu (kabul) cevap verirken \"Not at all / No, of course not\" denir."
      },
      {
        id: "dlg-10",
        unit: "everyday-dialogue",
        level: "B1",
        difficulty: "Orta",
        context: null,
        prompt: "Hannah: Hi Ken, my previous call is running slightly over. ______\nKen: Sure, 11:30 works fine for me.",
        options: [
          "Could we push the call back by half an hour?",
          "Could we cancel the call forever in half an hour?",
          "Could you leave the meeting half an hour ago?",
          "Could we turn down the call by half an hour?"
        ],
        correctIndex: 0,
        explanation: "Bir toplantıyı daha ileri bir saate ertelemek için \"push back by [duration]\" phrasal verb'ü kullanılır. Ken de 11:30'un uygun olduğunu söyler.",
        distractors: {
          "1": "\"cancel forever\" kalıcı iptal anlamı verir; 11:30 cevabıyla çelişir.",
          "2": "\"half an hour ago\" geçmiş zaman bildirir; erteleme isteği olamaz.",
          "3": "\"turn down\" sesi kısmak veya reddetmek anlamına gelir; saat ertelemek için kullanılmaz."
        },
        rule: "Toplantıyı ileri almak: \"push back\" / \"move back\"; öne çekmek: \"bring forward\" / \"move up\"."
      },
      {
        id: "dlg-11",
        unit: "everyday-dialogue",
        level: "B1",
        difficulty: "Orta",
        context: null,
        prompt: "Scrum Master: Any updates or blockers on your ticket today, Tomas?\nTomas: ______ DevOps said they'd send them over before lunch.",
        options: [
          "I fixed the bug next week, so there are no problems.",
          "I'm blocked waiting for the staging API credentials.",
          "I don't know what a team meeting means.",
          "I prefer working without any staging environment."
        ],
        correctIndex: 1,
        explanation: "Daily standup toplantısında işi durduran engeli (blocker) net belirtmek için \"I'm blocked waiting for ...\" kullanılır. İkinci cümle DevOps'tan gelecek erişim bilgilerini doğruluyor.",
        distractors: {
          "0": "\"fixed ... next week\" zaman uyumsuzluğudur ve sonraki cümledeki bekleme durumuyla çelişir.",
          "2": "Profesyonel standup bağlamıyla tamamen ilgisizdir.",
          "3": "Test ortamı olmadan çalışmayı tercih etmek sorulan \"blocker\" güncellemesine yanıt değildir."
        },
        rule: "Standup toplantılarında engelleri somut ifade edin: \"I'm blocked on/waiting for [dependency]\"."
      },
      {
        id: "dlg-12",
        unit: "everyday-dialogue",
        level: "B1",
        difficulty: "Orta",
        context: null,
        prompt: "Nora: A few of us are grabbing ramen after work. Do you want to join?\nTariq: ______ Maybe I can make it next Friday instead.",
        options: [
          "No, I never eat dinner with coworkers.",
          "I hate ramen, so don't invite me again.",
          "Yes, I can't go tonight at all.",
          "I'd love to, but I already have plans tonight."
        ],
        correctIndex: 3,
        explanation: "Bir daveti kibar bir şekilde reddedip sonraki sefere açık kapı bırakmak için \"I'd love to, but ...\" kalıbı kullanılır.",
        distractors: {
          "0": "Gereksiz yere sert ve mesafeli bir ret cümlesidir.",
          "1": "Kaba bir üsluptur; \"Maybe next Friday\" ile de anlamca çelişir.",
          "2": "\"Yes, I can't go\" kendi içinde çelişkili ve hatalı bir yanıt kalıbıdır."
        },
        rule: "Nazik ret formülü: teşekkür/ilgi (\"I'd love to, but...\") + kısa gerekçe + alternatif zaman."
      },
      {
        id: "dlg-13",
        unit: "everyday-dialogue",
        level: "B1",
        difficulty: "Orta",
        context: null,
        prompt: "Passenger: I just saw the 14:10 train to York is delayed by 25 minutes. ______\nConductor: Possibly—I'll check whether the Newcastle train is holding.",
        options: [
          "Why does this station sell coffee at night?",
          "Should I buy a plane ticket inside this train?",
          "Does this delay mean I'll miss my connection?",
          "Are we arriving twenty-five minutes earlier?"
        ],
        correctIndex: 2,
        explanation: "Gecikmenin aktarma trenini kaçırmaya yol açıp açmayacağını sormak için \"miss my connection\" kalıbı kullanılır.",
        distractors: {
          "0": "Gecikme ve aktarma bilgisiyle hiçbir ilgisi yoktur.",
          "1": "Tren içinde uçak bileti almak gerçek dışı bir sorudur.",
          "3": "25 dakikalık gecikme (delay) erken değil geç varmak anlamına gelir."
        },
        rule: "Seyahat terminolojisi: \"miss a connection\" (aktarmayı kaçırmak), \"hold a train\" (treni bekletmek)."
      },
      {
        id: "dlg-14",
        unit: "everyday-dialogue",
        level: "B1",
        difficulty: "Orta",
        context: null,
        prompt: "Colleague: Our evening flight got cancelled because of the storm, so we're stuck here.\nYou: ______",
        options: [
          "I'm so sorry to hear that—do you need a lift home?",
          "Congratulations! You must be thrilled about it.",
          "Well, that sounds like a wonderful vacation idea.",
          "Make sure you enjoy the storm while you wait."
        ],
        correctIndex: 0,
        explanation: "Olumsuz bir habere empati gösterip somut yardım teklif etmek için \"I'm so sorry to hear that—do you need a lift home?\" kullanılır.",
        distractors: {
          "1": "Uçuş iptali kötü haberdir; tebrik etmek uygunsuz olur.",
          "2": "İroni veya duyarsızlık içerir; destekleyici bir yanıt değildir.",
          "3": "Yardım ya da empati yerine alaycı bir ifade kullanır."
        },
        rule: "Kötü haberlere tepki: \"I'm sorry to hear that\" + destek teklifi (\"Let me know if I can help / Do you need a lift?\")."
      },
      {
        id: "dlg-15",
        unit: "everyday-dialogue",
        level: "B1",
        difficulty: "Orta",
        context: null,
        prompt: "Manager: So if we launch on Thursday, we'll need the banner ready by—\nDesigner: ______ My connection isn't great right now.",
        options: [
          "Please hang up the phone and stop talking forever.",
          "Sorry, you broke up for a second—could you repeat that?",
          "Excuse me, you broke down my banner yesterday.",
          "Your computer is broken so buy a new one."
        ],
        correctIndex: 1,
        explanation: "Çevrimiçi görüşmede sesin kesildiğini söylemek için \"you broke up (for a second)\" phrasal verb'ü kullanılır.",
        distractors: {
          "0": "İş görüşmesinde son derece kaba ve orantısız bir ifadedir.",
          "2": "\"break down\" bozulmak/duygusal çökmek demektir; ses kesilmesi için \"break up\" kullanılır.",
          "3": "Gereksiz yere suçlayıcıdır ve tekrar isteme işlevi görmez."
        },
        rule: "Video/telefon aramasında ses kesildiğinde: \"You're breaking up\" / \"You broke up for a second—could you repeat that?\""
      },
      {
        id: "dlg-16",
        unit: "everyday-dialogue",
        level: "B1",
        difficulty: "Orta",
        context: null,
        prompt: "Customer: Hi, I bought these wireless earbuds here three days ago and I have the receipt. ______\nClerk: Sure, let me test them and grab a replacement pair.",
        options: [
          "I want to forget them at your desk.",
          "Could you lend me some money for new shoes?",
          "I'm returning to buy another broken pair.",
          "I'd like to exchange this, please; it stopped charging."
        ],
        correctIndex: 3,
        explanation: "Bozuk bir ürünü değiştirmek için \"I'd like to exchange this\" ifadesi ve sorunun kısa özeti (\"it stopped charging\") kullanılır.",
        distractors: {
          "0": "\"forget them\" ürünü masada unutmak anlamına gelir; iade/değişim talebi değildir.",
          "1": "Ayakkabı için borç para istemek bağlamla tamamen alakasızdır.",
          "2": "Başka bir bozuk ürün satın almak anlamsızdır."
        },
        rule: "Mağaza iade/değişim: \"exchange\" (ürün değişimi), \"refund\" (para iadesi), \"receipt\" (fiş/fatura)."
      },
      {
        id: "dlg-17",
        unit: "everyday-dialogue",
        level: "B2",
        difficulty: "İleri",
        context: null,
        prompt: "Reviewer: This validation block appears in three different handlers. ______\nAuthor: Good catch—that'll make future changes much easier to test.",
        options: [
          "Would it make sense to extract this logic into a helper?",
          "Why did you write such terrible code in every handler?",
          "Delete the whole repository and rewrite it tonight.",
          "You clearly have no idea how functions work."
        ],
        correctIndex: 0,
        explanation: "Kod incelemesinde (PR review) yapıcı ve profesyonel öneri sunmak için \"Would it make sense to ...?\" yumuşak soru kalıbı idealdir.",
        distractors: {
          "1": "Kişisel ve saldırgan bir üsluptur; ekip içi güveni zedeler.",
          "2": "Abartılı ve yapıcı olmayan bir tepkidir.",
          "3": "Aşağılayıcı bir ifade olup teknik çözüm önermez."
        },
        rule: "Kod incelemesinde öneri verirken suçlayıcı dil yerine \"Would it make sense to...?\" veya \"What if we...?\" kullanın."
      },
      {
        id: "dlg-18",
        unit: "everyday-dialogue",
        level: "B2",
        difficulty: "İleri",
        context: null,
        prompt: "Lead: Shipping the new checkout flow to 100% of users on Friday would save us a follow-up step.\nEngineer: ______ Could we start with a 10% canary instead?",
        options: [
          "That's totally wrong and I refuse to discuss it.",
          "Yes, 100% sounds completely safe, so let's not ship it.",
          "I see your point, though I'm concerned about the rollout risk.",
          "Never mind the risk; nobody uses checkout on Fridays."
        ],
        correctIndex: 2,
        explanation: "Karşı tarafın gerekçesini kabul edip çekinceyi diplomatik biçimde dile getirmek için \"I see your point, though I'm concerned about ...\" kullanılır.",
        distractors: {
          "0": "İletişimi kapatan ve diplomatik olmayan bir reddetmedir.",
          "1": "Tamamen güvenli diyerek göndermemeyi önermek kendi içinde çelişkilidir.",
          "3": "Gerçekçi olmayan bir varsayımla \"canary\" önerisini boşa düşürür."
        },
        rule: "Diplomatik karşı çıkma: önce anlayış göster (\"I see your point / That's fair\"), sonra \"though / however\" ile riski belirt."
      },
      {
        id: "dlg-19",
        unit: "everyday-dialogue",
        level: "B2",
        difficulty: "İleri",
        context: null,
        prompt: "Stakeholder A: ...so once marketing finishes the video assets, we can—\nStakeholder B: ______ We still need legal sign-off before anything goes live.",
        options: [
          "Stop talking right now; nobody cares about marketing.",
          "Wait quietly until next quarter to ask me again.",
          "I'm leaving this call because you speak too slowly.",
          "Sorry to jump in, could we double-check the timeline first?"
        ],
        correctIndex: 3,
        explanation: "Yoğun bir toplantıda kritik bir ayrıntıyı eklemek için nazikçe araya girme kalıbı \"Sorry to jump in, ...\" şeklindedir.",
        distractors: {
          "0": "Kaba ve profesyonel olmayan bir kesme biçimidir.",
          "1": "Araya girip hukuk onayı eksikliğini hatırlatma amacına hizmet etmez.",
          "2": "Kişisel ve saygısız bir tepkidir."
        },
        rule: "Toplantıda nazikçe söz kesmek: \"Sorry to jump in, ...\" veya \"Can I just add one quick point here?\""
      },
      {
        id: "dlg-20",
        unit: "everyday-dialogue",
        level: "B2",
        difficulty: "İleri",
        context: null,
        prompt: "Backend Dev: Trying to migrate all ten million records in a single script keeps timing out.\nSenior Dev: ______ That way we can verify each batch and pause safely if needed.",
        options: [
          "You should definitely run the exact same script ten more times.",
          "Have you considered breaking the migration into smaller phases?",
          "Why don't you turn off the database backups to save time?",
          "Perhaps you shouldn't test it before running in production."
        ],
        correctIndex: 1,
        explanation: "Yapıcı teknik tavsiye verirken \"Have you considered + V-ing?\" kalıbı kullanılır. İkinci cümledeki \"each batch\" ipucu da işi küçük parçalara bölmeye işaret eder.",
        distractors: {
          "0": "Aynı başarısız yöntemi tekrarlamak çözüm sunmaz ve \"each batch\" ile uyuşmaz.",
          "2": "Yedekleri kapatmak tehlikelidir ve sonraki cümledeki güvenli doğrulama fikriyle çelişir.",
          "3": "Canlıda testsiz çalıştırmak profesyonel mühendislik tavsiyesi olamaz."
        },
        rule: "Tavsiye kalıbı: \"Have you considered + V-ing?\" öneriyi dayatmadan düşünmeye davet eder."
      },
      {
        id: "dlg-21",
        unit: "everyday-dialogue",
        level: "B2",
        difficulty: "İleri",
        context: null,
        prompt: "On-call A: Error rates spiked right after release v4.2, and I'm still hunting for the root cause.\nOn-call B: ______ Restoring service comes before debugging.",
        options: [
          "Let's email every customer asking them to fix their browsers.",
          "Leave it broken until Monday so we can read the docs calmly.",
          "Let's roll back the latest deploy first and investigate offline.",
          "Let's push a random change to see if the metrics turn green."
        ],
        correctIndex: 2,
        explanation: "Canlı sistem kesintilerinde (production incident) öncelik hizmeti hızla geri getirmek ve kök nedeni sakin ortamda araştırmaktır: \"roll back first and investigate offline\".",
        distractors: {
          "0": "Sorun son sürümden kaynaklanırken suçu müşteriye atmak hatalıdır.",
          "1": "Canlı kesintiyi pazartesiye bırakmak \"Restoring service comes first\" ilkesine zıttır.",
          "3": "Rastgele değişiklik göndermek riski artırır ve krizi büyütür."
        },
        rule: "Olay müdahalesinde (incident response) net eylem dili: \"Let's [action] first and [follow-up]\"."
      },
      {
        id: "dlg-22",
        unit: "everyday-dialogue",
        level: "B2",
        difficulty: "İleri",
        context: null,
        prompt: "PM: Can your team still deliver the dashboard redesign and CSV export by Friday?\nTech Lead: ______ That way the core screens launch on time without cutting corners on quality.",
        options: [
          "We can hit Friday if we defer the CSV export to next sprint.",
          "No, we prefer doing both poorly by Friday afternoon.",
          "Let's promise Friday for everything and hope it works out.",
          "We'll postpone the entire year's roadmap until Tuesday."
        ],
        correctIndex: 0,
        explanation: "Kapsam pazarlığı yaparken (scope negotiation) somut bir takas önermek için \"We can hit [deadline] if we defer [item]\" kullanılır.",
        distractors: {
          "1": "Kaliteden ödün vermemek (\"without cutting corners\") vurgusuyla doğrudan çelişir.",
          "2": "Gerçekçi olmayan söz vermek profesyonel beklenti yönetimine aykırıdır.",
          "3": "Abartılı ve gerçek dışı bir tepkidir."
        },
        rule: "Kapsam/tarih müzakeresinde şartlı formül: \"We can meet/hit [deadline] if we defer/descope [secondary item].\""
      },
      {
        id: "dlg-23",
        unit: "everyday-dialogue",
        level: "B2",
        difficulty: "İleri",
        context: null,
        prompt: "Client: Are we still on track to receive the updated mobile build tomorrow morning?\nAccount Lead: ______ We noticed an edge-case crash on older devices and want to resolve it properly.",
        options: [
          "Yes, it is definitely ready, except it crashes on phones.",
          "Sorry, you shouldn't have used older devices in the first place.",
          "Tomorrow morning is fine if you don't mind serious bugs.",
          "I'm afraid we'll need two extra days to complete thorough QA."
        ],
        correctIndex: 3,
        explanation: "Müşteriye gecikme bildirirken olumsuz haberi yumuşatan \"I'm afraid we'll need ...\" kalıbı kullanılır ve gerekçe şeffaf biçimde açıklanır.",
        distractors: {
          "0": "Uygulama çökerken \"kesinlikle hazır\" demek çelişkili ve güven sarsıcıdır.",
          "1": "Müşteriyi suçlamak son derece profesyonellik dışıdır.",
          "2": "Ciddi hatalarla teslimat teklif etmek kalite standardına uymaz."
        },
        rule: "Kötü/gecikme haberini kurumsal dille yumuşatmak için \"I'm afraid ...\" veya \"Unfortunately, we'll need ...\" kullanılır."
      },
      {
        id: "dlg-24",
        unit: "everyday-dialogue",
        level: "B2",
        difficulty: "İleri",
        context: null,
        prompt: "Designer: What do you think of the revised onboarding screen?\nProduct Lead: ______ Making the primary button stand out more should help first-time users.",
        options: [
          "Honestly, it looks terrible and I wouldn't show anyone.",
          "The layout feels cleaner now, though the contrast could be stronger.",
          "There is nothing wrong with the contrast, so please lower it further.",
          "I didn't open the file, yet I am sure it works perfectly."
        ],
        correctIndex: 1,
        explanation: "Yapıcı tasarım eleştirisi önce olumlu gelişmeyi vurgular, ardından \"though ... could be ...\" yumuşak kipiyle iyileştirme alanı önerir.",
        distractors: {
          "0": "Aşırı olumsuz ve eyleme geçirilebilir öneriden yoksun bir eleştiridir.",
          "2": "Butonu daha belirgin yapmak amacıyla çelişir.",
          "3": "Dosyayı incelemeden kesin hüküm vermek güvenilir değildir."
        },
        rule: "Yapıcı geri bildirim: olumlu gözlem + \"though [item] could be [improvement]\"."
      },
      {
        id: "rdg-01",
        unit: "reading-b1b2",
        level: "B2",
        difficulty: "İleri",
        context: "AI & Modern Engineering Teams\n\nOver the past two years, AI coding assistants have moved from curious side experiments to everyday tools inside software teams. Developers who once spent hours writing repetitive boilerplate, scaffolding tests, or drafting regular expressions now generate first versions in seconds. Yet many engineering leads report a surprising side effect: teams are not simply finishing the same work faster; the nature of engineering effort itself is shifting.\n\nWhen code becomes inexpensive to produce, clarity of thought becomes the real bottleneck. Engineers spend less time typing syntax and more time defining requirements, spotting subtle edge cases, and evaluating whether a proposed change fits the broader architecture. Code review, in particular, has grown more demanding. An assistant can produce plausible-looking functions that compile cleanly while quietly introducing security flaws or subtle performance regressions.\n\nJunior developers face a distinct challenge in this environment. Historically, writing simple tasks by hand helped newcomers build intuition about how systems behave. If beginners accept generated solutions without questioning them, they risk advancing in title without strengthening their debugging instincts. For that reason, stronger teams now treat AI output like a draft from a fast but overconfident intern: helpful for momentum, never trusted blindly.\n\nUltimately, AI tools amplify existing engineering habits. Teams with clear specifications, reliable automated tests, and honest review cultures gain substantial leverage. Teams without those foundations merely produce technical debt at higher speed.",
        prompt: "What is the main idea of the passage?",
        options: [
          "AI assistants have eliminated the need for automated testing in software projects.",
          "Junior developers should be banned from using AI coding tools until they become seniors.",
          "AI shifts engineering focus toward judgment, review, and strong foundational habits rather than just typing speed.",
          "Software companies are returning to manual boilerplate coding because AI causes too many syntax errors."
        ],
        correctIndex: 2,
        explanation: "Parça boyunca AI araçlarının kod yazmayı ucuzlattığı, asıl darboğazın mimari yargı, gereksinim netliği ve kod inceleme (review) olduğu ve AI'ın mevcut ekip alışkanlıklarını büyüttüğü vurgulanmaktadır.",
        distractors: {
          "0": "Metin tam tersine güvenilir otomatik testlerin büyük avantaj sağladığını söylüyor.",
          "1": "Yasaklamaktan söz edilmiyor; genç geliştiricilerin çıktıları sorgulamadan kabul etme riskine dikkat çekiliyor.",
          "3": "Şirketlerin manuel boilerplate'e geri döndüğü yazmıyor; derlenen ama gizli hata taşıyan kod riskinden bahsediliyor."
        },
        rule: "Ana fikir sorularında tek bir paragraf detayını değil, giriş-gelişme-sonuç çizgisindeki ortak yargıyı seçin."
      },
      {
        id: "rdg-02",
        unit: "reading-b1b2",
        level: "B2",
        difficulty: "İleri",
        context: "AI & Modern Engineering Teams\n\nOver the past two years, AI coding assistants have moved from curious side experiments to everyday tools inside software teams. Developers who once spent hours writing repetitive boilerplate, scaffolding tests, or drafting regular expressions now generate first versions in seconds. Yet many engineering leads report a surprising side effect: teams are not simply finishing the same work faster; the nature of engineering effort itself is shifting.\n\nWhen code becomes inexpensive to produce, clarity of thought becomes the real bottleneck. Engineers spend less time typing syntax and more time defining requirements, spotting subtle edge cases, and evaluating whether a proposed change fits the broader architecture. Code review, in particular, has grown more demanding. An assistant can produce plausible-looking functions that compile cleanly while quietly introducing security flaws or subtle performance regressions.\n\nJunior developers face a distinct challenge in this environment. Historically, writing simple tasks by hand helped newcomers build intuition about how systems behave. If beginners accept generated solutions without questioning them, they risk advancing in title without strengthening their debugging instincts. For that reason, stronger teams now treat AI output like a draft from a fast but overconfident intern: helpful for momentum, never trusted blindly.\n\nUltimately, AI tools amplify existing engineering habits. Teams with clear specifications, reliable automated tests, and honest review cultures gain substantial leverage. Teams without those foundations merely produce technical debt at higher speed.",
        prompt: "According to the passage, why has code review become more demanding?",
        options: [
          "AI-generated code can appear convincing and compile cleanly while hiding security or performance issues.",
          "AI assistants refuse to generate functions that follow standard syntax rules.",
          "Senior engineers are no longer allowed to write architectural specifications.",
          "Regular expressions take several days longer to draft than before."
        ],
        correctIndex: 0,
        explanation: "İkinci paragrafta asistanların temiz derlenen ve inandırıcı görünen fonksiyonlar üretebildiği, ancak sessizce güvenlik açığı veya performans düşüşü ekleyebildiği açıkça belirtiliyor.",
        distractors: {
          "1": "Metin bunun aksine fonksiyonların sorunsuz derlenebildiğini (\"compile cleanly\") söylüyor.",
          "2": "Kıdemli mühendislerin spesifikasyon yazmasının yasaklandığına dair hiçbir ifade yoktur.",
          "3": "İlk paragraf düzenli ifadelerin (regular expressions) artık saniyeler içinde üretildiğini söylüyor."
        },
        rule: "Detay sorularında metindeki anahtar kelimenin geçtiği cümleyi bulup eş anlamlı yeniden ifadeyi (paraphrase) arayın."
      },
      {
        id: "rdg-03",
        unit: "reading-b1b2",
        level: "B2",
        difficulty: "İleri",
        context: "AI & Modern Engineering Teams\n\nOver the past two years, AI coding assistants have moved from curious side experiments to everyday tools inside software teams. Developers who once spent hours writing repetitive boilerplate, scaffolding tests, or drafting regular expressions now generate first versions in seconds. Yet many engineering leads report a surprising side effect: teams are not simply finishing the same work faster; the nature of engineering effort itself is shifting.\n\nWhen code becomes inexpensive to produce, clarity of thought becomes the real bottleneck. Engineers spend less time typing syntax and more time defining requirements, spotting subtle edge cases, and evaluating whether a proposed change fits the broader architecture. Code review, in particular, has grown more demanding. An assistant can produce plausible-looking functions that compile cleanly while quietly introducing security flaws or subtle performance regressions.\n\nJunior developers face a distinct challenge in this environment. Historically, writing simple tasks by hand helped newcomers build intuition about how systems behave. If beginners accept generated solutions without questioning them, they risk advancing in title without strengthening their debugging instincts. For that reason, stronger teams now treat AI output like a draft from a fast but overconfident intern: helpful for momentum, never trusted blindly.\n\nUltimately, AI tools amplify existing engineering habits. Teams with clear specifications, reliable automated tests, and honest review cultures gain substantial leverage. Teams without those foundations merely produce technical debt at higher speed.",
        prompt: "What can be inferred from the author's comparison of AI output to \"a draft from a fast but overconfident intern\"?",
        options: [
          "AI tools should only be used once a week during team retrospectives.",
          "AI tools generate code too slowly to be helpful in modern sprints.",
          "Human engineers are expected to stop writing all documentation.",
          "AI output is useful for starting quickly, but it still requires skeptical verification by the team."
        ],
        correctIndex: 3,
        explanation: "\"helpful for momentum, never trusted blindly\" benzetmesi, AI'ın hız kazandırdığını ama aşırı özgüvenli bir stajyer taslağı gibi mutlaka dikkatle denetlenmesi gerektiğini ima eder.",
        distractors: {
          "0": "Metinde kullanım sıklığına dair \"haftada bir\" gibi bir kısıtlama yoktur.",
          "1": "\"fast\" sıfatı tam tersine hızlı üretim yaptığını vurgular.",
          "2": "Dokümantasyon yazmayı bırakma önerisi parçada hiç geçmez."
        },
        rule: "Çıkarım (inference) sorularında benzetmelerin arkasındaki pratik mesajı okuyun; aşırı iddialardan kaçının."
      },
      {
        id: "rdg-04",
        unit: "reading-b1b2",
        level: "B2",
        difficulty: "İleri",
        context: "AI & Modern Engineering Teams\n\nOver the past two years, AI coding assistants have moved from curious side experiments to everyday tools inside software teams. Developers who once spent hours writing repetitive boilerplate, scaffolding tests, or drafting regular expressions now generate first versions in seconds. Yet many engineering leads report a surprising side effect: teams are not simply finishing the same work faster; the nature of engineering effort itself is shifting.\n\nWhen code becomes inexpensive to produce, clarity of thought becomes the real bottleneck. Engineers spend less time typing syntax and more time defining requirements, spotting subtle edge cases, and evaluating whether a proposed change fits the broader architecture. Code review, in particular, has grown more demanding. An assistant can produce plausible-looking functions that compile cleanly while quietly introducing security flaws or subtle performance regressions.\n\nJunior developers face a distinct challenge in this environment. Historically, writing simple tasks by hand helped newcomers build intuition about how systems behave. If beginners accept generated solutions without questioning them, they risk advancing in title without strengthening their debugging instincts. For that reason, stronger teams now treat AI output like a draft from a fast but overconfident intern: helpful for momentum, never trusted blindly.\n\nUltimately, AI tools amplify existing engineering habits. Teams with clear specifications, reliable automated tests, and honest review cultures gain substantial leverage. Teams without those foundations merely produce technical debt at higher speed.",
        prompt: "In paragraph 2, the word \"plausible-looking\" is closest in meaning to ______.",
        options: [
          "impossible to read",
          "seemingly reasonable or believable",
          "officially approved by security teams",
          "intentionally humorous"
        ],
        correctIndex: 1,
        explanation: "\"plausible\" ilk bakışta mantıklı, makul veya inandırıcı görünen anlamına gelir. Burada kodun güvenilir gibi göründüğü ama gizli hatalar içerebileceği anlatılır.",
        distractors: {
          "0": "Okunamaz anlamına gelmez; tam tersi derlenen ve düzgün görünen kodu niteler.",
          "2": "Güvenlik onayı almış demek değildir; aksine güvenlik açığı barındırabilir.",
          "3": "Komik/mizahi anlamı bağlamla tamamen uyumsuzdur."
        },
        rule: "Bağlamda kelime anlamı için cümledeki zıtlık ipucuna (\"while quietly introducing...\") dikkat edin."
      },
      {
        id: "rdg-05",
        unit: "reading-b1b2",
        level: "B2",
        difficulty: "İleri",
        context: "AI & Modern Engineering Teams\n\nOver the past two years, AI coding assistants have moved from curious side experiments to everyday tools inside software teams. Developers who once spent hours writing repetitive boilerplate, scaffolding tests, or drafting regular expressions now generate first versions in seconds. Yet many engineering leads report a surprising side effect: teams are not simply finishing the same work faster; the nature of engineering effort itself is shifting.\n\nWhen code becomes inexpensive to produce, clarity of thought becomes the real bottleneck. Engineers spend less time typing syntax and more time defining requirements, spotting subtle edge cases, and evaluating whether a proposed change fits the broader architecture. Code review, in particular, has grown more demanding. An assistant can produce plausible-looking functions that compile cleanly while quietly introducing security flaws or subtle performance regressions.\n\nJunior developers face a distinct challenge in this environment. Historically, writing simple tasks by hand helped newcomers build intuition about how systems behave. If beginners accept generated solutions without questioning them, they risk advancing in title without strengthening their debugging instincts. For that reason, stronger teams now treat AI output like a draft from a fast but overconfident intern: helpful for momentum, never trusted blindly.\n\nUltimately, AI tools amplify existing engineering habits. Teams with clear specifications, reliable automated tests, and honest review cultures gain substantial leverage. Teams without those foundations merely produce technical debt at higher speed.",
        prompt: "Which phrase best describes the author's overall tone?",
        options: [
          "Balanced and pragmatic",
          "Panicked and strongly anti-technology",
          "Blindly enthusiastic and promotional",
          "Sarcastic and dismissive of developers"
        ],
        correctIndex: 0,
        explanation: "Yazar hem AI'ın sağladığı hız/avantajları hem de doğurduğu riskleri soğukkanlı ve dengeli bir dille değerlendiriyor (\"balanced and pragmatic\").",
        distractors: {
          "1": "Teknoloji karşıtı değildir; sağlam temelleri olan ekiplerin büyük kazanç sağladığını söyler.",
          "2": "Körü körüne övmüyor; güvenlik açıkları, teknik borç ve genç geliştiricilerin risklerini açıkça yazıyor.",
          "3": "Geliştiricilerle alay etmiyor; saygılı ve analitik bir dil kullanıyor."
        },
        rule: "Yazarın tonunu belirlerken hem olumlu hem olumsuz ifadelerin bir arada olup olmadığına bakın."
      },
      {
        id: "rdg-06",
        unit: "reading-b1b2",
        level: "B2",
        difficulty: "İleri",
        context: "AI & Modern Engineering Teams\n\nOver the past two years, AI coding assistants have moved from curious side experiments to everyday tools inside software teams. Developers who once spent hours writing repetitive boilerplate, scaffolding tests, or drafting regular expressions now generate first versions in seconds. Yet many engineering leads report a surprising side effect: teams are not simply finishing the same work faster; the nature of engineering effort itself is shifting.\n\nWhen code becomes inexpensive to produce, clarity of thought becomes the real bottleneck. Engineers spend less time typing syntax and more time defining requirements, spotting subtle edge cases, and evaluating whether a proposed change fits the broader architecture. Code review, in particular, has grown more demanding. An assistant can produce plausible-looking functions that compile cleanly while quietly introducing security flaws or subtle performance regressions.\n\nJunior developers face a distinct challenge in this environment. Historically, writing simple tasks by hand helped newcomers build intuition about how systems behave. If beginners accept generated solutions without questioning them, they risk advancing in title without strengthening their debugging instincts. For that reason, stronger teams now treat AI output like a draft from a fast but overconfident intern: helpful for momentum, never trusted blindly.\n\nUltimately, AI tools amplify existing engineering habits. Teams with clear specifications, reliable automated tests, and honest review cultures gain substantial leverage. Teams without those foundations merely produce technical debt at higher speed.",
        prompt: "Which of the following statements is TRUE according to the passage?",
        options: [
          "Teams without strong testing habits automatically eliminate technical debt by using AI.",
          "Writing simple tasks by hand has never helped junior developers learn.",
          "Teams lacking clear specifications and honest review cultures simply create technical debt faster with AI.",
          "AI assistants cannot generate initial versions of tests or boilerplate."
        ],
        correctIndex: 2,
        explanation: "Son cümle bu ifadeyi birebir doğruluyor: \"Teams without those foundations merely produce technical debt at higher speed.\"",
        distractors: {
          "0": "Bunun tam tersi doğrudur; teknik borcu yok etmek yerine daha hızlı üretirler.",
          "1": "Üçüncü paragraf basit görevleri elle yazmanın tarih boyunca sezgisel anlayışı geliştirdiğini söylüyor.",
          "3": "İlk paragraf bu görevlerin ilk sürümlerinin saniyeler içinde üretildiğini belirtiyor."
        },
        rule: "Doğru/yanlış sorularında \"never\", \"automatically\" gibi mutlak kelimeler içeren şıkları özellikle kontrol edin."
      },
      {
        id: "rdg-07",
        unit: "reading-b1b2",
        level: "B1",
        difficulty: "Orta",
        context: "A Rainy Weekend in Edinburgh\n\nWhen I booked my train to Edinburgh for an October weekend, I packed my sunglasses and imagined long walks across Arthur's Seat under clear blue skies. Instead, the moment I stepped out of Waverley Station, a sideways drizzle greeted me and refused to stop for the next forty-eight hours.\n\nAt first, I was disappointed. My neatly written itinerary listed three outdoor viewpoints and a botanical garden tour. Sitting in a small bakery on Victoria Street with a steaming cinnamon bun, I decided to tear up the plan and let the weather guide the trip. That simple decision turned out to be the best part of the weekend.\n\nWithout the pressure to rush from landmark to landmark, I wandered into independent bookshops smelling of old paper and cedarwood. In the afternoon, I spent two quiet hours inside the National Museum, watching rain streak across the glass ceiling of the Grand Gallery while school groups whispered around the exhibits. Later, at a tiny corner cafe in Stockbridge, the barista overheard my accent and recommended a live folk session down the road.\n\nBy Sunday evening, my shoes were still damp, and I had never even seen the top of Arthur's Seat. Yet as my train pulled away from the glowing stone skyline, I realized I knew Edinburgh far better than a sunny checklist would have allowed. Sometimes a ruined plan makes room for a much richer story.",
        prompt: "What is the main message of the narrator's travel story?",
        options: [
          "October is the worst month to take a train across Scotland.",
          "Letting go of a rigid plan during bad weather can lead to a more memorable experience.",
          "Edinburgh has very few indoor museums or cafes for visitors.",
          "Tourists should never visit Scotland without waterproof hiking boots."
        ],
        correctIndex: 1,
        explanation: "Anlatıcı programını yırtıp havanın yönlendirmesine izin verdiğini ve bunun güneşli bir kontrol listesinden çok daha zengin bir hafta sonu sağladığını söylüyor.",
        distractors: {
          "0": "Metin ekim ayının en kötü ay olduğunu iddia etmiyor.",
          "2": "Tam tersi, kitapçılar, Ulusal Müze ve samimi kafeler gibi bolca kapalı mekân keşfediyor.",
          "3": "Bot tavsiyesi metinde yer almıyor; ana fikir esnek olmakla ilgili."
        },
        rule: "Hikâye türü okuma parçalarında ana fikir genellikle anlatıcının son paragraftaki farkındalığında özetlenir."
      },
      {
        id: "rdg-08",
        unit: "reading-b1b2",
        level: "B1",
        difficulty: "Orta",
        context: "A Rainy Weekend in Edinburgh\n\nWhen I booked my train to Edinburgh for an October weekend, I packed my sunglasses and imagined long walks across Arthur's Seat under clear blue skies. Instead, the moment I stepped out of Waverley Station, a sideways drizzle greeted me and refused to stop for the next forty-eight hours.\n\nAt first, I was disappointed. My neatly written itinerary listed three outdoor viewpoints and a botanical garden tour. Sitting in a small bakery on Victoria Street with a steaming cinnamon bun, I decided to tear up the plan and let the weather guide the trip. That simple decision turned out to be the best part of the weekend.\n\nWithout the pressure to rush from landmark to landmark, I wandered into independent bookshops smelling of old paper and cedarwood. In the afternoon, I spent two quiet hours inside the National Museum, watching rain streak across the glass ceiling of the Grand Gallery while school groups whispered around the exhibits. Later, at a tiny corner cafe in Stockbridge, the barista overheard my accent and recommended a live folk session down the road.\n\nBy Sunday evening, my shoes were still damp, and I had never even seen the top of Arthur's Seat. Yet as my train pulled away from the glowing stone skyline, I realized I knew Edinburgh far better than a sunny checklist would have allowed. Sometimes a ruined plan makes room for a much richer story.",
        prompt: "What was originally on the narrator's itinerary?",
        options: [
          "Two days inside the National Museum and a cooking class.",
          "A boat tour around Stockbridge and shopping for sunglasses.",
          "A folk music festival at Waverley Station.",
          "Three outdoor viewpoints and a visit to a botanical garden."
        ],
        correctIndex: 3,
        explanation: "İkinci paragrafta açıkça \"three outdoor viewpoints and a botanical garden tour\" ifadesi yer alıyor.",
        distractors: {
          "0": "Ulusal Müze planın değil, sonradan doğaçlama gelişen günün parçasıdır; yemek kursu ise hiç geçmez.",
          "1": "Tekne turu veya güneş gözlüğü alışverişi metinde yer almıyor.",
          "2": "Folk müzik etkinliğini öğleden sonra bir barista önermiştir; başlangıç planında yoktur."
        },
        rule: "Başlangıç planı ile sonradan gerçekleşen olayları birbirinden ayırmak için \"originally\", \"at first\", \"later\" belirteçlerine odaklanın."
      },
      {
        id: "rdg-09",
        unit: "reading-b1b2",
        level: "B1",
        difficulty: "Orta",
        context: "A Rainy Weekend in Edinburgh\n\nWhen I booked my train to Edinburgh for an October weekend, I packed my sunglasses and imagined long walks across Arthur's Seat under clear blue skies. Instead, the moment I stepped out of Waverley Station, a sideways drizzle greeted me and refused to stop for the next forty-eight hours.\n\nAt first, I was disappointed. My neatly written itinerary listed three outdoor viewpoints and a botanical garden tour. Sitting in a small bakery on Victoria Street with a steaming cinnamon bun, I decided to tear up the plan and let the weather guide the trip. That simple decision turned out to be the best part of the weekend.\n\nWithout the pressure to rush from landmark to landmark, I wandered into independent bookshops smelling of old paper and cedarwood. In the afternoon, I spent two quiet hours inside the National Museum, watching rain streak across the glass ceiling of the Grand Gallery while school groups whispered around the exhibits. Later, at a tiny corner cafe in Stockbridge, the barista overheard my accent and recommended a live folk session down the road.\n\nBy Sunday evening, my shoes were still damp, and I had never even seen the top of Arthur's Seat. Yet as my train pulled away from the glowing stone skyline, I realized I knew Edinburgh far better than a sunny checklist would have allowed. Sometimes a ruined plan makes room for a much richer story.",
        prompt: "What can we infer about the narrator's sunglasses?",
        options: [
          "They were never really needed during the forty-eight-hour trip.",
          "They were accidentally left inside the bakery on Victoria Street.",
          "They broke while the narrator was climbing Arthur's Seat.",
          "They were given as a gift to the barista in Stockbridge."
        ],
        correctIndex: 0,
        explanation: "48 saat boyunca kesintisiz çiseleyen yağmur olduğu için güneş gözlüklerine hiç ihtiyaç duyulmadığı kolayca çıkarılabilir.",
        distractors: {
          "1": "Fırında unutulduklarına dair metinde hiçbir ipucu yoktur.",
          "2": "Anlatıcı Arthur's Seat'in tepesine hiç çıkmamıştır.",
          "3": "Baristaya hediye edildiğinden söz edilmemektedir."
        },
        rule: "Çıkarım yaparken metinde doğrudan söylenmeyen ama mantıksal olarak kesinleşen sonuca odaklanın."
      },
      {
        id: "rdg-10",
        unit: "reading-b1b2",
        level: "B1",
        difficulty: "Orta",
        context: "A Rainy Weekend in Edinburgh\n\nWhen I booked my train to Edinburgh for an October weekend, I packed my sunglasses and imagined long walks across Arthur's Seat under clear blue skies. Instead, the moment I stepped out of Waverley Station, a sideways drizzle greeted me and refused to stop for the next forty-eight hours.\n\nAt first, I was disappointed. My neatly written itinerary listed three outdoor viewpoints and a botanical garden tour. Sitting in a small bakery on Victoria Street with a steaming cinnamon bun, I decided to tear up the plan and let the weather guide the trip. That simple decision turned out to be the best part of the weekend.\n\nWithout the pressure to rush from landmark to landmark, I wandered into independent bookshops smelling of old paper and cedarwood. In the afternoon, I spent two quiet hours inside the National Museum, watching rain streak across the glass ceiling of the Grand Gallery while school groups whispered around the exhibits. Later, at a tiny corner cafe in Stockbridge, the barista overheard my accent and recommended a live folk session down the road.\n\nBy Sunday evening, my shoes were still damp, and I had never even seen the top of Arthur's Seat. Yet as my train pulled away from the glowing stone skyline, I realized I knew Edinburgh far better than a sunny checklist would have allowed. Sometimes a ruined plan makes room for a much richer story.",
        prompt: "What does the phrase \"tear up the plan\" mean in paragraph 2?",
        options: [
          "Fold the map carefully into a jacket pocket",
          "Pay extra money for a guided tour",
          "Abandon the original schedule completely",
          "Print additional copies of the travel checklist"
        ],
        correctIndex: 2,
        explanation: "\"tear up the plan\" mecazi olarak \"planı yırtıp atmak\", yani orijinal programdan tamamen vazgeçmek anlamına gelir.",
        distractors: {
          "0": "Planı saklamayı değil, iptal etmeyi ifade eder.",
          "1": "Ücretli tur satın almakla hiçbir ilişkisi yoktur.",
          "3": "Ek kopya basmak anlamın tam tersidir."
        },
        rule: "Deyimsel ifadelerde (\"tear up\") sözlükteki fiziksel anlam yerine cümledeki mecazi işlevi arayın."
      },
      {
        id: "rdg-11",
        unit: "reading-b1b2",
        level: "B1",
        difficulty: "Orta",
        context: "A Rainy Weekend in Edinburgh\n\nWhen I booked my train to Edinburgh for an October weekend, I packed my sunglasses and imagined long walks across Arthur's Seat under clear blue skies. Instead, the moment I stepped out of Waverley Station, a sideways drizzle greeted me and refused to stop for the next forty-eight hours.\n\nAt first, I was disappointed. My neatly written itinerary listed three outdoor viewpoints and a botanical garden tour. Sitting in a small bakery on Victoria Street with a steaming cinnamon bun, I decided to tear up the plan and let the weather guide the trip. That simple decision turned out to be the best part of the weekend.\n\nWithout the pressure to rush from landmark to landmark, I wandered into independent bookshops smelling of old paper and cedarwood. In the afternoon, I spent two quiet hours inside the National Museum, watching rain streak across the glass ceiling of the Grand Gallery while school groups whispered around the exhibits. Later, at a tiny corner cafe in Stockbridge, the barista overheard my accent and recommended a live folk session down the road.\n\nBy Sunday evening, my shoes were still damp, and I had never even seen the top of Arthur's Seat. Yet as my train pulled away from the glowing stone skyline, I realized I knew Edinburgh far better than a sunny checklist would have allowed. Sometimes a ruined plan makes room for a much richer story.",
        prompt: "What is the author's tone at the end of the passage?",
        options: [
          "Frustrated and regretful",
          "Warm, reflective, and satisfied",
          "Formal and strictly factual",
          "Anxious about missing the train"
        ],
        correctIndex: 1,
        explanation: "Yazar son paragrafta \"glowing stone skyline\", \"knew Edinburgh far better\" ve \"a much richer story\" diyerek sıcak, düşünceli ve memnun bir ton kullanıyor.",
        distractors: {
          "0": "Başta hayal kırıklığı (\"disappointed\") vardı ama sonunda pişmanlık değil memnuniyet hâkimdir.",
          "2": "Anlatım resmî ve sadece olgusal değil; duyusal ve kişiseldir.",
          "3": "Treni kaçırma kaygısından hiç bahsedilmiyor."
        },
        rule: "Duygu değişimi (\"At first... Yet...\") içeren metinlerde soru özellikle \"at the end\" diyorsa son paragrafa odaklanın."
      },
      {
        id: "rdg-12",
        unit: "reading-b1b2",
        level: "B1",
        difficulty: "Orta",
        context: "A Rainy Weekend in Edinburgh\n\nWhen I booked my train to Edinburgh for an October weekend, I packed my sunglasses and imagined long walks across Arthur's Seat under clear blue skies. Instead, the moment I stepped out of Waverley Station, a sideways drizzle greeted me and refused to stop for the next forty-eight hours.\n\nAt first, I was disappointed. My neatly written itinerary listed three outdoor viewpoints and a botanical garden tour. Sitting in a small bakery on Victoria Street with a steaming cinnamon bun, I decided to tear up the plan and let the weather guide the trip. That simple decision turned out to be the best part of the weekend.\n\nWithout the pressure to rush from landmark to landmark, I wandered into independent bookshops smelling of old paper and cedarwood. In the afternoon, I spent two quiet hours inside the National Museum, watching rain streak across the glass ceiling of the Grand Gallery while school groups whispered around the exhibits. Later, at a tiny corner cafe in Stockbridge, the barista overheard my accent and recommended a live folk session down the road.\n\nBy Sunday evening, my shoes were still damp, and I had never even seen the top of Arthur's Seat. Yet as my train pulled away from the glowing stone skyline, I realized I knew Edinburgh far better than a sunny checklist would have allowed. Sometimes a ruined plan makes room for a much richer story.",
        prompt: "Which statement is FALSE according to the story?",
        options: [
          "The narrator arrived in Edinburgh by train.",
          "A cafe barista suggested a live folk music session.",
          "The narrator spent two hours inside the National Museum.",
          "The narrator hiked to the top of Arthur's Seat on Sunday afternoon."
        ],
        correctIndex: 3,
        explanation: "Son paragrafta \"I had never even seen the top of Arthur's Seat\" denildiği için Pazar günü tepeye yüründüğü ifadesi YANLIŞTIR.",
        distractors: {
          "0": "Doğrudur: \"booked my train to Edinburgh\" ve \"stepped out of Waverley Station\".",
          "1": "Doğrudur: Stockbridge'deki barista canlı folk etkinliği önermiştir.",
          "2": "Doğrudur: Ulusal Müze'de iki sessiz saat geçirmiştir."
        },
        rule: "\"FALSE\" veya \"NOT TRUE\" sorularında metinle açıkça çelişen tek ifadeyi bulun."
      },
      {
        id: "rdg-13",
        unit: "reading-b1b2",
        level: "B2",
        difficulty: "İleri",
        context: "Why Deep Sleep Sharpens Memory\n\nMany students and professionals still treat sleep as a luxury they can shorten whenever a deadline approaches. Neuroscience, however, suggests that cutting sleep directly undermines the learning people are trying to protect. Memory consolidation—the process that stabilizes fragile new information into lasting knowledge—depends heavily on what happens during the deepest stages of rest.\n\nSleep unfolds in repeating cycles composed of non-REM stages and REM sleep. During slow-wave sleep, the deepest non-REM phase, the brain plays back recent neural patterns at high speed. Researchers compare this process to transferring temporary notes from a small desk—the hippocampus—into long-term filing cabinets in the neocortex. Without that nightly transfer, newly learned facts fade far more quickly.\n\nREM sleep performs a complementary role. Rather than simply locking in isolated facts, it helps weave new memories into existing knowledge networks, supporting creativity and problem-solving. This explains why people who stay awake all night cramming often struggle to apply concepts flexibly the next day, even if they recognize a few memorized terms.\n\nImportantly, sleep quality is shaped by consistency as well as duration. Sleeping five hours during the workweek and trying to \"catch up\" with ten hours on Sunday only partially offsets the deficit. A predictable bedtime, dim evening lighting, and a brief pause from late-night screens give the brain the steady rhythm it needs to turn today's effort into tomorrow's skill.",
        prompt: "What is the main purpose of this passage?",
        options: [
          "To persuade readers to replace weekday sleep with Sunday naps.",
          "To argue that caffeine is more effective than sleep for exam performance.",
          "To prove that REM sleep occurs only in university students.",
          "To explain how different sleep stages strengthen memory and why consistent sleep matters."
        ],
        correctIndex: 3,
        explanation: "Makale, yavaş dalga (derin) uyku ile REM uykusunun hafızadaki tamamlayıcı rollerini açıklıyor ve düzenli uyku saatinin önemini vurguluyor.",
        distractors: {
          "0": "Son paragraf hafta sonu telafi uykusunun açığı yalnızca kısmen kapattığını söylüyor.",
          "1": "Kafeinden metinde hiç bahsedilmiyor.",
          "2": "REM uykusunun yalnızca öğrencilere özgü olduğu iddia edilmiyor."
        },
        rule: "Bilgilendirici makalelerde yazarın amacı (\"purpose\") genellikle ana konu + açıklayıcı/ikna edici fiil kombinasyonuyla verilir."
      },
      {
        id: "rdg-14",
        unit: "reading-b1b2",
        level: "B2",
        difficulty: "İleri",
        context: "Why Deep Sleep Sharpens Memory\n\nMany students and professionals still treat sleep as a luxury they can shorten whenever a deadline approaches. Neuroscience, however, suggests that cutting sleep directly undermines the learning people are trying to protect. Memory consolidation—the process that stabilizes fragile new information into lasting knowledge—depends heavily on what happens during the deepest stages of rest.\n\nSleep unfolds in repeating cycles composed of non-REM stages and REM sleep. During slow-wave sleep, the deepest non-REM phase, the brain plays back recent neural patterns at high speed. Researchers compare this process to transferring temporary notes from a small desk—the hippocampus—into long-term filing cabinets in the neocortex. Without that nightly transfer, newly learned facts fade far more quickly.\n\nREM sleep performs a complementary role. Rather than simply locking in isolated facts, it helps weave new memories into existing knowledge networks, supporting creativity and problem-solving. This explains why people who stay awake all night cramming often struggle to apply concepts flexibly the next day, even if they recognize a few memorized terms.\n\nImportantly, sleep quality is shaped by consistency as well as duration. Sleeping five hours during the workweek and trying to \"catch up\" with ten hours on Sunday only partially offsets the deficit. A predictable bedtime, dim evening lighting, and a brief pause from late-night screens give the brain the steady rhythm it needs to turn today's effort into tomorrow's skill.",
        prompt: "What happens during slow-wave (deep non-REM) sleep according to paragraph 2?",
        options: [
          "The neocortex deletes old memories to make room for dreams.",
          "The brain rapidly replays recent neural patterns to move information into long-term storage.",
          "Memory consolidation stops completely until morning.",
          "The hippocampus permanently replaces the neocortex."
        ],
        correctIndex: 1,
        explanation: "İkinci paragrafta beynin yakın tarihli sinirsel örüntüleri yüksek hızda tekrar oynatıp hippokampustaki geçici bilgileri neokorteksteki uzun süreli depoya aktardığı anlatılıyor.",
        distractors: {
          "0": "Eski anıların silindiğine dair metinde hiçbir ifade yoktur.",
          "2": "Hafıza pekiştirmesi tam tersi bu derin uyku evrelerinde yoğun olarak gerçekleşir.",
          "3": "Hippokampus neokorteksin yerini almaz; veriyi ona aktarır."
        },
        rule: "Bilimsel metinlerde benzetme parçalarını eşleştirin: küçük masa = hippocampus, uzun süreli dosya dolabı = neocortex."
      },
      {
        id: "rdg-15",
        unit: "reading-b1b2",
        level: "B2",
        difficulty: "İleri",
        context: "Why Deep Sleep Sharpens Memory\n\nMany students and professionals still treat sleep as a luxury they can shorten whenever a deadline approaches. Neuroscience, however, suggests that cutting sleep directly undermines the learning people are trying to protect. Memory consolidation—the process that stabilizes fragile new information into lasting knowledge—depends heavily on what happens during the deepest stages of rest.\n\nSleep unfolds in repeating cycles composed of non-REM stages and REM sleep. During slow-wave sleep, the deepest non-REM phase, the brain plays back recent neural patterns at high speed. Researchers compare this process to transferring temporary notes from a small desk—the hippocampus—into long-term filing cabinets in the neocortex. Without that nightly transfer, newly learned facts fade far more quickly.\n\nREM sleep performs a complementary role. Rather than simply locking in isolated facts, it helps weave new memories into existing knowledge networks, supporting creativity and problem-solving. This explains why people who stay awake all night cramming often struggle to apply concepts flexibly the next day, even if they recognize a few memorized terms.\n\nImportantly, sleep quality is shaped by consistency as well as duration. Sleeping five hours during the workweek and trying to \"catch up\" with ten hours on Sunday only partially offsets the deficit. A predictable bedtime, dim evening lighting, and a brief pause from late-night screens give the brain the steady rhythm it needs to turn today's effort into tomorrow's skill.",
        prompt: "What can be inferred about pulling an all-nighter before an exam that tests problem-solving?",
        options: [
          "It guarantees deeper creative connections than a full night of rest.",
          "It helps students transfer all notes directly into the neocortex.",
          "A student might recognize memorized terms yet struggle to apply ideas flexibly.",
          "It works equally well as long as the student sleeps ten hours on Sunday."
        ],
        correctIndex: 2,
        explanation: "Üçüncü paragrafta sabahlamanın ertesi gün kavramları esnek şekilde uygulamayı zorlaştırdığı, öğrencinin yalnızca birkaç ezber terimi tanıyabileceği belirtiliyor.",
        distractors: {
          "0": "Yaratıcılık ve problem çözme için REM uykusu gerekir; sabahlamak bunu engeller.",
          "1": "Derin uyku olmadan bu aktarım aksar ve bilgiler daha çabuk silinir.",
          "3": "Pazar günü 10 saat uyumak açığı sadece kısmen dengeler; sınavdaki esnek uygulamayı kurtarmaz."
        },
        rule: "Neden-sonuç bağlantısı kurarken \"This explains why...\" cümleleri çıkarım soruları için doğrudan ipucudur."
      },
      {
        id: "rdg-16",
        unit: "reading-b1b2",
        level: "B2",
        difficulty: "İleri",
        context: "Why Deep Sleep Sharpens Memory\n\nMany students and professionals still treat sleep as a luxury they can shorten whenever a deadline approaches. Neuroscience, however, suggests that cutting sleep directly undermines the learning people are trying to protect. Memory consolidation—the process that stabilizes fragile new information into lasting knowledge—depends heavily on what happens during the deepest stages of rest.\n\nSleep unfolds in repeating cycles composed of non-REM stages and REM sleep. During slow-wave sleep, the deepest non-REM phase, the brain plays back recent neural patterns at high speed. Researchers compare this process to transferring temporary notes from a small desk—the hippocampus—into long-term filing cabinets in the neocortex. Without that nightly transfer, newly learned facts fade far more quickly.\n\nREM sleep performs a complementary role. Rather than simply locking in isolated facts, it helps weave new memories into existing knowledge networks, supporting creativity and problem-solving. This explains why people who stay awake all night cramming often struggle to apply concepts flexibly the next day, even if they recognize a few memorized terms.\n\nImportantly, sleep quality is shaped by consistency as well as duration. Sleeping five hours during the workweek and trying to \"catch up\" with ten hours on Sunday only partially offsets the deficit. A predictable bedtime, dim evening lighting, and a brief pause from late-night screens give the brain the steady rhythm it needs to turn today's effort into tomorrow's skill.",
        prompt: "In paragraph 4, the word \"offsets\" is closest in meaning to ______.",
        options: [
          "compensates for or balances out",
          "increases dramatically",
          "completely eliminates",
          "permanently ignores"
        ],
        correctIndex: 0,
        explanation: "\"offset a deficit\" bir açığı telafi etmek, dengelemek anlamına gelir. \"only partially offsets\" yalnızca kısmen telafi ettiğini anlatır.",
        distractors: {
          "1": "Artırmak anlamına gelmez; tersi yönde dengelemeyi ifade eder.",
          "2": "\"partially\" zarfı tamamen yok etme anlamını dışlar.",
          "3": "Görmezden gelmek (ignore) bağlamla uyuşmaz."
        },
        rule: "B2 metinlerde \"offset\" fiili sıkça \"loss, cost, deficit\" gibi isimlerle birlikte \"dengelemek / telafi etmek\" anlamında kullanılır."
      },
      {
        id: "rdg-17",
        unit: "reading-b1b2",
        level: "B2",
        difficulty: "İleri",
        context: "Why Deep Sleep Sharpens Memory\n\nMany students and professionals still treat sleep as a luxury they can shorten whenever a deadline approaches. Neuroscience, however, suggests that cutting sleep directly undermines the learning people are trying to protect. Memory consolidation—the process that stabilizes fragile new information into lasting knowledge—depends heavily on what happens during the deepest stages of rest.\n\nSleep unfolds in repeating cycles composed of non-REM stages and REM sleep. During slow-wave sleep, the deepest non-REM phase, the brain plays back recent neural patterns at high speed. Researchers compare this process to transferring temporary notes from a small desk—the hippocampus—into long-term filing cabinets in the neocortex. Without that nightly transfer, newly learned facts fade far more quickly.\n\nREM sleep performs a complementary role. Rather than simply locking in isolated facts, it helps weave new memories into existing knowledge networks, supporting creativity and problem-solving. This explains why people who stay awake all night cramming often struggle to apply concepts flexibly the next day, even if they recognize a few memorized terms.\n\nImportantly, sleep quality is shaped by consistency as well as duration. Sleeping five hours during the workweek and trying to \"catch up\" with ten hours on Sunday only partially offsets the deficit. A predictable bedtime, dim evening lighting, and a brief pause from late-night screens give the brain the steady rhythm it needs to turn today's effort into tomorrow's skill.",
        prompt: "How is the passage best described in terms of tone and style?",
        options: [
          "Dramatic and fictional",
          "Aggressive and scolding",
          "Overly technical with unexplained jargon",
          "Clear, evidence-informed, and encouraging"
        ],
        correctIndex: 3,
        explanation: "Yazar sinirbilim kavramlarını anlaşılır benzetmelerle (masa, dosya dolabı) sadeleştiriyor ve pratik uyku alışkanlıkları önererek yapıcı bir dil kullanıyor.",
        distractors: {
          "0": "Kurgu değil, popüler bilim temelli açıklayıcı bir makaledir.",
          "1": "Okuyucuyu azarlamıyor; aksine destekleyici öneriler sunuyor.",
          "2": "Teknik terimleri (consolidation, hippocampus, neocortex) doğrudan tanımlayıp benzetmeyle açıklıyor."
        },
        rule: "Popüler bilim metinlerinde yazarın benzetme kullanması tonun \"clear / accessible\" olduğunun güçlü işaretidir."
      },
      {
        id: "rdg-18",
        unit: "reading-b1b2",
        level: "B2",
        difficulty: "İleri",
        context: "Why Deep Sleep Sharpens Memory\n\nMany students and professionals still treat sleep as a luxury they can shorten whenever a deadline approaches. Neuroscience, however, suggests that cutting sleep directly undermines the learning people are trying to protect. Memory consolidation—the process that stabilizes fragile new information into lasting knowledge—depends heavily on what happens during the deepest stages of rest.\n\nSleep unfolds in repeating cycles composed of non-REM stages and REM sleep. During slow-wave sleep, the deepest non-REM phase, the brain plays back recent neural patterns at high speed. Researchers compare this process to transferring temporary notes from a small desk—the hippocampus—into long-term filing cabinets in the neocortex. Without that nightly transfer, newly learned facts fade far more quickly.\n\nREM sleep performs a complementary role. Rather than simply locking in isolated facts, it helps weave new memories into existing knowledge networks, supporting creativity and problem-solving. This explains why people who stay awake all night cramming often struggle to apply concepts flexibly the next day, even if they recognize a few memorized terms.\n\nImportantly, sleep quality is shaped by consistency as well as duration. Sleeping five hours during the workweek and trying to \"catch up\" with ten hours on Sunday only partially offsets the deficit. A predictable bedtime, dim evening lighting, and a brief pause from late-night screens give the brain the steady rhythm it needs to turn today's effort into tomorrow's skill.",
        prompt: "Which of the following is TRUE according to the passage?",
        options: [
          "Only total sleep duration matters; bedtime consistency makes no difference.",
          "Dim evening lighting and taking a break from late-night screens help support steady sleep rhythms.",
          "REM sleep prevents new memories from connecting with existing knowledge.",
          "The passage recommends shortening sleep whenever a deadline is close."
        ],
        correctIndex: 1,
        explanation: "Son cümle loş akşam ışığının ve gece geç saat ekranlarından kısa bir molanın beyne ihtiyaç duyduğu düzenli ritmi verdiğini açıkça belirtiyor.",
        distractors: {
          "0": "Metin \"consistency as well as duration\" diyerek ikisinin de önemli olduğunu söylüyor.",
          "2": "REM uykusu yeni anıları mevcut bilgi ağlarına bağlamaya yardımcı olur; bunu engellemez.",
          "3": "İlk paragraf uykuyu kısaltmanın öğrenmeyi baltaladığını (\"undermines\") söylüyor."
        },
        rule: "Paragraf sonlarındaki pratik öneri cümlelerini doğru/yanlış doğrulama sorularında dikkatle kontrol edin."
      },
      {
        id: "rdg-19",
        unit: "reading-b1b2",
        level: "B1",
        difficulty: "Orta",
        context: "Remote Work & Urban Cycling\n\nWhen hybrid work became common in many cities, transport planners expected fewer people on the roads. That happened to some extent, yet another trend surprised them: urban cycling did not just survive—it changed shape.\n\nPreviously, bike lanes were crowded almost exclusively during the 8 a.m. and 6 p.m. rush hours. Today, sensors in several European cities show a steadier stream of cyclists throughout the day. People working from home step out at midday for a quick grocery run, a dental appointment, or coffee with a neighbour across town. Because these trips are shorter and more flexible than daily commutes, many riders who used to avoid heavy traffic now feel comfortable leaving their cars parked.\n\nThis shift is reshaping street design. Paint on the edge of a fast road may satisfy confident commuters, but casual midday riders—and parents carrying children—demand physical separation from cars. Cities that replaced simple painted lines with curb-protected bike lanes saw ridership climb even further.\n\nLocal bike shops have adapted too. Instead of focusing mainly on lightweight racing bikes, mechanics now spend much of their time servicing electric cargo bikes and fixing everyday punctures within the hour. Hybrid work may have started as an office policy, yet its quietest legacy could be calmer, more bike-friendly neighbourhoods.",
        prompt: "What is the main idea of the article?",
        options: [
          "Hybrid work has changed when and why people cycle, encouraging safer streets and practical bike services.",
          "Remote work has caused most European cities to remove their bike lanes.",
          "Electric cargo bikes are banned from protected lanes in city centres.",
          "Parents no longer use bicycles for short daytime trips."
        ],
        correctIndex: 0,
        explanation: "Makale hibrit çalışmanın bisiklet kullanımını yoğun saatlerden gün içine yaydığını, fiziksel olarak korunmuş bisiklet yollarına talebi ve yerel tamirhanelerin uyumunu anlatıyor.",
        distractors: {
          "1": "Şehirler bisiklet yollarını kaldırmıyor, boyalı şeritleri korunmuş şeritlere dönüştürüyor.",
          "2": "Kargo bisikletlerinin yasaklandığına dair hiçbir bilgi yoktur.",
          "3": "Tam tersi, çocuklarını taşıyan ebeveynler korunmuş şeritler talep eden kullanıcılar arasındadır."
        },
        rule: "B1 makalelerinde ilk paragrafın son cümlesi genellikle metnin genel yönünü özetler."
      },
      {
        id: "rdg-20",
        unit: "reading-b1b2",
        level: "B1",
        difficulty: "Orta",
        context: "Remote Work & Urban Cycling\n\nWhen hybrid work became common in many cities, transport planners expected fewer people on the roads. That happened to some extent, yet another trend surprised them: urban cycling did not just survive—it changed shape.\n\nPreviously, bike lanes were crowded almost exclusively during the 8 a.m. and 6 p.m. rush hours. Today, sensors in several European cities show a steadier stream of cyclists throughout the day. People working from home step out at midday for a quick grocery run, a dental appointment, or coffee with a neighbour across town. Because these trips are shorter and more flexible than daily commutes, many riders who used to avoid heavy traffic now feel comfortable leaving their cars parked.\n\nThis shift is reshaping street design. Paint on the edge of a fast road may satisfy confident commuters, but casual midday riders—and parents carrying children—demand physical separation from cars. Cities that replaced simple painted lines with curb-protected bike lanes saw ridership climb even further.\n\nLocal bike shops have adapted too. Instead of focusing mainly on lightweight racing bikes, mechanics now spend much of their time servicing electric cargo bikes and fixing everyday punctures within the hour. Hybrid work may have started as an office policy, yet its quietest legacy could be calmer, more bike-friendly neighbourhoods.",
        prompt: "What do sensors in several European cities show today?",
        options: [
          "Almost all cyclists only ride at 6 p.m.",
          "More people cycle after midnight than during the day.",
          "Cycling is spread more evenly throughout the day rather than only at rush hour.",
          "Cars have completely disappeared from European neighbourhoods."
        ],
        correctIndex: 2,
        explanation: "İkinci paragraf sensörlerin gün boyu daha dengeli bir bisikletçi akışı (\"a steadier stream of cyclists throughout the day\") gösterdiğini belirtiyor.",
        distractors: {
          "0": "Sadece akşam 6 ve sabah 8'de yoğunluk olması eski (\"Previously\") durumdur.",
          "1": "Gece yarısından sonra bisiklet sürülmesi metinde hiç geçmez.",
          "3": "Arabaların tamamen ortadan kalktığı söylenmiyor; insanların kısa işlerde arabalarını parkta bıraktığı yazıyor."
        },
        rule: "\"Previously\" ile \"Today\" karşılaştırmalarına dikkat ederek geçmiş ve güncel verileri karıştırmayın."
      },
      {
        id: "rdg-21",
        unit: "reading-b1b2",
        level: "B1",
        difficulty: "Orta",
        context: "Remote Work & Urban Cycling\n\nWhen hybrid work became common in many cities, transport planners expected fewer people on the roads. That happened to some extent, yet another trend surprised them: urban cycling did not just survive—it changed shape.\n\nPreviously, bike lanes were crowded almost exclusively during the 8 a.m. and 6 p.m. rush hours. Today, sensors in several European cities show a steadier stream of cyclists throughout the day. People working from home step out at midday for a quick grocery run, a dental appointment, or coffee with a neighbour across town. Because these trips are shorter and more flexible than daily commutes, many riders who used to avoid heavy traffic now feel comfortable leaving their cars parked.\n\nThis shift is reshaping street design. Paint on the edge of a fast road may satisfy confident commuters, but casual midday riders—and parents carrying children—demand physical separation from cars. Cities that replaced simple painted lines with curb-protected bike lanes saw ridership climb even further.\n\nLocal bike shops have adapted too. Instead of focusing mainly on lightweight racing bikes, mechanics now spend much of their time servicing electric cargo bikes and fixing everyday punctures within the hour. Hybrid work may have started as an office policy, yet its quietest legacy could be calmer, more bike-friendly neighbourhoods.",
        prompt: "What can we infer about simple painted bike lanes on fast roads?",
        options: [
          "They are preferred by parents carrying young children.",
          "They do not make less experienced or casual cyclists feel sufficiently safe.",
          "They are more expensive to build than curb-protected lanes.",
          "They caused local bike shops to stop repairing flat tires."
        ],
        correctIndex: 1,
        explanation: "Boyalı şeritlerin sadece kendine güvenen yolculara yettiği, gün ortası kullanıcıları ve çocuklu ebeveynlerin fiziksel ayrım istediği söylendiği için boyalı şeritlerin herkese yeterli güvenlik hissi vermediği çıkarılır.",
        distractors: {
          "0": "Ebeveynler tam tersi fiziksel ayrım talep ediyor.",
          "2": "Maliyet karşılaştırması metinde yer almıyor.",
          "3": "Tamirhaneler lastik patlaklarını bir saat içinde tamir etmeye devam ediyor."
        },
        rule: "\"may satisfy X, but Y demand Z\" yapısı, X dışındaki grubun mevcut durumdan memnun olmadığını ima eder."
      },
      {
        id: "rdg-22",
        unit: "reading-b1b2",
        level: "B1",
        difficulty: "Orta",
        context: "Remote Work & Urban Cycling\n\nWhen hybrid work became common in many cities, transport planners expected fewer people on the roads. That happened to some extent, yet another trend surprised them: urban cycling did not just survive—it changed shape.\n\nPreviously, bike lanes were crowded almost exclusively during the 8 a.m. and 6 p.m. rush hours. Today, sensors in several European cities show a steadier stream of cyclists throughout the day. People working from home step out at midday for a quick grocery run, a dental appointment, or coffee with a neighbour across town. Because these trips are shorter and more flexible than daily commutes, many riders who used to avoid heavy traffic now feel comfortable leaving their cars parked.\n\nThis shift is reshaping street design. Paint on the edge of a fast road may satisfy confident commuters, but casual midday riders—and parents carrying children—demand physical separation from cars. Cities that replaced simple painted lines with curb-protected bike lanes saw ridership climb even further.\n\nLocal bike shops have adapted too. Instead of focusing mainly on lightweight racing bikes, mechanics now spend much of their time servicing electric cargo bikes and fixing everyday punctures within the hour. Hybrid work may have started as an office policy, yet its quietest legacy could be calmer, more bike-friendly neighbourhoods.",
        prompt: "In paragraph 4, the word \"punctures\" most likely refers to ______.",
        options: [
          "new bike lane traffic lights",
          "heavy rainstorms during rush hour",
          "monthly parking tickets for cars",
          "small holes or flat tires on bicycles"
        ],
        correctIndex: 3,
        explanation: "Bisiklet tamircilerinin bir saat içinde çözdüğü \"everyday punctures\", lastik patlakları (küçük delik/patlak) anlamına gelir.",
        distractors: {
          "0": "Trafik lambaları tamircilerin onardığı bir parça değildir.",
          "1": "Yağmur fırtınaları onarılacak bir arıza değildir.",
          "2": "Otopark cezaları bisiklet dükkânıyla ilgili değildir."
        },
        rule: "Bilinmeyen kelimeleri yanındaki fiil (\"fixing\") ve ortamdan (\"bike shops / mechanics\") tahmin edin."
      },
      {
        id: "rdg-23",
        unit: "reading-b1b2",
        level: "B1",
        difficulty: "Orta",
        context: "Remote Work & Urban Cycling\n\nWhen hybrid work became common in many cities, transport planners expected fewer people on the roads. That happened to some extent, yet another trend surprised them: urban cycling did not just survive—it changed shape.\n\nPreviously, bike lanes were crowded almost exclusively during the 8 a.m. and 6 p.m. rush hours. Today, sensors in several European cities show a steadier stream of cyclists throughout the day. People working from home step out at midday for a quick grocery run, a dental appointment, or coffee with a neighbour across town. Because these trips are shorter and more flexible than daily commutes, many riders who used to avoid heavy traffic now feel comfortable leaving their cars parked.\n\nThis shift is reshaping street design. Paint on the edge of a fast road may satisfy confident commuters, but casual midday riders—and parents carrying children—demand physical separation from cars. Cities that replaced simple painted lines with curb-protected bike lanes saw ridership climb even further.\n\nLocal bike shops have adapted too. Instead of focusing mainly on lightweight racing bikes, mechanics now spend much of their time servicing electric cargo bikes and fixing everyday punctures within the hour. Hybrid work may have started as an office policy, yet its quietest legacy could be calmer, more bike-friendly neighbourhoods.",
        prompt: "What is the author's attitude toward the rise of midday urban cycling?",
        options: [
          "Positive and observant",
          "Worried that bike shops will lose business",
          "Indifferent and uninterested",
          "Angry about remote work policies"
        ],
        correctIndex: 0,
        explanation: "Yazar bu eğilimi \"calmer, more bike-friendly neighbourhoods\" sözleriyle olumlu ve dikkatli bir gözlemci olarak değerlendiriyor.",
        distractors: {
          "1": "Tamirhanelerin yeni talebe uyum sağlayıp yoğun çalıştığını olumlu aktarıyor.",
          "2": "Şehir tasarımındaki değişimleri ayrıntılı biçimde ele aldığı için ilgisiz değildir.",
          "3": "Uzaktan çalışmaya karşı öfkeli bir ifade yoktur."
        },
        rule: "Son cümledeki sıfatlar (\"calmer, more bike-friendly\") yazarın bakış açısını netleştirir."
      },
      {
        id: "rdg-24",
        unit: "reading-b1b2",
        level: "B1",
        difficulty: "Orta",
        context: "Remote Work & Urban Cycling\n\nWhen hybrid work became common in many cities, transport planners expected fewer people on the roads. That happened to some extent, yet another trend surprised them: urban cycling did not just survive—it changed shape.\n\nPreviously, bike lanes were crowded almost exclusively during the 8 a.m. and 6 p.m. rush hours. Today, sensors in several European cities show a steadier stream of cyclists throughout the day. People working from home step out at midday for a quick grocery run, a dental appointment, or coffee with a neighbour across town. Because these trips are shorter and more flexible than daily commutes, many riders who used to avoid heavy traffic now feel comfortable leaving their cars parked.\n\nThis shift is reshaping street design. Paint on the edge of a fast road may satisfy confident commuters, but casual midday riders—and parents carrying children—demand physical separation from cars. Cities that replaced simple painted lines with curb-protected bike lanes saw ridership climb even further.\n\nLocal bike shops have adapted too. Instead of focusing mainly on lightweight racing bikes, mechanics now spend much of their time servicing electric cargo bikes and fixing everyday punctures within the hour. Hybrid work may have started as an office policy, yet its quietest legacy could be calmer, more bike-friendly neighbourhoods.",
        prompt: "Which statement is TRUE according to the passage?",
        options: [
          "Local bike shops now sell only racing bikes and ignore electric cargo bikes.",
          "Transport planners accurately predicted every detail of midday cycling before hybrid work began.",
          "Cities that upgraded painted lines to curb-protected lanes experienced higher cycling numbers.",
          "Midday cycling trips are usually longer than daily office commutes."
        ],
        correctIndex: 2,
        explanation: "Üçüncü paragrafta \"Cities that replaced simple painted lines with curb-protected bike lanes saw ridership climb even further\" cümlesi bunu birebir doğrular.",
        distractors: {
          "0": "Tam tersi, odak hafif yarış bisikletlerinden elektrikli kargo bisikletlerine kaymıştır.",
          "1": "İlk paragrafta bu yeni eğilimin planlamacıları şaşırttığı (\"surprised them\") yazıyor.",
          "3": "İkinci paragraf gün ortası yolculukların daha kısa ve esnek (\"shorter and more flexible\") olduğunu söylüyor."
        },
        rule: "Ayrıntı doğrulamada zıt anlamlı tuzaklara (\"longer\" yerine \"shorter\", \"only\" gibi kesinlikler) dikkat edin."
      }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
