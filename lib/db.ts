// Data store for the demo deployment.
// Designed as a swappable interface: replace with Prisma/Postgres
// in production by implementing the same exported functions.
//
// Storage semantics:
//   - All collections live on `globalThis.__DINGIN_STORE` so they
//     survive HMR in dev and per-instance in serverless.
//   - In Vercel serverless each cold start resets the store, so
//     submissions are LOST between invocations. This is acceptable
//     for a demo; production should swap the body of these helpers
//     for Prisma calls.
//
// Schema matches the required tables:
//   appointment_requests, contact_messages, blog_posts, services, faqs.

// (server-only removed: allows import from sitemap/robots metadata routes
//  which run in the Next.js metadata server context)

export type SessionType = "online" | "in_person" | "first_meeting";
export type SubmissionStatus = "new" | "read" | "archived";

export type AppointmentRequest = {
  id: string;
  name: string;
  surname: string;
  email: string;
  phone: string;
  preferred_date: string; // ISO date
  session_type: SessionType;
  message: string;
  kvkk_consent: boolean;
  created_at: string; // ISO datetime
  status: SubmissionStatus;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  kvkk_consent: boolean;
  created_at: string;
  status: SubmissionStatus;
};

export type Service = {
  id: string;
  slug: string;
  title: string;
  short: string;
  description: string;
  benefits: string[];
  format: string;
  duration: string;
  order: number;
};

export type Faq = {
  id: string;
  question: string;
  answer: string;
  order: number;
};

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string; // markdown-ish, paragraphs separated by \n\n
  category: "Kaygı" | "İlişkiler" | "Öz Şefkat" | "Terapi Süreci" | "Stres Yönetimi" | "Travma ve Yas";
  author: string;
  published_at: string; // ISO date
  read_minutes: number;
  cover_image?: string; // path under /images, optional
  cover_alt?: string; // alt text for cover image
};

type Store = {
  appointments: AppointmentRequest[];
  contacts: ContactMessage[];
  services: Service[];
  faqs: Faq[];
  blog: BlogPost[];
};

declare global {
  // eslint-disable-next-line no-var
  var __DINGIN_STORE: Store | undefined;
}

function genId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function initStore(): Store {
  return {
    appointments: [],
    contacts: [],
    services: seedServices(),
    faqs: seedFaqs(),
    blog: seedBlog(),
  };
}

function getStore(): Store {
  if (!globalThis.__DINGIN_STORE) {
    globalThis.__DINGIN_STORE = initStore();
  }
  return globalThis.__DINGIN_STORE;
}

// ─── Public read API ─────────────────────────────────────────────

export function getServices(): Service[] {
  return [...getStore().services].sort((a, b) => a.order - b.order);
}

export function getServiceBySlug(slug: string): Service | undefined {
  return getStore().services.find((s) => s.slug === slug);
}

export function getFaqs(): Faq[] {
  return [...getStore().faqs].sort((a, b) => a.order - b.order);
}

