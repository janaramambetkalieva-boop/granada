export type Locale = 'ru' | 'en' | 'de' | 'tr';

export type PageRoute = 'home' | 'rooms' | 'services' | 'reviews' | 'contacts';

export interface HotelInfo {
  name: string;
  coordinates: {lat: number; lng: number};
  address: Record<Locale, string>;
  phone: string;
  reservationLine: string;
  whatsappDigits: string;
  email: string;
  totalRooms: number;
  pierAreaSqm: number;
  checkIn: string;
  checkOut: string;
  aytDistanceKm: number;
  gzpDistanceKm: number;
}

export const HOTEL_INFO: HotelInfo = {
  name: 'Granada Luxury Okurcalar',
  coordinates: {lat: 36.6488943, lng: 31.6892511},
  address: {
    ru: 'Alparslan Türkeş Blv., Alara Turizm Merkezi, 07415 Okurcalar, Аланья / Анталья, Турция',
    en: 'Alparslan Türkeş Blv., Alara Turizm Merkezi, 07415 Okurcalar, Alanya / Antalya, Turkey',
    de: 'Alparslan Türkeş Blv., Alara Turizm Merkezi, 07415 Okurcalar, Alanya / Antalya, Türkei',
    tr: 'Alparslan Türkeş Blv., Alara Turizm Merkezi, 07415 Okurcalar, Alanya / Antalya, Türkiye',
  },
  phone: '+90 242 510 07 07',
  reservationLine: '+90 444 25 07',
  whatsappDigits: '902425100707',
  email: 'okurcalarinfo@granada.com.tr',
  totalRooms: 598,
  pierAreaSqm: 6500,
  checkIn: '14:00',
  checkOut: '12:00',
  aytDistanceKm: 95,
  gzpDistanceKm: 75,
};

export const RESORT_IMAGES = {
  hero: '/src/assets/images/granada_okurcalar_real_hero.jpg',
  pier: '/src/assets/images/granada_pier_beach_1796555808041.jpg',
  standardRoom: '/src/assets/images/granada_standard_room_1796555808510.jpg',
  familyDuplex: '/src/assets/images/granada_deluxe_family_1796555808550.jpg',
  jacuzziSuite: '/src/assets/images/granada_jacuzzi_suite_1796555808584.jpg',
  spaHammam: '/src/assets/images/granada_spa_hammam_1796555809429.jpg',
} as const;

export type RoomCategory = 'standard' | 'family' | 'suite';

export interface RoomType {
  id: string;
  category: RoomCategory;
  areaSqm: number;
  maxAdults: number;
  maxChildren: number;
  pricePerNightEur: number;
  image: string;
  name: Record<Locale, string>;
  view: Record<Locale, string>;
  beds: Record<Locale, string>;
  description: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
}

