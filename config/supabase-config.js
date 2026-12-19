/*
 * EngliStudy — Supabase Bağlantı Yapılandırması
 *
 * Ücretsiz Supabase projenizi bağlamak için:
 * 1. https://supabase.com adresinden ücretsiz bir hesap açın ve yeni bir proje oluşturun.
 * 2. Sol menüden "Project Settings" -> "API" bölümüne gidin.
 * 3. "Project URL" değerini aşağıdaki `supabaseUrl` alanına yapıştırın
 *    (örnek: "https://abcdefg.supabase.co").
 * 4. "Project API keys" altındaki "anon" / "public" anahtarını aşağıdaki `supabaseAnonKey`
 *    alanına yapıştırın. (UYARI: "service_role" gizli anahtarını ASLA buraya koymayın!)
 * 5. Supabase SQL Editor'de `supabase/schema.sql` dosyasını bir kez çalıştırın.
 * 6. Google ile giriş kullanacaksanız Authentication -> Providers -> Google bölümünden
 *    OAuth Client ID ve Secret bilgilerinizi tanımlayın.
 *
 * Not: Bu iki alan boş bırakıldığında EngliStudy otomatik olarak
 * "Yerel Önizleme" modunda çalışır; arayüzü ve misafir test sınırını
 * hemen test edebilirsiniz.
 */
window.EngliStudyConfig = {
  // Supabase Project Settings -> API -> Project URL
  supabaseUrl: "https://hasikeemeysnrkmssxhu.supabase.co",

  // Supabase Project Settings -> API -> publishable key (public, RLS korumalı)
  supabaseAnonKey: "sb_publishable_U-AoTj92I-JjCPXlxhmc9w_p238SVme",

  // Hesap açmadan çözülebilecek ücretsiz misafir test sayısı
  guestFreeTests: 1,

  // E-posta doğrulama ve Google OAuth dönüş adresi.
  // Boş bırakılırsa mevcut sayfa adresi (origin + pathname) otomatik kullanılır.
  redirectTo: ""
};
