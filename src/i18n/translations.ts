import {Locale} from '../data/hotelData';

export interface TranslationSchema {
  nav: {
    home: string;
    rooms: string;
    services: string;
    reviews: string;
    contacts: string;
    bookNow: string;
  };
  hero: {
    locationLine: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    statsRooms: string;
    statsPier: string;
    statsConcept: string;
    statsConceptVal: string;
    statsBeach: string;
    statsBeachVal: string;
  };
  quickBook: {
    checkIn: string;
    checkOut: string;
    adults: string;
    children: string;
    roomType: string;
    anyRoom: string;
    checkAvailability: string;
  };
  weather: {
    title: string;
    location: string;
    feelsLike: string;
    humidity: string;
    wind: string;
    uv: string;
    forecast: string;
    loading: string;
    unavailable: string;
    retry: string;
    sourceLabel: string;
  };
  rooms: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filterAll: string;
    filterStandard: string;
    filterFamily: string;
    filterSuite: string;
    perNight: string;
    bookRoom: string;
    guestsLabel: string;
    sqmUnit: string;
    allRoomsCount: string;
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    exploreAll: string;
  };
  map: {
    eyebrow: string;
    title: string;
    subtitle: string;
    catAttraction: string;
    catBeach: string;
    catRestaurant: string;
    catShopping: string;
    hotelMarkerSubtitle: string;
    loadingPois: string;
    noPois: string;
    distanceKm: string;
    buildRoute: string;
    clearRoute: string;
    routeSummary: string;
    openInGoogleMaps: string;
    ratingReviews: string;
    retrySearch: string;
  };
  reviews: {
    eyebrow: string;
    title: string;
    subtitle: string;
    googleRatingLabel: string;
    basedOnReviews: string;
    filterAll: string;
    filterFive: string;
    filterFourPlus: string;
    liveGoogleBadge: string;
    guestGalleryTitle: string;
    photoAttribution: string;
    leaveReviewTitle: string;
    leaveReviewSubtitle: string;
    yourName: string;
    yourCountry: string;
    yourRating: string;
    yourComment: string;
    submitReview: string;
    reviewSubmitted: string;
    guestImpressionsTitle: string;
    loadingReviews: string;
    noReviewsYet: string;
    viewAllReviews: string;
  };
  contacts: {
    eyebrow: string;
    title: string;
    subtitle: string;
    addressLabel: string;
    phoneLabel: string;
    reservationLabel: string;
    emailLabel: string;
    hoursLabel: string;
    hoursValue: string;
    airportsLabel: string;
    airportsValue: string;
    coordinatesLabel: string;
    whatsappCta: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    emailInputLabel: string;
    phoneInputLabel: string;
    topicLabel: string;
    topics: {
      booking: string;
      gazebo: string;
      spa: string;
      transfer: string;
      feedback: string;
    };
    messageLabel: string;
    messagePlaceholder: string;
    sendButton: string;
    validationError: string;
    successTitle: string;
    successBody: string;
    sendAnother: string;
  };
  bookingModal: {
    title: string;
    subtitle: string;
    selectRoom: string;
    datesAndGuests: string;
    checkInField: string;
    checkOutField: string;
    adultsField: string;
    childrenField: string;
    extrasTitle: string;
    extraTransfer: string;
    extraTransferPrice: string;
    extraGazebo: string;
    extraGazeboPrice: string;
    guestDetails: string;
    fullName: string;
    email: string;
    phone: string;
    notes: string;
    summaryTitle: string;
    nights: string;
    roomTotal: string;
    extrasTotal: string;
    totalEstimate: string;
    confirmBooking: string;
    confirmedTitle: string;
    confirmedRef: string;
    confirmedBody: string;
    sendViaWhatsapp: string;
    close: string;
    validationMsg: string;
    payOnline: string;
    redirecting: string;
    testCardNote: string;
    verifying: string;
    paidTitle: string;
    paidBody: string;
    amountPaid: string;
    emailSent: string;
    emailNotSent: string;
    paymentCancelled: string;
    paymentFailed: string;
    networkError: string;
  };
  /** Messages of the scrolling ticker under the header. */
  ticker: string[];
  whatsapp: {
    buttonLabel: string;
    prefillMessage: string;
  };
  footer: {
    tagline: string;
    rights: string;
    mapsNotice: string;
  };
  quotaBanner: {
    prefix: string;
    linkText: string;
    suffix: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationSchema> = {
  ru: {
    nav: {
      home: 'Отель',
      rooms: 'Номера',
      services: 'Услуги',
      reviews: 'Отзывы',
      contacts: 'Контакты',
      bookNow: 'Забронировать',
    },
    hero: {
      locationLine: 'Okurcalar · Alanya · Mediterranean Coast · 36.6489° N, 31.6893° E',
      title: 'Дворцовый отдых на берегу Средиземного моря',
      subtitle:
        'Пятизвёздочный курорт Ultra All-Inclusive в Окурджаларе: 598 дизайнерских номеров, собственный песчано-галечный пляж, морской пирс площадью 6 500 м² и османский спа-центр.',
      primaryCta: 'Подобрать номер',
      secondaryCta: 'Смотреть карту и локации',
      statsRooms: 'Номеров и люксов',
      statsPier: 'Площадь морского пирса',
      statsConcept: 'Концепция питания',
      statsConceptVal: 'Ultra All-Inclusive 24/7',
      statsBeach: 'Пляжная линия',
      statsBeachVal: '1-я линия · Голубой флаг',
    },
    quickBook: {
      checkIn: 'Заезд',
      checkOut: 'Выезд',
      adults: 'Взрослые',
      children: 'Дети',
      roomType: 'Категория',
      anyRoom: 'Любой номер',
      checkAvailability: 'Забронировать онлайн',
    },
    weather: {
      title: 'Погода в Окурджаларе',
      location: 'Окурджалар, Аланья',
      feelsLike: 'Ощущается',
      humidity: 'Влажность',
      wind: 'Ветер',
      uv: 'УФ-индекс',
      forecast: 'Прогноз на 5 дней',
      loading: 'Обновление прогноза...',
      unavailable: 'Не удалось загрузить погоду',
      retry: 'Обновить',
      sourceLabel: 'Актуальные метеоданные',
    },
    rooms: {
      eyebrow: 'Размещение · 598 номеров',
      title: 'Коллекция номеров и люксов',
      subtitle:
        'От уютных стандартных номеров с видом на залив до двухуровневых семейных резиденций и люксов с джакузи на террасе.',
      filterAll: 'Все номера',
      filterStandard: 'Standard',
      filterFamily: 'Family',
      filterSuite: 'Suites & Jacuzzi',
      perNight: 'за ночь · UAI',
      bookRoom: 'Забронировать номер',
      guestsLabel: 'гостей',
      sqmUnit: 'м²',
      allRoomsCount: '6 категорий в фонде из 598 номеров',
    },
    services: {
      eyebrow: 'Сервис и инфраструктура',
      title: 'Привилегии Ultra All-Inclusive',
      subtitle:
        'Каждая деталь продумана для безмятежного отдыха: круглосуточная гастрономия, 6 500 м² морского пирса, оздоровление в мраморном хаммаме и яркий досуг для всей семьи.',
      exploreAll: 'Все услуги отеля',
    },
    map: {
      eyebrow: 'Локация и точки интереса',
      title: 'Окурджалар и достопримечательности Аланьи',
      subtitle:
        'Изучите расположение отеля на побережье и ближайшие интересные места: исторические памятники, бухты, рестораны и торговые центры с расчётом маршрута.',
      catAttraction: 'Достопримечательности',
      catBeach: 'Пляжи и природа',
      catRestaurant: 'Рестораны и кафе',
      catShopping: 'Шопинг и базары',
      hotelMarkerSubtitle: 'Alparslan Türkeş Blv., Alara Turizm Merkezi, 07415 Okurcalar',
      loadingPois: 'Поиск ближайших мест через Google Places...',
      noPois: 'В этой категории рядом не найдено объектов.',
      distanceKm: 'км от отеля',
      buildRoute: 'Маршрут от отеля',
      clearRoute: 'Скрыть маршрут',
      routeSummary: 'В пути на авто',
      openInGoogleMaps: 'Открыть в Google Картах',
      ratingReviews: 'отзывов',
      retrySearch: 'Повторить поиск',
    },
    reviews: {
      eyebrow: 'Впечатления гостей',
      title: 'Отзывы о Granada Luxury Okurcalar',
      subtitle:
        'Реальные оценки и отзывы путешественников из Google Карт, а также свежие впечатления гостей, остановившихся в нашем курорте.',
      googleRatingLabel: 'Рейтинг в Google',
      basedOnReviews: 'На основе проверенных отзывов',
      filterAll: 'Все отзывы',
      filterFive: 'Только 5 ★',
      filterFourPlus: '4 ★ и выше',
      liveGoogleBadge: 'Google Maps',
      guestGalleryTitle: 'Фотографии гостей и курорта',
      photoAttribution: 'Фото',
      leaveReviewTitle: 'Оставить отзыв об отдыхе',
      leaveReviewSubtitle: 'Поделитесь впечатлениями о номерах, пирсе, кухне и сервисе.',
      yourName: 'Ваше имя',
      yourCountry: 'Город или страна',
      yourRating: 'Оценка',
      yourComment: 'Ваш отзыв',
      submitReview: 'Опубликовать отзыв',
      reviewSubmitted: 'Спасибо! Ваш отзыв добавлен на страницу.',
      guestImpressionsTitle: 'Новые отзывы гостей на сайте',
      loadingReviews: 'Загрузка отзывов из Google Places...',
      noReviewsYet: 'Отзывы по выбранному фильтру отсутствуют.',
      viewAllReviews: 'Все отзывы гостей',
    },
    contacts: {
      eyebrow: 'Контакты и обратная связь',
      title: 'Свяжитесь с нами в Аланье',
      subtitle:
        'Служба бронирования, консьерж-поддержка и организация индивидуального трансфера работают 24/7 на русском, английском и немецком языках.',
      addressLabel: 'Официальный адрес',
      phoneLabel: 'Телефон ресепшн',
      reservationLabel: 'Линия бронирования',
      emailLabel: 'Электронная почта',
      hoursLabel: 'Заезд / Выезд',
      hoursValue: 'Заезд с 14:00 · Выезд до 12:00',
      airportsLabel: 'Ближайшие аэропорты',
      airportsValue: 'Анталья (AYT) — 95 км · Газипаша (GZP) — 75 км',
      coordinatesLabel: 'GPS-координаты',
      whatsappCta: 'Написать в WhatsApp',
      formTitle: 'Форма обратной связи',
      formSubtitle: 'Задайте вопрос по бронированию, VIP-павильонам или трансферу — мы ответим в ближайшее время.',
      nameLabel: 'Имя и фамилия',
      emailInputLabel: 'Email',
      phoneInputLabel: 'Телефон / WhatsApp',
      topicLabel: 'Тема обращения',
      topics: {
        booking: 'Бронирование номера',
        gazebo: 'Аренда VIP-павильона на пирсе',
        spa: 'Запись в Spa & Hammam',
        transfer: 'Индивидуальный трансфер',
        feedback: 'Отзыв или пожелание',
      },
      messageLabel: 'Сообщение',
      messagePlaceholder: 'Укажите даты, состав гостей или ваши пожелания...',
      sendButton: 'Отправить сообщение',
      validationError: 'Пожалуйста, заполните имя, корректный email и текст сообщения.',
      successTitle: 'Сообщение отправлено',
      successBody: 'Наша команда в Окурджаларе получила ваш запрос и свяжется с вами в течение нескольких часов.',
      sendAnother: 'Отправить ещё один запрос',
    },
    bookingModal: {
      title: 'Онлайн-бронирование номера',
      subtitle: 'Прямая заявка в Granada Luxury Okurcalar · Питание Ultra All-Inclusive включено',
      selectRoom: '1. Выбор категории номера',
      datesAndGuests: '2. Даты проживания и гости',
      checkInField: 'Заезд',
      checkOutField: 'Выезд',
      adultsField: 'Взрослые',
      childrenField: 'Дети',
      extrasTitle: '3. Дополнительные опции (по желанию)',
      extraTransfer: 'Индивидуальный VIP-трансфер из аэропорта (AYT / GZP)',
      extraTransferPrice: '+ €95 за поездку',
      extraGazebo: 'Резервация VIP-павильона на пирсе (1 день)',
      extraGazeboPrice: '+ €120',
      guestDetails: '4. Данные гостя',
      fullName: 'Имя и фамилия (как в паспорте)',
      email: 'Email для подтверждения',
      phone: 'Телефон / WhatsApp',
      notes: 'Особые пожелания (этаж, детская кроватка, поздний заезд)',
      summaryTitle: 'Детали бронирования',
      nights: 'ночей',
      roomTotal: 'Проживание (UAI)',
      extrasTotal: 'Дополнительные услуги',
      totalEstimate: 'Итоговая стоимость',
      confirmBooking: 'Подтвердить бронирование',
      confirmedTitle: 'Заявка на бронирование подтверждена',
      confirmedRef: 'Номер брони',
      confirmedBody:
        'Мы зарезервировали выбранную категорию и направили детали на вашу электронную почту. При необходимости вы можете мгновенно переслать заявку консьержу в WhatsApp.',
      sendViaWhatsapp: 'Открыть бронь в WhatsApp',
      close: 'Закрыть',
      validationMsg: 'Проверьте корректность дат выезда, имени и email адреса.',
      payOnline: 'Забронировать и оплатить онлайн',
      redirecting: 'Открываем страницу оплаты…',
      testCardNote: 'Тестовый режим Stripe: карта 4242 4242 4242 4242, любая будущая дата и любой CVC.',
      verifying: 'Проверяем оплату…',
      paidTitle: 'Оплата прошла, бронь подтверждена',
      paidBody: 'Спасибо! Ваше бронирование сохранено. Ждём вас в Granada Luxury Okurcalar.',
      amountPaid: 'Оплачено',
      emailSent: 'Письмо с подтверждением отправлено на',
      emailNotSent: 'Письмо с подтверждением отправить не удалось, но бронь оплачена и сохранена.',
      paymentCancelled: 'Оплата отменена. Вы можете попробовать снова.',
      paymentFailed: 'Не удалось подтвердить оплату. Свяжитесь с нами в WhatsApp.',
      networkError: 'Ошибка соединения. Попробуйте ещё раз.',
    },
    ticker: [
      'Ultra All-Inclusive 24/7',
      'Собственный пирс 6 500 м² на Средиземном море',
      'Онлайн-бронирование с мгновенным подтверждением',
      'VIP-трансфер из аэропорта Аланьи и Антальи',
      'Детский клуб, аквапарк и анимация каждый день',
      'Заезд с 14:00 · Выезд до 12:00',
    ],
    whatsapp: {
      buttonLabel: 'WhatsApp Консьерж',
      prefillMessage: 'Здравствуйте! Интересует бронирование в Granada Luxury Okurcalar (Аланья).',
    },
    footer: {
      tagline: 'Alparslan Türkeş Blv., Alara Turizm Merkezi, 07415 Okurcalar, Alanya / Antalya, Turkey',
      rights: 'Granada Luxury Okurcalar · Информационный портал курорта',
      mapsNotice: 'Карты и данные о местах предоставлены Google Maps Platform.',
    },
    quotaBanner: {
      prefix: 'Достигнута дневная квота Google Maps Platform. Владелец приложения может обновить настройки на ',
      linkText: 'портале разработчиков Google Maps',
      suffix: '.',
    },
  },
  en: {
    nav: {
      home: 'Resort',
      rooms: 'Rooms',
      services: 'Services',
      reviews: 'Reviews',
      contacts: 'Contacts',
      bookNow: 'Book Stay',
    },
    hero: {
      locationLine: 'Okurcalar · Alanya · Mediterranean Coast · 36.6489° N, 31.6893° E',
      title: 'Palatial Five-Star Living on the Mediterranean',
      subtitle:
        'An Ultra All-Inclusive landmark in Okurcalar, Alanya featuring 598 guest rooms, a signature 6,500 m² overwater pier, private Blue Flag beach, and Ottoman marble spa.',
      primaryCta: 'Explore Rooms & Rates',
      secondaryCta: 'View Map & Nearby POIs',
      statsRooms: 'Rooms & Suites',
      statsPier: 'Overwater Pier Area',
      statsConcept: 'Dining Concept',
      statsConceptVal: 'Ultra All-Inclusive 24/7',
      statsBeach: 'Beachfront',
      statsBeachVal: 'Private Blue Flag Bay',
    },
    quickBook: {
      checkIn: 'Check-in',
      checkOut: 'Check-out',
      adults: 'Adults',
      children: 'Children',
      roomType: 'Room Category',
      anyRoom: 'All Categories',
      checkAvailability: 'Book Online',
    },
    weather: {
      title: 'Okurcalar Weather',
      location: 'Okurcalar, Alanya',
      feelsLike: 'Feels like',
      humidity: 'Humidity',
      wind: 'Wind',
      uv: 'UV Index',
      forecast: '5-Day Coastal Forecast',
      loading: 'Updating weather...',
      unavailable: 'Weather feed unavailable',
      retry: 'Retry',
      sourceLabel: 'Live Meteorological Feed',
    },
    rooms: {
      eyebrow: 'Accommodation · 598 Keys',
      title: 'Rooms & Palace Suites',
      subtitle:
        'From sun-lit 36 m² coastal rooms to two-level Family Duplex residences and private terrace Jacuzzi suites overlooking the Mediterranean.',
      filterAll: 'All Rooms',
      filterStandard: 'Standard',
      filterFamily: 'Family',
      filterSuite: 'Suites & Jacuzzi',
      perNight: 'per night · UAI',
      bookRoom: 'Book This Room',
      guestsLabel: 'guests',
      sqmUnit: 'm²',
      allRoomsCount: '6 signature categories across 598 rooms',
    },
    services: {
      eyebrow: 'Resort Privileges',
      title: 'Ultra All-Inclusive Experiences',
      subtitle:
        'Thoughtfully curated coastal hospitality: round-the-clock culinary venues, our 6,500 m² Mediterranean pier, an authentic Marmara-marble hammam, and vibrant family zones.',
      exploreAll: 'Explore All Services',
    },
    map: {
      eyebrow: 'Location & Points of Interest',
      title: 'Okurcalar Coast & Alanya Attractions',
      subtitle:
        'Explore the resort’s beachfront position alongside curated nearby landmarks, beaches, restaurants, and bazaars with live distance and driving routes.',
      catAttraction: 'Attractions',
      catBeach: 'Beaches & Parks',
      catRestaurant: 'Dining & Cafes',
      catShopping: 'Shopping & Bazaars',
      hotelMarkerSubtitle: 'Alparslan Türkeş Blv., Alara Turizm Merkezi, 07415 Okurcalar',
      loadingPois: 'Searching nearby places via Google Places...',
      noPois: 'No nearby places found in this category.',
      distanceKm: 'km away',
      buildRoute: 'Route from Resort',
      clearRoute: 'Clear Route',
      routeSummary: 'Estimated drive',
      openInGoogleMaps: 'Open in Google Maps',
      ratingReviews: 'reviews',
      retrySearch: 'Retry Search',
    },
    reviews: {
      eyebrow: 'Guest Voices',
      title: 'Reviews of Granada Luxury Okurcalar',
      subtitle:
        'Verified ratings and reviews sourced directly from Google Maps alongside recent impressions shared by resort guests.',
      googleRatingLabel: 'Google Rating',
      basedOnReviews: 'Based on verified Google reviews',
      filterAll: 'All Reviews',
      filterFive: '5 ★ Only',
      filterFourPlus: '4 ★ & Above',
      liveGoogleBadge: 'Google Maps',
      guestGalleryTitle: 'Resort & Guest Photography',
      photoAttribution: 'Photo by',
      leaveReviewTitle: 'Share Your Stay Experience',
      leaveReviewSubtitle: 'Leave feedback about the rooms, pier pavilions, dining, or wellness center.',
      yourName: 'Your Name',
      yourCountry: 'City or Country',
      yourRating: 'Rating',
      yourComment: 'Your Review',
      submitReview: 'Publish Review',
      reviewSubmitted: 'Thank you! Your guest review has been added below.',
      guestImpressionsTitle: 'Recent Guest Impressions',
      loadingReviews: 'Loading live Google Places reviews...',
      noReviewsYet: 'No reviews match the selected filter.',
      viewAllReviews: 'View All Guest Reviews',
    },
    contacts: {
      eyebrow: 'Concierge & Contacts',
      title: 'Connect With Our Alanya Team',
      subtitle:
        'Our reservation specialists and 24/7 multilingual concierge assist in Russian, English, and German for bookings, VIP pier gazebos, and private airport transfers.',
      addressLabel: 'Official Address',
      phoneLabel: 'Front Desk Phone',
      reservationLabel: 'Reservation Line',
      emailLabel: 'Email',
      hoursLabel: 'Check-in / Check-out',
      hoursValue: 'Check-in 14:00 · Check-out 12:00',
      airportsLabel: 'Nearest Airports',
      airportsValue: 'Antalya (AYT) 95 km · Gazipaşa (GZP) 75 km',
      coordinatesLabel: 'GPS Coordinates',
      whatsappCta: 'Chat on WhatsApp',
      formTitle: 'Send Us a Message',
      formSubtitle: 'Questions about room categories, airport transfers, or special celebrations? Write to us directly.',
      nameLabel: 'Full Name',
      emailInputLabel: 'Email Address',
      phoneInputLabel: 'Phone / WhatsApp',
      topicLabel: 'Inquiry Topic',
      topics: {
        booking: 'Room Reservation',
        gazebo: 'VIP Pier Gazebo Booking',
        spa: 'Spa & Hammam Appointment',
        transfer: 'Private Airport Transfer',
        feedback: 'Guest Feedback',
      },
      messageLabel: 'Message',
      messagePlaceholder: 'Share your preferred dates, party size, or special requests...',
      sendButton: 'Send Inquiry',
      validationError: 'Please provide your name, a valid email address, and a message.',
      successTitle: 'Inquiry Received',
      successBody: 'Our Okurcalar concierge desk has logged your request and will reply shortly.',
      sendAnother: 'Send Another Message',
    },
    bookingModal: {
      title: 'Online Room Reservation',
      subtitle: 'Direct Request · Granada Luxury Okurcalar · Ultra All-Inclusive Included',
      selectRoom: '1. Select Room Category',
      datesAndGuests: '2. Dates & Occupancy',
      checkInField: 'Check-in',
      checkOutField: 'Check-out',
      adultsField: 'Adults',
      childrenField: 'Children',
      extrasTitle: '3. Optional Resort Upgrades',
      extraTransfer: 'Private Mercedes Airport Transfer (AYT / GZP)',
      extraTransferPrice: '+ €95 per way',
      extraGazebo: 'Private VIP Pier Gazebo Day Pass',
      extraGazeboPrice: '+ €120',
      guestDetails: '4. Guest Information',
      fullName: 'Full Name (as on passport)',
      email: 'Confirmation Email',
      phone: 'Phone / WhatsApp',
      notes: 'Special Requests (floor preference, baby cot, late arrival)',
      summaryTitle: 'Reservation Summary',
      nights: 'nights',
      roomTotal: 'Accommodation (UAI)',
      extrasTotal: 'Selected Upgrades',
      totalEstimate: 'Estimated Total',
      confirmBooking: 'Confirm Reservation',
      confirmedTitle: 'Reservation Confirmed',
      confirmedRef: 'Booking Reference',
      confirmedBody:
        'Your stay details have been registered. You may also forward this confirmation directly to our WhatsApp concierge for instant pre-arrival coordination.',
      sendViaWhatsapp: 'Send Summary to WhatsApp',
      close: 'Done',
      validationMsg: 'Please enter valid check-out dates, your full name, and a valid email address.',
      payOnline: 'Book & Pay Online',
      redirecting: 'Opening the payment page…',
      testCardNote: 'Stripe test mode: card 4242 4242 4242 4242, any future date and any CVC.',
      verifying: 'Verifying your payment…',
      paidTitle: 'Payment received, reservation confirmed',
      paidBody: 'Thank you! Your reservation has been saved. We look forward to welcoming you at Granada Luxury Okurcalar.',
      amountPaid: 'Paid',
      emailSent: 'A confirmation e-mail has been sent to',
      emailNotSent: 'We could not send the confirmation e-mail, but your reservation is paid and saved.',
      paymentCancelled: 'Payment cancelled. You can try again.',
      paymentFailed: 'We could not verify the payment. Please contact us on WhatsApp.',
      networkError: 'Connection error. Please try again.',
    },
    ticker: [
      'Ultra All-Inclusive 24/7',
      'Private 6,500 m² Mediterranean pier',
      'Book online with instant confirmation',
      'VIP transfers from Alanya and Antalya airports',
      'Kids club, aqua park and daily entertainment',
      'Check-in from 14:00 · Check-out by 12:00',
    ],
    whatsapp: {
      buttonLabel: 'WhatsApp Concierge',
      prefillMessage: 'Hello! I would like to inquire about a stay at Granada Luxury Okurcalar in Alanya.',
    },
    footer: {
      tagline: 'Alparslan Türkeş Blv., Alara Turizm Merkezi, 07415 Okurcalar, Alanya / Antalya, Turkey',
      rights: 'Granada Luxury Okurcalar · Resort Concierge Portal',
      mapsNotice: 'Maps and place information powered by Google Maps Platform.',
    },
    quotaBanner: {
      prefix: 'Google Maps Platform quota reached. If you are the app owner, visit the ',
      linkText: 'maps developer site',
      suffix: ' for instructions to update your account.',
    },
  },
  de: {
    nav: {
      home: 'Resort',
      rooms: 'Zimmer',
      services: 'Leistungen',
      reviews: 'Bewertungen',
      contacts: 'Kontakt',
      bookNow: 'Buchen',
    },
    hero: {
      locationLine: 'Okurcalar · Alanya · Türkische Riviera · 36.6489° N, 31.6893° E',
      title: 'Palasturlaub direkt am Mittelmeer',
      subtitle:
        'Ihr 5-Sterne-Ultra-All-Inclusive-Resort in Okurcalar, Alanya: 598 stilvolle Zimmer und Suiten, ein 6.500 m² großer Badesteg, Privatstrand mit Blauer Flagge und osmanisches Spa.',
      primaryCta: 'Zimmer & Preise entdecken',
      secondaryCta: 'Karte & Umgebung',
      statsRooms: 'Zimmer & Suiten',
      statsPier: 'Fläche des Seestegs',
      statsConcept: 'Verpflegung',
      statsConceptVal: 'Ultra All-Inclusive 24/7',
      statsBeach: 'Strandlage',
      statsBeachVal: 'Direkte Strandlage · Blaue Flagge',
    },
    quickBook: {
      checkIn: 'Anreise',
      checkOut: 'Abreise',
      adults: 'Erwachsene',
      children: 'Kinder',
      roomType: 'Kategorie',
      anyRoom: 'Alle Kategorien',
      checkAvailability: 'Online buchen',
    },
    weather: {
      title: 'Wetter in Okurcalar',
      location: 'Okurcalar, Alanya',
      feelsLike: 'Gefühlt',
      humidity: 'Luftfeuchtigkeit',
      wind: 'Wind',
      uv: 'UV-Index',
      forecast: '5-Tage-Vorhersage',
      loading: 'Wetterdaten werden geladen...',
      unavailable: 'Wetterdaten nicht verfügbar',
      retry: 'Erneut laden',
      sourceLabel: 'Aktuelle Wetterdaten',
    },
    rooms: {
      eyebrow: 'Unterkunft · 598 Zimmer',
      title: 'Zimmer & Palast-Suiten',
      subtitle:
        'Von lichtdurchfluteten 36 m² Standardzimmern bis zu zweistöckigen Familien-Duplex-Residenzen und Suiten mit eigenem Terrassen-Whirlpool.',
      filterAll: 'Alle Zimmer',
      filterStandard: 'Standard',
      filterFamily: 'Familie',
      filterSuite: 'Suiten & Jacuzzi',
      perNight: 'pro Nacht · UAI',
      bookRoom: 'Zimmer buchen',
      guestsLabel: 'Gäste',
      sqmUnit: 'm²',
      allRoomsCount: '6 Kategorien aus insgesamt 598 Zimmern',
    },
    services: {
      eyebrow: 'Resort-Privilegien',
      title: 'Ultra-All-Inclusive-Erlebnis',
      subtitle:
        'Durchdachte Gastfreundschaft rund um die Uhr: internationale À-la-carte-Küche, 6.500 m² Meeressteg, Marmara-Marmor-Hamam und abwechslungsreiches Familienprogramm.',
      exploreAll: 'Alle Leistungen ansehen',
    },
    map: {
      eyebrow: 'Lage & Sehenswürdigkeiten',
      title: 'Okurcalar & Highlights rund um Alanya',
      subtitle:
        'Entdecken Sie die direkte Strandlage des Resorts sowie nahegelegene Sehenswürdigkeiten, Buchten, Restaurants und Basare inklusive Routenberechnung.',
      catAttraction: 'Sehenswürdigkeiten',
      catBeach: 'Strände & Parks',
      catRestaurant: 'Restaurants & Cafés',
      catShopping: 'Shopping & Basare',
      hotelMarkerSubtitle: 'Alparslan Türkeş Blv., Alara Turizm Merkezi, 07415 Okurcalar',
      loadingPois: 'Suche nach Orten über Google Places...',
      noPois: 'Keine Orte in dieser Kategorie gefunden.',
      distanceKm: 'km entfernt',
      buildRoute: 'Route vom Hotel',
      clearRoute: 'Route ausblenden',
      routeSummary: 'Fahrzeit ca.',
      openInGoogleMaps: 'In Google Maps öffnen',
      ratingReviews: 'Bewertungen',
      retrySearch: 'Erneut suchen',
    },
    reviews: {
      eyebrow: 'Gästestimmen',
      title: 'Bewertungen · Granada Luxury Okurcalar',
      subtitle:
        'Echte Gästebewertungen und Gesamtnote direkt aus Google Maps sowie aktuelle Eindrücke unserer Urlaubsgäste.',
      googleRatingLabel: 'Google-Bewertung',
      basedOnReviews: 'Basierend auf verifizierten Rezensionen',
      filterAll: 'Alle',
      filterFive: 'Nur 5 ★',
      filterFourPlus: '4 ★ & mehr',
      liveGoogleBadge: 'Google Maps',
      guestGalleryTitle: 'Gäste- & Resort-Galerie',
      photoAttribution: 'Foto von',
      leaveReviewTitle: 'Ihre Bewertung teilen',
      leaveReviewSubtitle: 'Berichten Sie anderen Gästen über Zimmer, Steg, Küche und Service.',
      yourName: 'Ihr Name',
      yourCountry: 'Stadt oder Land',
      yourRating: 'Bewertung',
      yourComment: 'Ihr Erfahrungsbericht',
      submitReview: 'Bewertung veröffentlichen',
      reviewSubmitted: 'Vielen Dank! Ihre Bewertung wurde unten hinzugefügt.',
      guestImpressionsTitle: 'Aktuelle Gästeeindrücke',
      loadingReviews: 'Google-Bewertungen werden geladen...',
      noReviewsYet: 'Keine Bewertungen für diesen Filter.',
      viewAllReviews: 'Alle Gästebewertungen',
    },
    contacts: {
      eyebrow: 'Kontakt & Concierge',
      title: 'Ihr direkter Draht nach Alanya',
      subtitle:
        'Unser Reservierungs- und Concierge-Team berät Sie rund um die Uhr auf Russisch, Englisch und Deutsch zu Buchungen, VIP-Pavillons und Flughafentransfers.',
      addressLabel: 'Offizielle Adresse',
      phoneLabel: 'Rezeption Telefon',
      reservationLabel: 'Reservierungshotline',
      emailLabel: 'E-Mail',
      hoursLabel: 'Check-in / Check-out',
      hoursValue: 'Check-in ab 14:00 · Check-out bis 12:00',
      airportsLabel: 'Nächste Flughäfen',
      airportsValue: 'Antalya (AYT) 95 km · Gazipaşa (GZP) 75 km',
      coordinatesLabel: 'GPS-Koordinaten',
      whatsappCta: 'Per WhatsApp schreiben',
      formTitle: 'Kontaktformular',
      formSubtitle: 'Haben Sie Fragen zu Zimmern, Transfers oder besonderen Anlässen? Schreiben Sie uns direkt.',
      nameLabel: 'Vor- und Nachname',
      emailInputLabel: 'E-Mail-Adresse',
      phoneInputLabel: 'Telefon / WhatsApp',
      topicLabel: 'Anliegen',
      topics: {
        booking: 'Zimmerreservierung',
        gazebo: 'VIP-Stegpavillon reservieren',
        spa: 'Spa & Hamam Termin',
        transfer: 'Privater Flughafentransfer',
        feedback: 'Feedback & Wünsche',
      },
      messageLabel: 'Nachricht',
      messagePlaceholder: 'Nennen Sie uns Ihre Reisedaten, Personenzahl oder Wünsche...',
      sendButton: 'Nachricht senden',
      validationError: 'Bitte geben Sie Namen, eine gültige E-Mail-Adresse und eine Nachricht ein.',
      successTitle: 'Nachricht gesendet',
      successBody: 'Unser Team in Okurcalar hat Ihre Anfrage erhalten und meldet sich in Kürze bei Ihnen.',
      sendAnother: 'Weitere Anfrage senden',
    },
    bookingModal: {
      title: 'Online-Zimmerreservierung',
      subtitle: 'Direktanfrage · Granada Luxury Okurcalar · Ultra All-Inclusive inbegriffen',
      selectRoom: '1. Zimmerkategorie wählen',
      datesAndGuests: '2. Reisedaten & Gäste',
      checkInField: 'Anreise',
      checkOutField: 'Abreise',
      adultsField: 'Erwachsene',
      childrenField: 'Kinder',
      extrasTitle: '3. Optionale Extras',
      extraTransfer: 'Privater Mercedes-Flughafentransfer (AYT / GZP)',
      extraTransferPrice: '+ 95 € pro Strecke',
      extraGazebo: 'VIP-Pavillon auf dem Seesteg (1 Tag)',
      extraGazeboPrice: '+ 120 €',
      guestDetails: '4. Gastdaten',
      fullName: 'Vollständiger Name (laut Reisepass)',
      email: 'E-Mail für Bestätigung',
      phone: 'Telefon / WhatsApp',
      notes: 'Besondere Wünsche (Etage, Babybett, späte Anreise)',
      summaryTitle: 'Buchungsübersicht',
      nights: 'Nächte',
      roomTotal: 'Aufenthalt (UAI)',
      extrasTotal: 'Gewählte Extras',
      totalEstimate: 'Gesamtpreis (geschätzt)',
      confirmBooking: 'Reservierung bestätigen',
      confirmedTitle: 'Reservierungsanfrage bestätigt',
      confirmedRef: 'Buchungscode',
      confirmedBody:
        'Wir haben Ihre Zimmerwahl registriert. Sie können die Zusammenfassung jederzeit direkt an unseren WhatsApp-Concierge weiterleiten.',
      sendViaWhatsapp: 'Per WhatsApp senden',
      close: 'Schließen',
      validationMsg: 'Bitte prüfen Sie Abreisedatum, vollständigen Namen und E-Mail-Adresse.',
      payOnline: 'Buchen & online bezahlen',
      redirecting: 'Zahlungsseite wird geöffnet…',
      testCardNote: 'Stripe-Testmodus: Karte 4242 4242 4242 4242, beliebiges zukünftiges Datum und beliebige CVC.',
      verifying: 'Zahlung wird geprüft…',
      paidTitle: 'Zahlung erhalten, Reservierung bestätigt',
      paidBody: 'Vielen Dank! Ihre Reservierung wurde gespeichert. Wir freuen uns auf Sie im Granada Luxury Okurcalar.',
      amountPaid: 'Bezahlt',
      emailSent: 'Eine Bestätigungs-E-Mail wurde gesendet an',
      emailNotSent: 'Die Bestätigungs-E-Mail konnte nicht gesendet werden, Ihre Reservierung ist aber bezahlt und gespeichert.',
      paymentCancelled: 'Zahlung abgebrochen. Sie können es erneut versuchen.',
      paymentFailed: 'Die Zahlung konnte nicht bestätigt werden. Bitte kontaktieren Sie uns per WhatsApp.',
      networkError: 'Verbindungsfehler. Bitte erneut versuchen.',
    },
    ticker: [
      'Ultra All-Inclusive rund um die Uhr',
      'Eigener 6.500 m² großer Steg am Mittelmeer',
      'Online buchen mit sofortiger Bestätigung',
      'VIP-Transfer von den Flughäfen Alanya und Antalya',
      'Kinderclub, Aquapark und tägliche Animation',
      'Check-in ab 14:00 · Check-out bis 12:00',
    ],
    whatsapp: {
      buttonLabel: 'WhatsApp Concierge',
      prefillMessage: 'Hallo! Ich interessiere mich für eine Buchung im Granada Luxury Okurcalar in Alanya.',
    },
    footer: {
      tagline: 'Alparslan Türkeş Blv., Alara Turizm Merkezi, 07415 Okurcalar, Alanya / Antalya, Türkei',
      rights: 'Granada Luxury Okurcalar · Resort-Portal',
      mapsNotice: 'Karten- und Ortsdaten bereitgestellt durch Google Maps Platform.',
    },
    quotaBanner: {
      prefix: 'Das Google Maps Platform Kontingent wurde erreicht. Website-Inhaber finden Hinweise auf der ',
      linkText: 'Google Maps Entwicklerseite',
      suffix: '.',
    },
  },
  tr: {
    nav: {
      home: 'Otel',
      rooms: 'Odalar',
      services: 'Hizmetler',
      reviews: 'Yorumlar',
      contacts: 'İletişim',
      bookNow: 'Rezervasyon',
    },
    hero: {
      locationLine: 'Okurcalar · Alanya · Akdeniz Kıyısı · 36.6489° N, 31.6893° E',
      title: 'Akdeniz Kıyısında Saray Konforunda Tatil',
      subtitle:
        'Okurcalar, Alanya’da 5 yıldızlı Ultra Her Şey Dahil deneyim: 598 seçkin oda ve süit, 6.500 m² deniz iskelesi, Mavi Bayraklı özel plaj ve Osmanlı mermer hamamı.',
      primaryCta: 'Odaları ve Fiyatları İncele',
      secondaryCta: 'Harita ve Yakındaki Yerler',
      statsRooms: 'Oda ve Süit',
      statsPier: 'İskele Alanı',
      statsConcept: 'Konsept',
      statsConceptVal: '7/24 Ultra Her Şey Dahil',
      statsBeach: 'Sahil',
      statsBeachVal: 'Denize Sıfır · Mavi Bayrak',
    },
    quickBook: {
      checkIn: 'Giriş',
      checkOut: 'Çıkış',
      adults: 'Yetişkin',
      children: 'Çocuk',
      roomType: 'Oda Kategorisi',
      anyRoom: 'Tüm Kategoriler',
      checkAvailability: 'Online Rezervasyon',
    },
    weather: {
      title: 'Okurcalar Hava Durumu',
      location: 'Okurcalar, Alanya',
      feelsLike: 'Hissedilen',
      humidity: 'Nem',
      wind: 'Rüzgar',
      uv: 'UV İndeksi',
      forecast: '5 Günlük Tahmin',
      loading: 'Hava durumu yükleniyor...',
      unavailable: 'Hava durumu alınamadı',
      retry: 'Yenile',
      sourceLabel: 'Canlı Meteoroloji Verisi',
    },
    rooms: {
      eyebrow: 'Konaklama · 598 Oda',
      title: 'Oda ve Saray Süit Koleksiyonu',
      subtitle:
        'Deniz manzaralı 36 m² standart odalardan iki katlı Aile Dubleks rezidanslara ve özel teras jakuzili süitlere kadar konforlu konaklama seçenekleri.',
      filterAll: 'Tüm Odalar',
      filterStandard: 'Standart',
      filterFamily: 'Aile Odaları',
      filterSuite: 'Süit & Jakuzi',
      perNight: 'gecelik · UAI',
      bookRoom: 'Odayı Rezerve Et',
      guestsLabel: 'misafir',
      sqmUnit: 'm²',
      allRoomsCount: '598 odalık tesiste 6 özel kategori',
    },
    services: {
      eyebrow: 'Ayrıcalıklar ve Olanaklar',
      title: 'Ultra Her Şey Dahil Ayrıcalıkları',
      subtitle:
        'Kusursuz bir tatil için düşünülmüş detaylar: 24 saat gastronomi, 6.500 m² iskele keyfi, geleneksel Türk hamamı ve tüm aileye hitap eden etkinlikler.',
      exploreAll: 'Tüm Hizmetleri Gör',
    },
    map: {
      eyebrow: 'Konum ve Çevre Rehberi',
      title: 'Okurcalar ve Alanya Çevresindeki Noktalar',
      subtitle:
        'Otelin denize sıfır konumunu ve çevredeki tarihi yerleri, koyları, restoranları ve çarşıları mesafe ve rota bilgileriyle keşfedin.',
      catAttraction: 'Gezilecek Yerler',
      catBeach: 'Plaj ve Parklar',
      catRestaurant: 'Restoran ve Kafeler',
      catShopping: 'Alışveriş ve Çarşılar',
      hotelMarkerSubtitle: 'Alparslan Türkeş Blv., Alara Turizm Merkezi, 07415 Okurcalar',
      loadingPois: 'Google Places üzerinden yakındaki yerler aranıyor...',
      noPois: 'Bu kategoride yakın konum bulunamadı.',
      distanceKm: 'km mesafede',
      buildRoute: 'Otelden Rota Çiz',
      clearRoute: 'Rotayı Temizle',
      routeSummary: 'Tahmini araç süresi',
      openInGoogleMaps: 'Google Haritalar’da Aç',
      ratingReviews: 'yorum',
      retrySearch: 'Tekrar Ara',
    },
    reviews: {
      eyebrow: 'Misafir Deneyimleri',
      title: 'Granada Luxury Okurcalar Yorumları',
      subtitle:
        'Google Haritalar üzerinden doğrulanmış gerçek misafir puanları ve değerlendirmeleri ile konuklarımızın güncel izlenimleri.',
      googleRatingLabel: 'Google Puanı',
      basedOnReviews: 'Doğrulanmış Google yorumlarına göre',
      filterAll: 'Tümü',
      filterFive: 'Sadece 5 ★',
      filterFourPlus: '4 ★ ve Üzeri',
      liveGoogleBadge: 'Google Maps',
      guestGalleryTitle: 'Tesis ve Misafir Fotoğrafları',
      photoAttribution: 'Fotoğraf',
      leaveReviewTitle: 'Yorumunuzu Paylaşın',
      leaveReviewSubtitle: 'Odalar, iskele, mutfak ve hizmet kalitesi hakkındaki düşüncelerinizi yazın.',
      yourName: 'Adınız Soyadınız',
      yourCountry: 'Şehir veya Ülke',
      yourRating: 'Puanınız',
      yourComment: 'Yorumunuz',
      submitReview: 'Yorumu Yayınla',
      reviewSubmitted: 'Teşekkürler! Değerlendirmeniz sayfaya eklendi.',
      guestImpressionsTitle: 'Güncel Misafir İzlenimleri',
      loadingReviews: 'Google Places yorumları yükleniyor...',
      noReviewsYet: 'Seçilen filtreye uygun yorum bulunamadı.',
      viewAllReviews: 'Tüm Misafir Yorumlarını Gör',
    },
    contacts: {
      eyebrow: 'İletişim ve Concierge',
      title: 'Alanya Ekibimizle İletişime Geçin',
      subtitle:
        'Rezervasyon uzmanlarımız ve 7/24 çok dilli concierge masamız oda rezervasyonu, VIP pavilyon ve özel transfer talepleriniz için hizmetinizdedir.',
      addressLabel: 'Resmi Adres',
      phoneLabel: 'Resepsiyon Telefonu',
      reservationLabel: 'Rezervasyon Hattı',
      emailLabel: 'E-posta',
      hoursLabel: 'Giriş / Çıkış Saatleri',
      hoursValue: 'Giriş 14:00 · Çıkış 12:00',
      airportsLabel: 'En Yakın Havalimanları',
      airportsValue: 'Antalya (AYT) 95 km · Gazipaşa (GZP) 75 km',
      coordinatesLabel: 'GPS Koordinatları',
      whatsappCta: 'WhatsApp ile Yazın',
      formTitle: 'İletişim ve Geri Bildirim Formu',
      formSubtitle: 'Oda müsaitliği, havalimanı transferi veya özel talepleriniz için bize doğrudan yazabilirsiniz.',
      nameLabel: 'Ad Soyad',
      emailInputLabel: 'E-posta Adresi',
      phoneInputLabel: 'Telefon / WhatsApp',
      topicLabel: 'Konu',
      topics: {
        booking: 'Oda Rezervasyonu',
        gazebo: 'İskele VIP Pavilyon Kiralama',
        spa: 'Spa & Hamam Randevusu',
        transfer: 'Özel Havalimanı Transferi',
        feedback: 'Görüş ve Öneri',
      },
      messageLabel: 'Mesajınız',
      messagePlaceholder: 'Tarih, kişi sayısı veya özel isteklerinizi belirtin...',
      sendButton: 'Mesaj Gönder',
      validationError: 'Lütfen adınızı, geçerli bir e-posta adresini ve mesajınızı girin.',
      successTitle: 'Mesajınız Alındı',
      successBody: 'Okurcalar ekibimiz talebinizi kaydetti; en kısa sürede sizinle iletişime geçecektir.',
      sendAnother: 'Yeni Mesaj Gönder',
    },
    bookingModal: {
      title: 'Online Oda Rezervasyonu',
      subtitle: 'Doğrudan Talep · Granada Luxury Okurcalar · Ultra Her Şey Dahil',
      selectRoom: '1. Oda Kategorisi Seçimi',
      datesAndGuests: '2. Tarihler ve Misafir Sayısı',
      checkInField: 'Giriş Tarihi',
      checkOutField: 'Çıkış Tarihi',
      adultsField: 'Yetişkin',
      childrenField: 'Çocuk',
      extrasTitle: '3. İsteğe Bağlı Ek Hizmetler',
      extraTransfer: 'Özel Mercedes Havalimanı Transferi (AYT / GZP)',
      extraTransferPrice: '+ 95 € tek yön',
      extraGazebo: 'İskelede Günlük VIP Pavilyon Rezervasyonu',
      extraGazeboPrice: '+ 120 €',
      guestDetails: '4. Misafir Bilgileri',
      fullName: 'Ad Soyad (Pasaporttaki gibi)',
      email: 'Onay E-postası',
      phone: 'Telefon / WhatsApp',
      notes: 'Özel İstekler (kat tercihi, bebek yatağı, geç giriş)',
      summaryTitle: 'Rezervasyon Özeti',
      nights: 'gece',
      roomTotal: 'Konaklama (UAI)',
      extrasTotal: 'Seçilen Ekstralar',
      totalEstimate: 'Tahmini Toplam Tutar',
      confirmBooking: 'Rezervasyonu Onayla',
      confirmedTitle: 'Rezervasyon Talebiniz Onaylandı',
      confirmedRef: 'Rezervasyon Kodu',
      confirmedBody:
        'Seçtiğiniz oda bilgileri kaydedildi. Dilerseniz rezervasyon özetini tek tıkla WhatsApp concierge hattımıza iletebilirsiniz.',
      sendViaWhatsapp: 'Özeti WhatsApp ile Gönder',
      close: 'Kapat',
      validationMsg: 'Lütfen geçerli çıkış tarihi, ad soyad ve e-posta adresi girin.',
      payOnline: 'Rezervasyon Yap ve Online Öde',
      redirecting: 'Ödeme sayfası açılıyor…',
      testCardNote: 'Stripe test modu: 4242 4242 4242 4242 kartı, ileri bir tarih ve herhangi bir CVC.',
      verifying: 'Ödemeniz kontrol ediliyor…',
      paidTitle: 'Ödeme alındı, rezervasyon onaylandı',
      paidBody: 'Teşekkür ederiz! Rezervasyonunuz kaydedildi. Sizi Granada Luxury Okurcalar’da ağırlamayı sabırsızlıkla bekliyoruz.',
      amountPaid: 'Ödenen',
      emailSent: 'Onay e-postası gönderildi:',
      emailNotSent: 'Onay e-postası gönderilemedi, ancak rezervasyonunuz ödendi ve kaydedildi.',
      paymentCancelled: 'Ödeme iptal edildi. Tekrar deneyebilirsiniz.',
      paymentFailed: 'Ödeme doğrulanamadı. Lütfen WhatsApp’tan bize ulaşın.',
      networkError: 'Bağlantı hatası. Lütfen tekrar deneyin.',
    },
    ticker: [
      '7/24 Ultra Her Şey Dahil',
      'Akdeniz’de 6.500 m² özel iskele',
      'Anında onaylı online rezervasyon',
      'Alanya ve Antalya havalimanlarından VIP transfer',
      'Çocuk kulübü, aquapark ve her gün animasyon',
      'Giriş 14:00’ten itibaren · Çıkış 12:00’ye kadar',
    ],
    whatsapp: {
      buttonLabel: 'WhatsApp Destek',
      prefillMessage: 'Merhaba! Granada Luxury Okurcalar (Alanya) rezervasyonu hakkında bilgi almak istiyorum.',
    },
    footer: {
      tagline: 'Alparslan Türkeş Blv., Alara Turizm Merkezi, 07415 Okurcalar, Alanya / Antalya, Türkiye',
      rights: 'Granada Luxury Okurcalar · Otel Bilgi ve Rezervasyon Portalı',
      mapsNotice: 'Harita ve konum verileri Google Maps Platform tarafından sağlanmaktadır.',
    },
    quotaBanner: {
      prefix: 'Google Maps Platform kotasına ulaşıldı. Uygulama sahibiyseniz hesap ayarları için ',
      linkText: 'Google Maps geliştirici sayfasını',
      suffix: ' ziyaret edebilirsiniz.',
    },
  },
};