export const ROOM_TYPES: RoomType[] = [
  {
    id: 'standard-land',
    category: 'standard',
    areaSqm: 36,
    maxAdults: 3,
    maxChildren: 1,
    pricePerNightEur: 185,
    image: RESORT_IMAGES.standardRoom,
    name: {
      ru: 'Standard Room',
      en: 'Standard Room',
      de: 'Standardzimmer',
      tr: 'Standart Oda',
    },
    view: {
      ru: 'Вид на сад или бассейн',
      en: 'Land or Pool View',
      de: 'Land- oder Poolblick',
      tr: 'Kara veya Havuz Manzaralı',
    },
    beds: {
      ru: '1 двуспальная + 1 односпальная + софа',
      en: '1 Double + 1 Single + Sofa Bed',
      de: '1 Doppelbett + 1 Einzelbett + Schlafsofa',
      tr: '1 Çift Kişilik + 1 Tek Kişilik + Kanepe',
    },
    description: {
      ru: 'Элегантный номер площадью 36 м² с отделкой из натурального ореха и травертина, просторным балконом и круглосуточным сервисом Ultra All-Inclusive.',
      en: 'Refined 36 m² guest room finished in warm walnut and Anatolian travertine, complete with a private balcony and 24-hour Ultra All-Inclusive privileges.',
      de: 'Elegantes 36 m² großes Zimmer mit Walnussholz und Travertin, privatem Balkon und 24-Stunden-Ultra-All-Inclusive-Service.',
      tr: 'Ceviz ağacı ve traverten detaylarla dekore edilmiş 36 m² zarif oda; özel balkon ve 24 saat Ultra Her Şey Dahil ayrıcalıkları sunar.',
    },
    highlights: {
      ru: ['Балкон', 'Мини-бар (ежедневно)', 'Чай/кофе', 'Wi-Fi'],
      en: ['Private Balcony', 'Daily Minibar', 'Tea & Espresso', 'High-Speed Wi-Fi'],
      de: ['Balkon', 'Tägliche Minibar', 'Tee & Kaffee', 'Highspeed-WLAN'],
      tr: ['Özel Balkon', 'Günlük Minibar', 'Çay & Kahve Seti', 'Yüksek Hızlı Wi-Fi'],
    },
  },
  {
    id: 'standard-sea',
    category: 'standard',
    areaSqm: 36,
    maxAdults: 3,
    maxChildren: 1,
    pricePerNightEur: 215,
    image: RESORT_IMAGES.standardRoom,
    name: {
      ru: 'Standard Sea View',
      en: 'Standard Sea View',
      de: 'Standardzimmer Meerblick',
      tr: 'Standart Deniz Manzaralı Oda',
    },
    view: {
      ru: 'Прямой вид на Средиземное море',
      en: 'Direct Mediterranean Sea View',
      de: 'Direkter Mittelmeerblick',
      tr: 'Doğrudan Akdeniz Manzarası',
    },
    beds: {
      ru: '1 двуспальная + 1 односпальная + софа',
      en: '1 Double + 1 Single + Sofa Bed',
      de: '1 Doppelbett + 1 Einzelbett + Schlafsofa',
      tr: '1 Çift Kişilik + 1 Tek Kişilik + Kanepe',
    },
    description: {
      ru: 'Панорамные окна от пола до потолка выходят на залив Окурджалар и знаменитый пирс длиной 6 500 м². Идеально для рассветов над морем.',
      en: 'Floor-to-ceiling glazing opens onto Okurcalar Bay and the resort’s signature 6,500 m² Mediterranean pier, framed for coastal sunrises.',
      de: 'Bodentiefe Fenster mit Blick auf die Bucht von Okurcalar und den 6.500 m² großen Steg am Mittelmeer.',
      tr: 'Okurcalar Koyu’na ve tesisin simgesi olan 6.500 m²’lik iskeleye bakan boydan boya cam cepheli, gün doğumu manzaralı oda.',
    },
    highlights: {
      ru: ['Панорама моря', 'Французский балкон', 'Тропический душ', 'Сейф'],
      en: ['Sea Panorama', 'Furnished Balcony', 'Rain Shower', 'Digital Safe'],
      de: ['Meerpanorama', 'Möblierter Balkon', 'Regendusche', 'Safe'],
      tr: ['Deniz Panoraması', 'Mobilyalı Balkon', 'Yağmur Duşu', 'Dijital Kasa'],
    },
  },
  {
    id: 'family-duplex',
    category: 'family',
    areaSqm: 72,
    maxAdults: 4,
    maxChildren: 2,
    pricePerNightEur: 340,
    image: RESORT_IMAGES.familyDuplex,
    name: {
      ru: 'Family Duplex Suite',
      en: 'Family Duplex Suite',
      de: 'Familien-Duplex-Suite',
      tr: 'Aile Dubleks Süit',
    },
    view: {
      ru: 'Панорама побережья и бассейна',
      en: 'Coastline & Lagoon Pool View',
      de: 'Küsten- & Poolblick',
      tr: 'Sahil ve Havuz Manzarası',
    },
    beds: {
      ru: '2 уровня · 1 King + 2 Twin + гостиная',
      en: '2 Levels · 1 King + 2 Twins + Lounge',
      de: '2 Ebenen · 1 King + 2 Twin + Wohnbereich',
      tr: '2 Katlı · 1 King + 2 Tek Kişilik + Oturma Alanı',
    },
    description: {
      ru: 'Двухуровневые семейные апартаменты (65–75 м²) с дубовой лестницей, двумя изолированными спальнями, двумя ванными комнатами и просторной террасой.',
      en: 'Two-level family residence spanning 65–75 m² with an oak staircase, two private bedrooms, dual bathrooms, and a sunlit coastal terrace.',
      de: 'Zweistöckige Familienresidenz (65–75 m²) mit Eichentreppe, zwei Schlafzimmern, zwei Bädern und Sonnenterrasse.',
      tr: '65–75 m² büyüklüğünde iki katlı aile rezidansı; meşe merdiven, iki ayrı yatak odası, çift banyo ve güneşli sahil terası.',
    },
    highlights: {
      ru: ['2 ванные комнаты', '2 Smart TV', 'Детские халаты', 'Терраса'],
      en: ['2 Bathrooms', 'Dual Smart TVs', 'Kids Amenities', 'Private Terrace'],
      de: ['2 Badezimmer', '2 Smart-TVs', 'Kinderausstattung', 'Terrasse'],
      tr: ['2 Banyo', 'Çift Smart TV', 'Çocuk Bornoz & Seti', 'Özel Teras'],
    },
  },
  {
    id: 'deluxe-family',
    category: 'family',
    areaSqm: 52,
    maxAdults: 4,
    maxChildren: 1,
    pricePerNightEur: 295,
    image: RESORT_IMAGES.familyDuplex,
    name: {
      ru: 'Family Deluxe Sea View',
      en: 'Family Deluxe Sea View',
      de: 'Familien-Deluxe Meerblick',
      tr: 'Aile Deluxe Deniz Manzaralı',
    },
    view: {
      ru: 'Фронтальный вид на море',
      en: 'Front Mediterranean View',
      de: 'Frontaler Meerblick',
      tr: 'Cepheden Akdeniz Manzarası',
    },
    beds: {
      ru: '2 смежные спальни · 1 King + 2 Twin',
      en: '2 Connecting Bedrooms · 1 King + 2 Twins',
      de: '2 verbundene Schlafzimmer · 1 King + 2 Twin',
      tr: '2 Bağlantılı Yatak Odası · 1 King + 2 Twin',
    },
    description: {
      ru: 'Две смежные комнаты на верхних этажах главного дворца с увеличенным балконом и прямым видом на закат в Аланье.',
      en: 'Two interconnecting bedrooms on the upper palace floors featuring an extended sunset balcony overlooking the Alanya coastline.',
      de: 'Zwei verbundene Schlafzimmer in den oberen Etagen mit großzügigem Balkon und Blick auf die Küste von Alanya.',
      tr: 'Ana saray binasının üst katlarında yer alan, Alanya kıyı şeridine ve gün batımına bakan geniş balkonlu iki bağlantılı yatak odası.',
    },
    highlights: {
      ru: ['Межкомнатная дверь', 'Верхний этаж', 'Кофемашина Nespresso', 'VIP-приветствие'],
      en: ['Connecting Door', 'Upper Floor', 'Espresso Machine', 'VIP Welcome'],
      de: ['Verbindungstür', 'Obere Etage', 'Espressomaschine', 'VIP-Empfang'],
      tr: ['Ara Kapılı', 'Üst Kat', 'Espresso Makinesi', 'VIP Karşılama'],
    },
  },
  {
    id: 'jacuzzi-suite',
    category: 'suite',
    areaSqm: 68,
    maxAdults: 2,
    maxChildren: 1,
    pricePerNightEur: 410,
    image: RESORT_IMAGES.jacuzziSuite,
    name: {
      ru: 'Jacuzzi Deluxe Suite',
      en: 'Jacuzzi Deluxe Suite',
      de: 'Jacuzzi Deluxe Suite',
      tr: 'Jakuzili Deluxe Süit',
    },
    view: {
      ru: 'Панорама моря · Терраса с джакузи',
      en: 'Sea Panorama · Terrace Jacuzzi',
      de: 'Meerpanorama · Terrassen-Jacuzzi',
      tr: 'Deniz Panoraması · Terasta Jakuzi',
    },
    beds: {
      ru: '1 King Size + лаунж-зона',
      en: '1 King Bed + Lounge Terrace',
      de: '1 King-Size-Bett + Lounge-Terrasse',
      tr: '1 King Size Yatak + Dinlenme Terası',
    },
    description: {
      ru: 'Фирменный люкс для пар с собственной открытой гидромассажной ванной на травертиновой террасе, шезлонгами и вечерней подготовкой номера.',
      en: 'Signature couples suite featuring an open-air hydro-massage jacuzzi on a private travertine terrace, sun loungers, and evening turndown.',
      de: 'Exklusive Suite für Paare mit eigenem Whirlpool auf der Travertin-Terrasse, Sonnenliegen und abendlichem Turndown-Service.',
      tr: 'Özel traverten terasında açık hava jakuzisi, şezlonglar ve akşam turndown servisi bulunan çiftlere özel imza süit.',
    },
    highlights: {
      ru: ['Джакузи на террасе', 'Игристое по прибытии', 'Приоритет в À La Carte', 'Халаты'],
      en: ['Terrace Jacuzzi', 'Sparkling Wine Arrival', 'À La Carte Priority', 'Plush Robes'],
      de: ['Terrassen-Whirlpool', 'Sekt zur Begrüßung', 'À-la-carte-Priorität', 'Bademäntel'],
      tr: ['Terasta Jakuzi', 'Girişte Köpüklü Şarap', 'À La Carte Önceliği', 'Bornoz Seti'],
    },
  },
  {
    id: 'king-suite',
    category: 'suite',
    areaSqm: 110,
    maxAdults: 4,
    maxChildren: 2,
    pricePerNightEur: 640,
    image: RESORT_IMAGES.jacuzziSuite,
    name: {
      ru: 'King & Princess Suite',
      en: 'King & Princess Suite',
      de: 'King & Princess Suite',
      tr: 'King & Princess Süit',
    },
    view: {
      ru: 'Панорамная терраса 270° на море',
      en: '270° Panoramic Sea Terrace',
      de: '270° Panorama-Meerterrasse',
      tr: '270° Panoramik Deniz Terası',
    },
    beds: {
      ru: '2 спальни + представительская гостиная',
      en: '2 Bedrooms + Executive Salon',
      de: '2 Schlafzimmer + Executive-Salon',
      tr: '2 Yatak Odası + Executive Salon',
    },
    description: {
      ru: 'Флагманские покои площадью 110 м² с отдельной гостиной, гидромассажной террасой и включённым VIP-павильоном на морском пирсе.',
      en: 'Flagship 110 m² palace suite with a formal salon, private hydro-spa terrace, and complimentary VIP gazebo on the overwater pier.',
      de: 'Flaggschiff-Suite auf 110 m² mit separatem Salon, Hydro-Spa-Terrasse und inkludiertem VIP-Pavillon auf dem Steg.',
      tr: '110 m² genişliğinde özel salon, hidro-spa terası ve iskelede ücretsiz VIP pavilyon ayrıcalığı sunan amiral gemisi saray süiti.',
    },
    highlights: {
      ru: ['VIP-павильон на пирсе', 'Личный батлер', 'Трансфер (от 7 ночей)', 'Меню подушек'],
      en: ['VIP Pier Gazebo', 'Dedicated Butler', 'Airport Transfer (7+ Nights)', 'Pillow Menu'],
      de: ['VIP-Stegpavillon', 'Persönlicher Butler', 'Transfer (ab 7 Nächten)', 'Kissenmenü'],
      tr: ['İskelede VIP Pavilyon', 'Özel Butler', 'Transfer (7+ Gece)', 'Yastık Menüsü'],
    },
  },
];

