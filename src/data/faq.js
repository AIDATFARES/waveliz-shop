export const faqCategories = [
  {
    id: 'basics',
    title: 'About Waveliz',
    items: [
      { q: 'What is Waveliz?', a: 'Waveliz is an IPTV service. Instead of an aerial, a dish or a cable box, your TV channels, movies and series travel over your home internet. You install a player app on a TV, stick, phone or computer, sign in with the login we send you and press play. Each popular device has its own [setup guide](/installation/).' },
      { q: 'Do I write it Waveliz, Waveliz IPTV or Wave Liz?', a: 'All of them turn up in searches: Waveliz, Waveliz IPTV, Waveliz TV and Wave Liz. They point to the same service, and this site, waveliz.shop, is the official one.' },
      { q: 'What does a subscription include?', a: 'Every plan opens 50,000+ live channels, 200,000+ VOD movies and series, 4K and Full HD streams and a TV guide. Plans differ only in how long they run and how many screens may stream at once. The [channels page](/channels/) explains how the line-up is sorted.' },
      { q: 'Can I test Waveliz before paying?', a: 'Yes. Send a [free trial request](/free-trial/) and the team replies on WhatsApp with test access, so you can judge the picture on your own TV and broadband.' },
      { q: 'Where is it available?', a: 'The service is built for homes in the USA, Canada and Europe, and the line-up carries channels from many other regions too. Not sure about your country? [Ask first](/contact/) and you will get a straight answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long can a plan run?', a: 'Three lengths are on offer: 3, 6 or 12 months, each for 1, 2 or 3 screens. The [pricing page](/pricing/) shows the full price and the price per month on every card.' },
      { q: 'What is a screen?', a: 'A screen is one device streaming at that moment. You can install the app on as many devices as you want; the plan only decides how many of them can play together.' },
      { q: 'Is a two-screen plan cheaper than buying two plans?', a: 'Yes. Two screens on the same length cost 10% less than two separate one-screen plans, which helps in a shared household.' },
      { q: 'Can I add a screen or extend my plan later?', a: 'In most cases you can. [Write to the team](/contact/) with your current plan and they will explain how to add a screen or lengthen the subscription.' },
      { q: 'Does my plan renew by itself?', a: 'No. This website keeps no card details, so nothing is charged automatically. You choose when to renew, in the WhatsApp chat.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and player apps',
    items: [
      { q: 'Which screens work?', a: 'Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) covers each one.' },
      { q: 'Which player app do I need?', a: 'That depends on your device. When you order, we point you to an app that runs well on your model, and the [login types answer](/support/getting-started/#login-types) explains what each type of app asks for.' },
      { q: 'Can I use it while travelling?', a: 'Yes. The login works on any internet connection, as long as you stay inside the screen count of your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Setup and login',
    items: [
      { q: 'How do I receive my login?', a: 'After the order is confirmed we send an Xtream Codes login, an M3U link or a MAG portal address on WhatsApp. The [login types answer](/support/getting-started/#login-types) shows how they differ.' },
      { q: 'Is it complicated to set up?', a: 'Not really. You install a player, type in the login and wait for the list to load, which takes a few minutes. Use the [guide for your device](/installation/) or ask us to talk you through it.' },
      { q: 'Is the TV guide included?', a: 'Yes, the EPG comes with every plan and lists what is on now and next in apps that support it. If it looks empty, the [empty guide fix](/support/troubleshooting/#empty-guide) almost always sorts it out.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Choose a plan on the pricing page or in the [order form](/order/). The team confirms the payment steps and switches on your line in the chat. Nothing is paid on this website.' },
      { q: 'What if it does not work on my setup?', a: 'If a technical fault keeps you from watching and we cannot solve it within 5 days of purchase, you may request a refund. The [refund policy](/refund-policy/) lists the conditions.' },
    ],
  },
  {
    id: 'help',
    title: 'Playback problems',
    items: [
      { q: 'How fast should my internet be?', a: 'Plan for roughly 10 Mbps per screen in Full HD and 25 Mbps or more per screen in 4K. A network cable is steadier than Wi-Fi. The [buffering guide](/blog/fix-iptv-buffering/) goes through the checks one by one.' },
      { q: 'A single channel will not load. What should I do?', a: 'Try two other channels to rule out your connection, restart the app, then [tell us the channel name](/contact/). More ideas are on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When can I reach support?', a: 'Any time. People answer WhatsApp messages about setup, playback and your account day and night.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[3],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[3].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the trial really free?', a: 'Yes. You pay nothing and no card is requested. You only spend money if you pick a [plan](/pricing/) afterwards.' },
  { q: 'What do I get during the trial?', a: 'Test access to the same line-up paying customers use, so you can try live channels, the TV guide and 4K playback on your own TV and connection.' },
  { q: 'How long is the trial?', a: 'The team states the exact length in the WhatsApp chat when it sends your access. It is long enough to open your favourite channels and test your broadband.' },
  { q: 'What should I test?', a: 'Open the channels you watch most, play a 4K title, scroll the TV guide and use the app on the device you will really watch on. If anything stutters, the [buffering guide](/blog/fix-iptv-buffering/) helps.' },
  { q: 'How do I request it?', a: 'Complete the short form on this page. It opens WhatsApp with your answers already typed, and you only need to press send.' },
];

export const resellerFaq = [
  { q: 'What does one credit buy?', a: 'One credit pays for one month of one client connection. A 12-month, one-screen line uses 12 credits; a 3-month, two-screen line uses 6.' },
  { q: 'Who decides the resale price?', a: 'You do, based on your own market. The [profit calculator](/reseller/#calculator) gives a quick view of your margin.' },
  { q: 'How do I get panel access?', a: 'Pick a credit package and send the request on WhatsApp. Once payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I look at the panel before buying?', a: 'Yes. Ask for a demo on WhatsApp and the team shows you how lines are created and renewed.' },
  { q: 'Who looks after my customers?', a: 'You are their first point of contact. Waveliz supports you, the reseller, on WhatsApp day and night, and your customers can follow the public [setup guides](/installation/).' },
];
