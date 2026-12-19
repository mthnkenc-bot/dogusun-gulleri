# Englisheesh · A1–B2 Genel İngilizce Pratik Stüdyosu

Koyu antrasit, kırık beyaz ve kırmızı tonlarında; tekrarsız soru havuzu, açıklamalı **Hata Günlüğü**, CEFR seviye filtreleri (`A1`–`B2`), siyah-beyaz YouTube arka planlı giriş ekranı ve **Supabase Auth + 1 ücretsiz test kapısı** içeren modern İngilizce pratik platformu.

## Öne Çıkanlar
- **12 Ünite / 230 Özgün Soru (`A1`–`B2`):** Temel gramer (`Simple Past`, `Comparatives`, `be/look like`, `can/can't`, `be going to`), `Present Perfect & Past Continuous`, `Conditionals & Passive Voice`, `Modals & Relative Clauses`, `Phrasal Verbs & Kelime Hazinesi`, `Günlük Diyalog & İş İngilizcesi`, `A2 Prag Okuma` ve `B1–B2 Okuma Parçaları` (4 özgün makale).
- **1 Test Ücretsiz + Hesap Kapısı:** Herkes anasayfaya girip 1 tam testi ücretsiz çözebilir. Sonraki testler için **Kayıt Ol / Giriş Yap** ekranı açılır.
- **Açık Kaynak Referanslar:** `data/sources-general.md` ve `data/sources-dialogue.md`.

## Supabase Auth Bağlama (3 Adım)
1. [Supabase](https://supabase.com/) üzerinde ücretsiz yeni bir proje aç.
2. Proje içindeki **SQL Editor** sekmesinde [supabase/schema.sql](./supabase/schema.sql) dosyasını yapıştırıp çalıştır.
3. **Project Settings → API** bölümünden **Project URL** ve **anon public key** değerlerini [config/supabase-config.js](./config/supabase-config.js) içine yapıştır. (İstersen Authentication → Providers altından Google girişini de açabilirsin.)

Supabase anahtarları girilene kadar giriş ekranı güvenli **Yerel Önizleme** moduyla hemen test edilebilir.

## Yerelde Çalıştırma
- `start.cmd` dosyasına çift tıkla (`http://localhost:8092`).