export interface ServiceItem {
  number: string;
  image?: string;
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  description: Record<Locale, string>;
  details: Record<Locale, string>;
}

export const RESORT_SERVICES: ServiceItem[] = [
  {
    number: '01',
    image: RESORT_IMAGES.pier,
    title: {
      ru: 'Морской пирс 6 500 м² и приватный пляж',
      en: '6,500 m² Overwater Pier & Private Beach',
      de: '6.500 m² Seesteg & Privatstrand',
      tr: '6.500 m² Deniz İskelesi ve Özel Plaj',
    },
    subtitle: {
      ru: 'Голубой флаг · VIP-павильоны · Pier Bar',
      en: 'Blue Flag Coast · VIP Gazebos · Pier Bar',
      de: 'Blaue Flagge · VIP-Pavillons · Pier Bar',
      tr: 'Mavi Bayraklı Kıyı · VIP Pavilyonlar · Pier Bar',
    },
    description: {
      ru: 'Визитная карточка отеля — гигантский пирс над бирюзовыми водами Средиземного моря с шезлонгами, рестораном у воды и приватными беседками-газебо с персональным обслуживанием.',
      en: 'The resort’s architectural signature: an expansive multi-zone wooden pier stretching over clear Mediterranean waters with sun decks, waterfront dining, and butler-serviced VIP gazebos.',
      de: 'Das Wahrzeichen des Resorts: ein weitläufiger Holzsteg über dem türkisfarbenen Mittelmeer mit Sonnenliegen, Pier-Restaurant und privaten VIP-Pavillons mit Butlerservice.',
      tr: 'Tesisin mimari simgesi: Akdeniz’in turkuaz suları üzerine uzanan 6.500 m² ahşap iskele, güneşlenme terasları, iskele restoranı ve özel servisli VIP pavilyonlar.',
    },
    details: {
      ru: '08:00 – 23:00 · Бесплатные полотенца и шезлонги · Бронирование VIP-газебо',
      en: '08:00 – 23:00 · Complimentary loungers & towels · VIP Gazebo reservations',
      de: '08:00 – 23:00 · Kostenlose Liegen & Handtücher · VIP-Pavillon-Reservierung',
      tr: '08:00 – 23:00 · Ücretsiz şezlong ve plaj havlusu · VIP Pavilyon rezervasyonu',
    },
  },
  {
    number: '02',
    image: RESORT_IMAGES.spaHammam,
    title: {
      ru: 'Османский хаммам и Spa Sanctuary',
      en: 'Ottoman Hammam & Spa Sanctuary',
      de: 'Osmanisches Hamam & Spa-Refugium',
      tr: 'Osmanlı Hamamı ve Spa Merkezi',
    },
    subtitle: {
      ru: 'Мраморный хаммам · Сауна · Ледяная комната · Крытый бассейн',
      en: 'Marble Hammam · Sauna · Ice Room · Heated Indoor Pool',
      de: 'Marmor-Hamam · Sauna · Eisraum · Beheiztes Hallenbad',
      tr: 'Mermer Hamam · Sauna · Buz Odası · Isıtmalı Kapalı Havuz',
    },
    description: {
      ru: 'Традиционный турецкий хаммам из белого мрамора Мармара, паровая баня, финская сауна, ледяная комната, подогреваемый крытый бассейн и авторские ритуалы балийского массажа.',
      en: 'A serene wellness wing housing a carved Marmara-marble Turkish bath, steam room, Finnish sauna, snow/ice chamber, heated indoor pool, and bespoke massage therapies.',
      de: 'Ruhiger Wellnessbereich mit traditionellem Marmara-Marmor-Hamam, Dampfbad, finnischer Sauna, Eisraum, beheiztem Innenpool und individuellen Massagen.',
      tr: 'Marmara mermerinden geleneksel Türk hamamı, buhar odası, Fin saunası, buz odası, ısıtmalı kapalı havuz ve özel masaj terapileri sunan huzurlu spa alanı.',
    },
    details: {
      ru: 'Хаммам и сауна включены в Ultra All-Inclusive · Spa-ритуалы по записи',
      en: 'Hammam & sauna included in UAI · Private treatments by appointment',
      de: 'Hamam & Sauna im UAI inklusive · Anwendungen nach Terminvereinbarung',
      tr: 'Hamam ve sauna Ultra Her Şey Dahil kapsamındadır · Özel bakımlar randevu ile',
    },
  },
  {
    number: '03',
    title: {
      ru: 'Гастрономия Ultra All-Inclusive и À La Carte',
      en: 'Ultra All-Inclusive Dining & À La Carte',
      de: 'Ultra-All-Inclusive-Kulinarik & À-la-carte',
      tr: 'Ultra Her Şey Dahil Gastronomi & À La Carte',
    },
    subtitle: {
      ru: 'Главный ресторан · Средиземноморский · Азиатский · Мексиканский · Рыбный',
      en: 'Main Buffet · Mediterranean · Asian · Mexican · Seafood',
      de: 'Hauptrestaurant · Mediterran · Asiatisch · Mexikanisch · Fisch',
      tr: 'Ana Açık Büfe · Akdeniz · Asya · Meksika · Deniz Ürünleri',
    },
    description: {
      ru: 'Круглосуточная концепция Ultra All-Inclusive: открытый буфет со свежими морепродуктами, тематические рестораны À La Carte, кондитерская, снэк-бары у моря и напитки премиум-класса 24/7.',
      en: 'Round-the-clock Ultra All-Inclusive dining featuring lavish open-buffet spreads, four themed À La Carte venues, an artisanal patisserie, and 24-hour lobby and pier bars.',
      de: '24-Stunden-Ultra-All-Inclusive mit reichhaltigem Buffet, vier Themen-À-la-carte-Restaurants, Patisserie sowie durchgehend geöffneten Bars.',
      tr: 'Günün 24 saati Ultra Her Şey Dahil lezzetler: zengin açık büfe, dört temalı À La Carte restoran, pastane ve kesintisiz lobi & iskele barları.',
    },
    details: {
      ru: 'Диетическое и детское меню · Премиальные импортные напитки',
      en: 'Dedicated kids & wellness menus · Imported spirits included',
      de: 'Kinder- & Diätmenüs · Ausgewählte Importgetränke inklusive',
      tr: 'Çocuk ve diyet büfesi · Seçkin yerli ve yabancı içecekler dahil',
    },
  },
  {
    number: '04',
    title: {
      ru: 'Бассейны, аквапарк и официанты на роликах',
      en: 'Lagoon Pools, Aquapark & Roller-Skating Service',
      de: 'Lagunenpools, Aquapark & Rollschuh-Service',
      tr: 'Havuzlar, Aquapark ve Patenli İkram Servisi',
    },
    subtitle: {
      ru: 'Открытые лагуны · Водные горки · Фирменный сервис у бассейна',
      en: 'Outdoor Lagoons · Waterslides · Signature Poolside Hospitality',
      de: 'Außenlagunen · Wasserrutschen · Signature-Poolservice',
      tr: 'Açık Havuzlar · Su Kaydırakları · Havuz Başı Özel Servis',
    },
    description: {
      ru: 'Просторные бассейны с морской и пресной водой, водные горки для взрослых и детей, а также знаменитая традиция Granada Luxury — быстрая подача охлаждённых коктейлей официантами на роликах.',
      en: 'Expansive outdoor pools and family waterslides paired with Granada Luxury’s celebrated hospitality touch: chilled cocktails delivered poolside by roller-skating staff.',
      de: 'Weitläufige Außenpools und Wasserrutschen kombiniert mit dem bekannten Granada-Detail: gekühlte Drinks direkt am Pool auf Rollschuhen serviert.',
      tr: 'Geniş açık yüzme havuzları ve su kaydıraklarına ek olarak Granada Luxury geleneği: patenli garsonlar tarafından şezlongunuza sunulan soğuk içecekler.',
    },
    details: {
      ru: 'Зоны релакса 16+ · Водные горки по расписанию · Анимация у бассейна',
      en: 'Quiet relaxation decks · Scheduled waterslide hours · Poolside activities',
      de: 'Ruhezonen · Feste Rutschenzeiten · Tagesanimation am Pool',
      tr: 'Dinlenme alanları · Belirli saatlerde aquapark · Gün boyu havuz etkinlikleri',
    },
  },
  {
    number: '05',
    title: {
      ru: 'Детский клуб Mini Club (4–12 лет)',
      en: 'Mini Club & Family Entertainment (Ages 4–12)',
      de: 'Mini-Club & Familienprogramm (4–12 Jahre)',
      tr: 'Mini Kulüp ve Aile Eğlencesi (4–12 Yaş)',
    },
    subtitle: {
      ru: 'Игровые мастерские · Мини-диско · Детский буфет · Няня',
      en: 'Creative Workshops · Mini-Disco · Kids Buffet · Baby Care',
      de: 'Kreativ-Workshops · Mini-Disco · Kinderbuffet · Babyecke',
      tr: 'Yaratıcı Atölyeler · Mini Disko · Çocuk Büfesi · Bebek Bakımı',
    },
    description: {
      ru: 'Профессиональная команда аниматоров на русском, английском и немецком языках, безопасный детский бассейн, игровая площадка, вечернее мини-диско и зона приготовления детского питания.',
      en: 'Multilingual supervised kids club, shaded children’s splash pools, creative ateliers, nightly mini-disco, and dedicated baby-care stations in the main restaurant.',
      de: 'Mehrsprachige Kinderbetreuung, flache Kinderpools, Spielplatz, abendliche Mini-Disco und spezielle Baby-Ausstattung im Hauptrestaurant.',
      tr: 'Çok dilli animasyon ekibi, gölgeli çocuk havuzları, oyun alanları, her akşam mini disko ve ana restoranda bebek maması hazırlama köşesi.',
    },
    details: {
      ru: '10:00 – 22:30 · Аренда колясок по запросу',
      en: '10:00 – 22:30 · Stroller rental on request',
      de: '10:00 – 22:30 · Kinderwagenverleih auf Anfrage',
      tr: '10:00 – 22:30 · Talep üzerine bebek arabası hizmeti',
    },
  },
  {
    number: '06',
    title: {
      ru: 'VIP-трансфер, консьерж и мероприятия',
      en: 'Private Transfers, Concierge & Events',
      de: 'Privattransfer, Concierge & Veranstaltungen',
      tr: 'VIP Transfer, Concierge ve Etkinlikler',
    },
    subtitle: {
      ru: 'Анталья AYT (95 км) · Газипаша GZP (75 км) · Конференц-залы',
      en: 'Antalya AYT (95 km) · Gazipaşa GZP (75 km) · Conference Halls',
      de: 'Antalya AYT (95 km) · Gazipaşa GZP (75 km) · Konferenzräume',
      tr: 'Antalya AYT (95 km) · Gazipaşa GZP (75 km) · Toplantı Salonları',
    },
    description: {
      ru: 'Индивидуальный трансфер на автомобилях Mercedes-Benz из аэропортов Антальи и Газипаши, круглосуточный консьерж-сервис, организация свадеб на пирсе и деловых конференций.',
      en: 'Chauffeured Mercedes-Benz transfers from Antalya and Gazipaşa airports, 24/7 multilingual concierge desk, overwater pier weddings, and equipped banquet halls.',
      de: 'Privatchauffeur-Transfer von den Flughäfen Antalya und Gazipaşa, 24/7-Concierge, Hochzeiten auf dem Steg sowie moderne Tagungsräume.',
      tr: 'Antalya ve Gazipaşa havalimanlarından özel Mercedes-Benz transferleri, 7/24 çok dilli concierge hizmeti, iskele düğünleri ve tam donanımlı kongre salonları.',
    },
    details: {
      ru: 'Бесплатная парковка · Зарядка электромобилей · Фотостудия',
      en: 'Valet & self-parking · EV charging · On-site photography',
      de: 'Parkservice · E-Ladestation · Fotostudio im Haus',
      tr: 'Vale ve otopark · Elektrikli araç şarj istasyonu · Otel fotoğrafçısı',
    },
  },
];