export function getBlogPosts(): BlogPost[] {
  return [...getStore().blog].sort(
    (a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime()
  );
}

// Posts selected for the homepage preview — chosen for visual variety
// (cover_image available) and category spread. Falls back to latest posts
// if a featured id is missing.
const FEATURED_POST_IDS = ["blog-1", "blog-5", "blog-6"];

export function getFeaturedBlogPosts(): BlogPost[] {
  const all = getBlogPosts();
  const byId = new Map(all.map((p) => [p.id, p]));
  const featured: BlogPost[] = [];
  for (const id of FEATURED_POST_IDS) {
    const p = byId.get(id);
    if (p) featured.push(p);
  }
  if (featured.length === 0) return all.slice(0, 3);
  return featured;
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return getStore().blog.find((p) => p.slug === slug);
}

export function getBlogCategories(): string[] {
  return Array.from(new Set(getStore().blog.map((p) => p.category)));
}

// ─── Public write API ────────────────────────────────────────────

export function createAppointment(
  data: Omit<AppointmentRequest, "id" | "created_at" | "status">
): AppointmentRequest {
  const record: AppointmentRequest = {
    ...data,
    id: genId("apt"),
    created_at: new Date().toISOString(),
    status: "new",
  };
  getStore().appointments.push(record);
  return record;
}

export function createContact(
  data: Omit<ContactMessage, "id" | "created_at" | "status">
): ContactMessage {
  const record: ContactMessage = {
    ...data,
    id: genId("ct"),
    created_at: new Date().toISOString(),
    status: "new",
  };
  getStore().contacts.push(record);
  return record;
}

export function getAppointments(): AppointmentRequest[] {
  return [...getStore().appointments].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
}

export function getContacts(): ContactMessage[] {
  return [...getStore().contacts].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
}

export function updateAppointmentStatus(id: string, status: SubmissionStatus) {
  const a = getStore().appointments.find((x) => x.id === id);
  if (a) a.status = status;
}

export function updateContactStatus(id: string, status: SubmissionStatus) {
  const c = getStore().contacts.find((x) => x.id === id);
  if (c) c.status = status;
}

// ─── Admin auth ──────────────────────────────────────────────────

const ADMIN_TOKEN = process.env.ADMIN_TOKEN || "dingin-admin-2026";

export function isAdminRequest(token: string | null | undefined): boolean {
  if (!token) return false;
  return token === ADMIN_TOKEN;
}

export function getAdminToken(): string {
  return ADMIN_TOKEN;
}

// ─── Seed data ───────────────────────────────────────────────────

function seedServices(): Service[] {
  return [
    {
      id: "svc-1",
      slug: "bireysel-terapi",
      title: "Bireysel Terapi",
      short: "Yetişkinler için kişiye özel, bütüncül psikoterapi süreci.",
      description:
        "Bireysel terapi, sizin için ayrılmış güvenli bir alanda kendinizi anlamaya, içsel kaynaklarınızı keşfetmeye ve yaşamınızda anlamlı değişimler yaratmaya davet eden bir süreçtir. Terapide düşünceleriniz, duygularınız, bedensel tepkileriniz ve ilişki örüntüleriniz birlikte ele alınır. Bilişsel davranışçı, şema terapi ve psikodinamik yönelimli yaklaşımlardan yararlanılarak size özel bir çalışma planı oluşturulur.",
      benefits: [
        "Duygularınızı daha iyi tanıma ve ifade etme",
        "Tekrarlayan düşünce ve davranış kalıplarını fark etme",
        "İçsel kaynaklarınızı güçlendirme",
        "Stres, kaygı ve depresif belirtilerle baş etme becerisi kazanma",
        "Daha sağlıklı ilişkiler kurma",
      ],
      format: "Birebir, 50 dakika, haftada bir",
      duration: "8–24 seans (ihtiyaca göre)",
      order: 1,
    },
    {
      id: "svc-2",
      slug: "cift-terapisi",
      title: "Çift Terapisi",
      short: "İlişkinizi birlikte anlamak, iletişimi yeniden kurmak için yapılandırılmış bir süreç.",
      description:
        "Çift terapisi, ilişkinizde yaşadığınız zorlukları birlikte ele aldığınız, tarafsız ve güvenli bir alandır. İletişim kalıplarınız, çatışma biçimleriniz, beklentileriniz ve duygusal ihtiyaçlarınız üzerine birlikte çalışılır. Terapi; ayrılık, güven sorunları, cinsel yaşam, aile kurma kararı gibi pek çok konuda destek sunar.",
      benefits: [
        "İletişim becerilerini güçlendirme",
        "Çatışmaları yapıcı şekilde çözme",
        "Duygusal yakınlığı artırma",
        "Ortak hedefler belirleme",
        "Güven duygusunu onarma",
      ],
      format: "Çift olarak birlikte, 75 dakika",
      duration: "8–20 seans",
      order: 2,
    },
    {
      id: "svc-3",
      slug: "ergen-terapisi",
      title: "Ergen Terapisi",
      short: "12–18 yaş arası gençler için gelişim dönemine uygun psikolojik destek.",
      description:
        "Ergenlik, kimlik arayışının yoğunlaştığı, duyguların hızla değiştiği ve bedensel gelişimle birlikte pek çok yeni deneyimin yaşandığı bir dönemdir. Ergen terapisi; kimlik gelişimi, okul yaşamı, akran ilişkileri, aile içi çatışmalar, kaygı ve öfke gibi konularda güvenli bir çalışma alanı sunar. Gerektiğinde aile görüşmeleri de sürece dahil edilir.",
      benefits: [
        "Duygularını ifade etme becerisi kazanma",
        "Okul ve sosyal alanlarda yaşanan zorluklarla baş etme",
        "Özgüven ve öz değer duygusunu güçlendirme",
        "Aile içi iletişimi iyileştirme",
        "Sağlıklı sınır koyma becerisi geliştirme",
      ],
      format: "Birebir (12–18 yaş), 45–50 dakika",
      duration: "8–20 seans",
      order: 3,
    },
    {
      id: "svc-4",
      slug: "kaygi-ve-stres-yonetimi",
      title: "Kaygı ve Stres Yönetimi",
      short: "Yoğun kaygı, panik atak ve kronik stresle baş etmek için yapılandırılmış destek.",
      description:
        "Kaygı, yaşamın doğal bir parçası olmakla birlikte günlük işlevselliği bozmaya başladığında profesyonel destek önemlidir. Bilişsel davranışçı yaklaşım ve beden temelli tekniklerle, kaygıyı tetikleyen düşünce kalıplarını tanıma, bedensel tepkileri düzenleme ve yeni baş etme stratejileri geliştirme üzerine çalışılır.",
      benefits: [
        "Kaygıyı tetikleyen düşünceleri fark etme",
        "Bedensel belirtileri tanıma ve düzenleme",
        "Panik atakla baş etme stratejileri öğrenme",
        "Gevşeme ve farkındalık teknikleri edinme",
        "Günlük yaşamda işlevselliği artırma",
      ],
      format: "Birebir, 50 dakika",
      duration: "6–16 seans",
      order: 4,
    },
    {
      id: "svc-5",
      slug: "depresyon-destegi",
      title: "Depresyon Desteği",
      short: "Depresif belirtilerle baş etmek ve yaşam kalitesini artırmak için bireysel destek.",
      description:
        "Depresyon; sürekli bir hüzün, enerji kaybı, değersizlik hissi ve yaşamdan zevk alamama gibi belirtilerle kendini gösterebilir. Bu süreçte terapinin amacı belirtileri hafifletmek, işlevselliği artırmak ve sizin için anlamlı olan yaşam alanlarını yeniden inşa etmektir. Gerektiğinde psikiyatrik değerlendirme önerilir.",
      benefits: [
        "Duygusal farkındalığı artırma",
        "İçe çekilme ve motivasyon kaybıyla çalışma",
        "Anlamlı aktiviteleri yeniden keşfetme",
        "Uyku ve iştah düzenini destekleme",
        "İlişkilerde bağ kurma becerisini güçlendirme",
      ],
      format: "Birebir, 50 dakika",
      duration: "12–24 seans",
      order: 5,
    },
    {
      id: "svc-6",
      slug: "travma-ve-yas-sureci",
      title: "Travma ve Yas Süreci",
      short: "Travmatik yaşantılar ve kayıp sonrası iyileşme için güvenli, aşamalı destek.",
      description:
        "Travma; beklenmedik, kontrol dışı ya da şiddet içeren olaylar sonrasında gelişen ve bireyin günlük yaşamını etkileyen bir süreçtir. Kayıp, istismar, kaza, doğal afet gibi pek çok farklı yaşantı travmatik etki bırakabilir. EMDR, somatik deneyimleme ve güvenli yer inşası gibi kanıta dayalı yöntemlerle, sizin hızınızda ve güvenliğiniz ön planda tutularak çalışılır.",
      benefits: [
        "Travmatik anıların etkisini azaltma",
        "Duygusal düzenleme becerisi kazanma",
        "Güvenlik ve kontrol duygusunu yeniden inşa etme",
        "Yas sürecinde anlam bulma",
        "Tekrarlayan kabus ve flashbacklerle baş etme",
      ],
      format: "Birebir, 60 dakika (EMDR seansları 75–90 dakika)",
      duration: "Süreç kişiye özeldir",
      order: 6,
    },
    {
      id: "svc-7",
      slug: "online-terapi",
      title: "Online Terapi",
      short: "Mesafe ya da zaman kısıtı olan danışanlar için güvenli görüntülü seanslar.",
      description:
        "Online terapi, yüz yüze seanslarla aynı çerçevede, güvenli bir görüntülü iletişim platformu üzerinden yürütülür. Şehir dışında yaşayan, yoğun çalışma temposu olan ya da ulaşım zorluğu yaşayan danışanlar için uygundur. Bilimsel araştırmalar, uygun koşullarda yürütülen online terapinin etkililiğini desteklemektedir.",
      benefits: [
        "Zamandan ve mekandan bağımsız destek",
        "Evinizin konforunda terapi alma olanağı",
        "Seyahat edenler için süreklilik",
        "Gizlilik standartları korunarak çalışma",
        "Aynı etik çerçeve ve yöntemler",
      ],
      format: "Görüntülü görüşme, 50 dakika",
      duration: "Bireysel programa göre",
      order: 7,
    },
  ];
}

function seedFaqs(): Faq[] {
  return [
    {
      id: "faq-1",
      order: 1,
      question: "İlk terapi görüşmesi nasıl ilerler?",
      answer:
        "İlk görüşme tanışma ve değerlendirme amaçlıdır. Bu seansta sizi dinler, beklentilerinizi, şikâyetlerinizi ve yaşam öykünüzü anlamaya çalışırız. Herhangi bir tanı koymak ya da yargılamak için değil, sizinle çalışma biçimimizi belirlemek için bir aradayızdır. Bu görüşmenin sonunda birlikte bir çalışma planı oluşturup oluşturmayacağımıza karar veririz. İlk seans sonrasında devam etmek istemezseniz bu tamamen size aittir.",
    },
    {
      id: "faq-2",
      order: 2,
      question: "Online terapi etkili midir?",
      answer:
        "Bilimsel araştırmalar, uygun koşullarda yürütülen online terapinin yüz yüze terapiye benzer düzeyde etkili olabildiğini göstermektedir. Özellikle kaygı, depresyon, stres yönetimi ve travma sonrası stres belirtilerinde olumlu sonuçlar bildirilmektedir. Online terapide de gizlilik, etik çerçeve ve çalışma yöntemleri aynı şekilde uygulanır. Görüşmeler, uçtan uca şifreleme sağlayan güvenli bir platform üzerinden yapılır.",
    },
    {
      id: "faq-3",
      order: 3,
      question: "Görüşmeler gizli midir?",
      answer:
        "Evet. Terapide paylaştığınız her şey kesinlikle gizlidir. Meslek etiği kuralları ve KVKK kapsamında danışan bilgileri üçüncü kişilerle paylaşılmaz. Yasal zorunluluk hâlleri (kendinize ya da bir başkasına yönelik ciddi bir tehlike söz konusu olduğunda) dışında gizlilik ilkesi mutlaktır. Bilgileriniz dijital ortamda şifrelenmiş sistemlerde saklanır.",
    },
    {
      id: "faq-4",
      order: 4,
      question: "Terapi ne kadar sürer?",
      answer:
        "Terapi süresi kişinin ihtiyaçlarına, çalışılan konuya ve sürecin gidişatına göre değişir. Bazı danışanlar için kısa süreli (6–10 seans) odaklı bir çalışma yeterli olabilirken, daha derinlikli konularda uzun süreli (yıllara yayılan) bir terapi süreci gerekebilir. İlk değerlendirme sonrasında size özel bir zaman çerçevesi birlikte belirlenir.",
    },
    {
      id: "faq-5",
      order: 5,
      question: "Hangi durumlarda destek alınmalı?",
      answer:
        "Sürekli bir huzursuzluk, yoğun kaygı, uyku sorunları, ilişkilerde tekrarlayan zorluklar, yaşamdan zevk alamama, öfke kontrolünde güçlük, travmatik bir yaşantı sonrası belirtiler, yas sürecinde takılı kalma, ergenlik dönemine uyum güçlükleri gibi pek çok farklı durumda psikolojik destek alınabilir. Erken başvuru genellikle sürecin daha kısa ve etkili olmasını sağlar.",
    },
    {
      id: "faq-6",
      order: 6,
      question: "Randevu nasıl iptal edilir?",
      answer:
        "Randevunuzu en geç 24 saat öncesine kadar iptal ya da yeniden planlama talebiyle bildirebilirsiniz. Bu süre içinde bildirilmeyen iptallerde seans ücretinin tamamı uygulanır. İptal ya da değişiklik için e-posta, telefon ya da WhatsApp üzerinden iletişime geçebilirsiniz. Acil durumlarda mümkün olan en kısa sürede haber vermeniz yeterlidir.",
    },
    {
      id: "faq-7",
      order: 7,
      question: "Ücret bilgisi nasıl paylaşılır?",
      answer:
        "Seans ücretleri, seans türüne (bireysel, çift, online vb.) göre değişmektedir. Güncel ücret bilgisi ilk görüşme öncesinde tarafınıza yazılı olarak paylaşılır. Ödeme, her seans başında ya da anlaşmaya göre aylık olarak gerçekleştirilir. Detaylar iletişim formundan ya da telefonla iletişime geçtiğinizde sizinle paylaşılır.",
    },
    {
      id: "faq-8",
      order: 8,
      question: "Acil durumlarda ne yapılmalı?",
      answer:
        "Bu web sitesi ve sunulan psikolojik destek hizmeti bilgilendirme amaçlıdır. Acil kriz durumlarında 112'yi aramanız ya da en yakın sağlık kuruluşuna başvurmanız gerekmektedir. Psikolojik krize müdahale için Türkiye Psikiyatri Derneği, 7/24 hizmet veren krize müdahale hatları ve acil servisler hizmetinizdedir. Yoğun intihar düşünceleri ya da kendinize zarar verme düşünceleri yaşadığınızda lütfen zaman kaybetmeden profesyonel acil destek alın.",
    },
  ];
}

function seedBlog(): BlogPost[] {
  return [
    {
      id: "blog-1",
      slug: "kaygi-normal-bir-duygu",
      title: "Kaygı Normal Bir Duygu, Ama Yönetilebilir",
      excerpt:
        "Kaygı, yaşamın doğal bir parçasıdır. Ancak yoğunluğu arttığında günlük işlevselliği bozmaya başlar. Bu yazıda kaygının işlevini ve baş etme yollarını ele alıyoruz.",
      body: `Kaygı, bedenin tehdit algısına verdiği doğal bir tepkidir. Kalp atışının hızlanması, kasların gerilmesi, dikkatin daralması — bunların hepsi atalarımızın hayatta kalmasını sağlayan mekanizmalardır. Günümüzde bu mekanizmalar çoğu zaman gerçek bir tehlike karşısında değil, yoğun çalışma temposu, ilişki belirsizlikleri, gelecek kaygıları gibi daha soyut durumlar karşısında devreye girer.

Kaygıyla çalışırken ilk adım onu bastırmaya çalışmak değil, tanımaktır. "Şu an ne hissediyorum, bu his bedenimde nerede, hangi düşünce bu hisle birlikte geliyor?" gibi sorular kaygıyı bir gözlem nesnesi hâline getirir. Bu mesafe, otomatik tepkiler yerine bilinçli yanıtlar vermenin önünü açar.

Günlük yaşamda işe yarayan birkaç küçük uygulama vardır. Düzenli uyku, nefes egzersizleri, ekran süresinin sınırlandırılması ve bedensel hareket kaygının şiddetini gözle görülür biçimde azaltır. Ancak kaygı günlük işlevselliği belirgin biçimde bozuyorsa — uyku başlamıyor, sosyal ortamlardan kaçınılıyor, sürekli "en kötü ihtimal" senaryoları zihni meşgul ediyorsa — profesyonel destek almak önemlidir.

Terapi, kaygıyı yönetmek için kanıta dayalı pek çok araç sunar. Bilişsel davranışçı yaklaşımla düşünce kalıplarını tanımak, kabul ve kararlılık terapisi ile zor duygularla birlikte yaşamayı öğrenmek ve beden temelli tekniklerle fizyolojik uyarılmayı düzenlemek mümkündür. Önemli olan, kaygının sizi tanımlamasına izin vermeden onunla birlikte yaşamayı öğrenmektir.`,
      category: "Kaygı",
      author: "Dr. Psk. Dan. Elif Kaya",
      published_at: "2026-05-12",
      read_minutes: 5,
      cover_image: "/images/blog/kaygi.jpg",
      cover_alt: "Gün doğumunda lotus pozisyonunda meditasyon yapan kadın silueti",
    },
    {
      id: "blog-2",
      slug: "iliski-iletisiminde-sinir-koyma",
      title: "İlişki İletişiminde Sınır Koyma",
      excerpt:
        "Sağlıklı ilişkilerin temel taşlarından biri, sınır koyabilmektir. Bu yazı, sınır koymanın ne olduğunu ve nasıl uygulandığını ele alıyor.",
      body: `Sınır koymak, kendinize ve başkalarına karşı net, saygılı bir çerçeve çizmektir. Bu çerçeve, sizin için kabul edilebilir olan ile olmayan arasındaki sınırı belirler. Sınır koymak, kaba olmak ya da insanları uzaklaştırmak değildir; tam tersine ilişkileri daha sağlıklı ve sürdürülebilir kılar.

Sınır koymanın ilk adımı, kendi ihtiyaçlarınızı tanımaktır. "Beni ne rahatsız ediyor? Hangi durumlarda enerjim düşüyor? Neleri kabul edebilirim, neleri edemem?" soruları içsel pusulanızı güçlendirir. Çoğu zaman bu soruların yanıtları zaten bellidir, ancak yıllarca göz ardı edilmiş olabilir.

Sınır ifade etmek için "Ben" dili kullanmak önemlidir. "Sen hep böyle yapıyorsun" yerine "Ben bu durumda kendimi yorgun hissediyorum, şöyle bir düzenleme yapabilir miyiz?" demek, karşı tarafın savunmaya geçmesini azaltır. Netlik ve nezaket bir arada olabilir; biri diğerini dışlamaz.

Sınırlar konulduktan sonra bazen test edileceğini bilmek önemlidir. Bu süreçte tutarlı kalmak, başlangıçta zorlayıcı olsa da uzun vadede ilişkinin sağlığına yapılan en büyük yatırımdır. Sınır koyamıyor olmanın altında çoğu zaman geçmiş ilişki örüntüleri, suçluluk duygusu ya da terk edilme korkusu yatar. Bu örüntüleri tanımak, terapi sürecinde ele alınabilecek önemli çalışma alanlarından biridir.`,
      category: "İlişkiler",
      author: "Dr. Psk. Dan. Elif Kaya",
      published_at: "2026-04-28",
      read_minutes: 6,
    },
    {
      id: "blog-3",
      slug: "oz-sefkat-pratigi",
      title: "Öz Şefkat: Kendine Karşı Nazik Olmak",
      excerpt:
        "Öz şefkat, kendinize bir arkadaşınıza davranır gibi davranmaktır. Bu yazıda öz şefkatin üç bileşenini ve günlük uygulamalarını bulabilirsiniz.",
      body: `Öz şefkat kavramı, psikolog Kristin Neff tarafından geliştirilmiş ve son yıllarda bilimsel araştırmalarla da desteklenmiş bir kavramdır. Öz şefkat, hata yaptığınızda ya da zorlandığınızda kendinize karşı sert ve yargılayıcı olmak yerine, anlayışlı ve nazik olmayı içerir.

Öz şefkatin üç temel bileşeni vardır. Birincisi, öz nezaket: zorlandığınızda kendinizi kınamak yerine şefkat göstermek. İkincisi, ortak insanlık: acı çekmenin yalnızca size özgü olmadığını, herkesin hayatında zor dönemler olduğunu hatırlamak. Üçüncüsü, farkındalık: duygularınızı bastırmadan ya da büyütmeden olduğu gibi gözlemlemek.

Günlük yaşamda öz şefkati geliştirmek için küçük uygulamalar işe yarar. Aynaya bakarken kendinize gülümsemek, günün sonunda üç şey için kendinize teşekkür etmek, bir hata sonrasında kendinize bir arkadaşınıza söyleyeceğiniz cümleyi söylemek — bunların hepsi pratik alıştırmalardır.

Öz şefkat, öz saygıdan farklıdır. Öz saygı başarıya dayalı bir değerlendirme içerirken, öz şefkat koşulsuz bir kabulü ifade eder. Yeterince iyi olmadığınızı hissettiğiniz anlarda bile içinizdeki sesin tonunu yumuşatmak, iyileşmenin başladığı yerdir.`,
      category: "Öz Şefkat",
      author: "Dr. Psk. Dan. Elif Kaya",
      published_at: "2026-04-15",
      read_minutes: 4,
      cover_image: "/images/blog/oz-sefkat.jpg",
      cover_alt: "Eski kitap sayfalarının üzerinde duran tek bir kırmızı gül",
    },
    {
      id: "blog-4",
      slug: "terapi-sureci-nasil-ilerler",
      title: "Terapi Süreci Nasıl İlerler?",
      excerpt:
        "İlk kez terapiye başvurmayı düşünenler için sürecin nasıl ilerlediğini, neler bekleneceğini ve hangi aşamalardan geçileceğini anlatıyoruz.",
      body: `Terapiye başvurmak cesaret isteyen bir adımdır. Sürecin nasıl ilerlediğini bilmek, bu ilk adımı atmayı kolaylaştırabilir. Genel olarak terapi süreci üç temel aşamadan oluşur: değerlendirme, çalışma ve sonlandırma.

Değerlendirme aşaması, ilk birkaç seanstır. Bu süreçte sizi dinler, sizi rahatsız eden konuları, yaşam öykünüzü, güçlü yanlarınızı ve zorluklarınızı anlamaya çalışırız. Birlikte bir çalışma planı oluşturulur. Bu aşamada "iyileşme" için acele etmemek, sağlam bir temel atmak açısından önemlidir.

Çalışma aşaması, terapinin en uzun bölümüdür. Bu süreçte belirlediğiniz hedeflere yönelik çalışmalar yapılır. Seanslar arasında günlük yaşamınızda küçük denemeler yapmanız, farkındalıklarınızı gözlemlemeniz ve öğrendiklerinizi pratiğe dönüştürmeniz beklenir. Bu, terapideki ilerlemenin belki de en önemli parçasıdır.

Sonlandırma aşaması, başlangıçta düşünülmese de sürecin doğal bir parçasıdır. Kazanımlarınızı gözden geçirmek, gelecekte zorlandığınız anlarda başvurabileceğiniz stratejileri netleştirmek ve gerektiğinde yeniden başvurabileceğinizi bilmek bu aşamanın içeriğidir. Terapi, sizi bağımsızlaştırmayı hedefler; sizinle birlikte yürünen ama zamanla kendi yolunuzu bulduğunuz bir süreçtir.

Her danışanın süreci farklıdır. Kimi danışan için kısa süreli bir çalışma yeterli olurken, kimileri için daha uzun soluklu bir süreç anlamlı olabilir. Önemli olan, sizin için doğru hızda ilerlemektir.`,
      category: "Terapi Süreci",
      author: "Dr. Psk. Dan. Elif Kaya",
      published_at: "2026-04-02",
      read_minutes: 5,
    },
    {
      id: "blog-5",
      slug: "kronik-stresin-belirtileri",
      title: "Kronik Stresin Belirtileri ve Çözüm Yolları",
      excerpt:
        "Sürekli stres altında olmak beden ve zihin üzerinde ciddi izler bırakır. Bu yazıda kronik stresin belirtilerini ve başa çıkma stratejilerini ele alıyoruz.",
      body: `Kronik stres, haftalar, aylar hatta yıllar boyunca süren, belirgin bir sonlanma noktası olmayan strestir. İş yoğunluğu, maddi kaygılar, ilişki sorunları, sağlık problemleri ya da belirsizlikler kronik stresin başlıca kaynaklarıdır. Bedensel ve psikolojik belirtileri genellikle sinsice ilerler.

Kronik stresin bedensel belirtileri arasında sürekli yorgunluk, kas ağrıları, baş ağrıları, uyku bozuklukları, sindirim sorunları ve sık hastalanma sayılabilir. Psikolojik belirtiler ise sinirlilik, motivasyon kaybı, dikkat dağınıklığı, kaygı ve umutsuzluk hisleridir. Bu belirtiler tek başına bir hastalığa işaret etmese de yaşam kalitesini belirgin biçimde düşürür.

Kronik stresle baş etmek için öncelikle stresin kaynağını tanımak önemlidir. Bazı durumlarda yaşam koşullarını değiştirmek (iş değişikliği, ilişkilerde sınır koyma, yükü azaltma) gerekirken, bazı durumlarda koşulları değiştirmek mümkün olmayabilir. Bu durumda stresle ilişki biçimimizi gözden geçirmek devreye girer.

Düzenli egzersiz, uyku hijyeni, nefes egzersizleri, farkındalık meditasyonu ve sosyal destek kronik stresin etkilerini azaltmada kanıtlanmış yöntemlerdir. Ancak bu yöntemler yeterli olmadığında, profesyonel destek almak önemlidir. Terapi, stresin altında yatan düşünce kalıplarını, bedensel tepkileri ve davranış örüntülerini birlikte ele alır.`,
      category: "Stres Yönetimi",
      author: "Dr. Psk. Dan. Elif Kaya",
      published_at: "2026-03-20",
      read_minutes: 6,
      cover_image: "/images/blog/stres.jpg",
      cover_alt: "Göl kenarındaki ahşap iskelede yalnız oturan kişi, doğa ve sükûnet",
    },
    {
      id: "blog-6",
      slug: "yas-sureci-ve-saglikli-yas",
      title: "Yas Süreci ve Sağlıklı Yas",
      excerpt:
        "Yas, sevdiğimiz birini kaybettiğimizde yaşadığımız doğal bir süreçtir. Bu yazıda yasın aşamalarını ve sağlıklı yas tutmanın yollarını ele alıyoruz.",
      body: `Yas, sevilen birinin kaybı karşısında yaşanan derin ve kişisel bir süreçtir. Her bireyin yası farklı biçimlerde deneyimlenir. Yaygın olarak bilinen beş aşama (inkâr, öfke, pazarlık, depresyon, kabul) herkes için aynı sırayla ve aynı yoğunlukta yaşanmaz. Önemli olan, yasın kendine özgü biçimine saygı göstermektir.

Yas sürecinde dalgalanmalar normaldir. Bir gün daha iyi hissedip ertesi gün yeniden yoğun bir hüzün yaşamak, sürecin doğal bir parçasıdır. Bu dalgalanmalar ilerleme kaydedilmediği anlamına gelmez; yas, doğrusal bir yol değil, kendi içinde salınımları olan bir süreçtir.

Sağlıklı yas, duyguları bastırmak ya da hızla "geçmek" değildir. Aksine, kaybedilen kişiye dair anıları, duyguları ve düşünceleri yavaş yavaş işlemek, gerektiğinde destek almak ve günlük yaşamda küçük adımlarla dengeyi yeniden kurmaya çalışmaktır.

Sosyal destek yas sürecinde kritik öneme sahiptir. Yalnız kalmak bazen gerekli olsa da, uzun süreli izolasyon yası zorlaştırabilir. Bir terapistle konuşmak, duyguları düzenlemek ve kayıp sonrası yaşamı yeniden anlamlandırmak için güvenli bir alan sağlar.`,
      category: "Travma ve Yas",
      author: "Dr. Psk. Dan. Elif Kaya",
      published_at: "2026-03-08",
      read_minutes: 5,
      cover_image: "/images/blog/yas.jpg",
      cover_alt: "Şeffaf vazoda tek bir solmuş pembe gül, sıcak ışık ve gölge",
    },
    {
      id: "blog-7",
      slug: "panik-atakla-basa-cikma",
      title: "Panik Atakla Başa Çıkma Stratejileri",
      excerpt:
        "Panik atak, bedenin yoğun bir alarm durumuna geçmesidir. Bu yazıda panik atağı tanıma ve yönetme stratejilerini paylaşıyoruz.",
      body: `Panik atak, aniden ortaya çıkan yoğun bir korku ve bedensel uyarılma dalgasıdır. Kalp çarpıntısı, nefes darlığı, göğüste sıkışma hissi, terleme, baş dönmesi, ellerde uyuşma ve "kontrolü kaybetme" ya da "ölüyorum" düşünceleri sık yaşanan belirtiler arasındadır. Bu belirtiler oldukça korkutucu olabilir.

Öncelikle bilmek önemlidir: panik atak yaşamı tehdit eden bir durum değildir. Yoğun ve rahatsız edici olmasına rağmen, kısa sürelidir ve beden üzerinde kalıcı bir hasar bırakmaz. Bu bilgi, atak sırasında zihni sakinleştirmek için önemli bir başlangıç noktasıdır.

Atak sırasında kullanılabilecek pratik teknikler vardır. 4-7-8 nefes tekniği (dört saniye nefes al, yedi saniye tut, sekiz saniye yavaşça ver), 5-4-3-2-1 duyusal farkındalık (beş şey gör, dört şey dokun, üç şey duy, iki şey kokla, bir şey tat), ayakların yere sağlam basması ve çevrenin fark edilmesi gibi teknikler bedeni sakinleşme moduna geçirir.

Atak sonrasında, bir sonraki atağın geleceği korkusu yaygındır. Bu korku, ataklardan kaçınma davranışına (kalabalık ortamlardan uzak durma, yalnız kalmaktan kaçınma) dönüşebilir. Bu döngüyü kırmak için profesyonel destek önemlidir. Bilişsel davranışçı terapi ve maruz bırakma temelli yaklaşımlar panik atakların yönetiminde güçlü kanıtlara sahiptir.`,
      category: "Kaygı",
      author: "Dr. Psk. Dan. Elif Kaya",
      published_at: "2026-02-22",
      read_minutes: 5,
    },
    {
      id: "blog-8",
      slug: "ergenlerle-iletisim",
      title: "Ergenlerle İletişim: Ebeveynler İçin Bir Rehber",
      excerpt:
        "Ergenlik döneminde ebeveyn-çocuk iletişimi sıklıkla zorlaşır. Bu yazı, bu dönemde sağlıklı iletişimi destekleyen yaklaşımları ele alıyor.",
      body: `Ergenlik, hem gençler hem de ebeveynler için pek çok duygusal ve ilişkisel değişimi beraberinde getirir. Gençler, kimliklerini keşfetme, akranlarıyla bağ kurma ve giderek artan bir özerklik ihtiyacı içindedir. Bu süreçte ebeveynlerle yaşanan çatışmalar çoğu zaman doğal gelişim sürecinin bir parçasıdır.

Ergenlerle sağlıklı iletişim kurmanın temel ilkelerinden biri, aktif dinlemedir. Gençlerin söylediklerini hemen yargılamadan, çözüm önermeden ya da küçümsemeden dinlemek, kendilerini ifade etmeleri için güvenli bir alan yaratır. "Seni anlıyorum, bunu söylemen önemli" gibi ifadeler duyulduğunu hissettirir.

Sınır koyma bu dönemde de önemlidir. Ancak sınırlar, esneklik ve netlik dengesinde kurulmalıdır. "Bu kuralları neden koyduğumuzu anlatayım" yaklaşımı, "Bunu yapacaksın, başka seçenek yok" yaklaşımından daha yapıcı sonuçlar verir. Gençler, kendilerine neden açıklama yapılan sınırlara daha kolay uyum sağlar.

Ebeveynlerin de kendi duygularını tanıması önemlidir. Ergenlik dönemi ebeveynler için de sabır, esneklik ve zaman zaman hayal kırıklığı gerektirir. Bir ebeveynin kendi stresini, kaygısını ya da öfkesini düzenleyebilmesi, çocuğuyla sağlıklı ilişki kurabilmesinin temelidir. Gerektiğinde bir terapistle konuşmak hem ebeveyne hem de aile sistemine destek sağlar.`,
      category: "İlişkiler",
      author: "Dr. Psk. Dan. Elif Kaya",
      published_at: "2026-02-10",
      read_minutes: 6,
    },
    {
      id: "blog-9",
      slug: "terapist-secimi",
      title: "Doğru Terapisti Seçmek: Nelere Dikkat Etmeli?",
      excerpt:
        "Terapist seçimi, terapi sürecinin en önemli adımlarından biridir. Bu yazıda doğru terapisti seçerken dikkat edilecek kriterleri ele alıyoruz.",
      body: `Terapist seçimi, terapi sürecinin etkinliğini doğrudan etkileyen bir karardır. İyi bir terapist ile kurulan güvenli ilişki, iyileşmenin en güçlü yordayıcılarından biridir. Bu nedenle doğru terapisti seçmek aceleye getirilmemesi gereken bir süreçtir.

Öncelikle terapistin eğitim ve yetkinliği önemlidir. Klinik psikolog unvanı, lisansüstü düzeyde psikoloji eğitimi ve süpervizyon almış bir uzmanlığı ifade eder. Terapi ekolü (bilişsel davranışçı, şema terapi, psikodinamik, EMDR vb.) konusunda bilgi sahibi olmak, sizin için uygun yaklaşımı seçmenize yardımcı olur.

İlk görüşme, terapistle "uyum" hakkında önemli bilgiler verir. Kendinizi rahat hissediyor musunuz? Terapist sizi dinliyor mu, yargılamadan konuşma alanı açıyor mu? Sorularınızı yanıtlıyor mu? Sürecin nasıl ilerleyeceğini açıklıyor mu? Bu soruların yanıtları, çalışma ilişkisinin sağlıklı olup olmadığına dair ipuçları verir.

Etik çerçeve de seçimde belirleyici bir kriterdir. Gizlilik ilkesi, sınır netliği, mesleki tutarlılık, danışan haklarına saygı bir terapistin vazgeçilmez özelliklerindendir. İlk görüşmede bu konularda sormak, hem bilgi edinmek hem de terapistin bu konulardaki tutumunu gözlemlemek için değerlidir.

Unutulmamalıdır: terapist seçimi kişisel bir karardır ve yanlış bir seçim yapmış olmak her şeyin sonu değildir. İlk birkaç seanstan sonra uyum sağlanamazsa başka bir terapistle çalışmak mümkündür. Önemli olan, sizin için doğru desteği bulana kadar arayışı sürdürmektir.`,
      category: "Terapi Süreci",
      author: "Dr. Psk. Dan. Elif Kaya",
      published_at: "2026-01-28",
      read_minutes: 5,
    },
  ];
}
