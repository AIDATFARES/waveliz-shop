/**
 * Waveliz: central business configuration.
 *
 * Every statement the website makes about the business is read from this file
 * (or ./pricing.js). `null` means "not confirmed yet": the UI hides the value
 * rather than guessing. Only enter facts that are true for Waveliz.
 */

export const site = {
  name: 'Waveliz',
  shortName: 'Waveliz',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['Waveliz IPTV', 'Waveliz TV', 'Wave Liz', 'Wave Liz IPTV', 'WaveLiz', 'waveliz.shop'],
  /** Date of the last meaningful content update, used as the sitemap lastmod. */
  contentUpdated: '2026-12-15',
  /**
   * Search-engine ownership codes. Paste ONLY the content="…" value:
   *  - google: Search Console → HTML tag
   *  - bing:   Bing Webmaster Tools → msvalidate.01
   *  - yandex: Yandex Webmaster → meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // registered company name, once confirmed
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.waveliz.shop',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'Live sport, news, movies and series in up to 4K on the TVs and phones you already have.',
  description:
    'Waveliz is an IPTV service for viewers in the USA, Canada and Europe: 50,000+ live channels, 200,000+ VOD movies and series in 4K, an EPG, 1 to 3 screens, a free trial and 24/7 WhatsApp support.',
  ogImage: '/og/waveliz-share.png',
  themeColor: '#0f6fb3',

  contact: {
    whatsappE164: '+213552069874',
    whatsappDigits: '213552069874',
    email: null, // add a real support mailbox when one exists
  },

  social: [], // real profiles only, e.g. { name: 'Instagram', url: 'https://…' }
};

/**
 * Confirmed business facts. `null` = unconfirmed → hidden on the site.
 * Never fill these with estimates.
 */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true, // requested over WhatsApp
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: 'Hello Waveliz, I am looking at your IPTV plans and have a few questions.',
  header: 'Hello Waveliz, I would like to ask something before I order.',
  support: 'Hello Waveliz, I am stuck during setup and need support.',
  help: (topic) => `Hello Waveliz, I went through "${topic}" in the help centre but the problem is still there.`,
  installation: (device) => `Hello Waveliz, could you guide me through the setup on my ${device}?`,
  plan: (planLabel, devices) =>
    `Hello Waveliz, I want to take the ${planLabel} plan on ${devices} screen${devices > 1 ? 's' : ''}. What is the next step?`,
  planPrice: (planLabel, devices, price) =>
    `Hello Waveliz, I want to take the ${planLabel} plan on ${devices} screen${devices > 1 ? 's' : ''} for ${price}. What is the next step?`,
  channels: 'Hello Waveliz, are a few channels I follow part of your line-up?',
  category: (name) => `Hello Waveliz, can you tell me more about the ${name} part of your line-up?`,
  freeTrial: 'Hello Waveliz, please set me up with a free trial so I can test the service.',
  reseller: (credits, price) =>
    credits
      ? `Hello Waveliz, I am considering the ${credits}-credit reseller pack (${price}).`
      : 'Hello Waveliz, I would like to learn how your reseller program works.',
  resellerDemo: 'Hello Waveliz, can you show me the reseller panel before I buy credits?',
  footer: 'Hello Waveliz, I have a question for your team.',
};
