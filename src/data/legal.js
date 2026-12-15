import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that describe how this website really works (no customer
 * accounts, no tracking cookies, no payments on the site; forms only prepare a
 * WhatsApp message). Bracketed placeholders mark details the operator still has
 * to add. While `legalReviewed` is false every page shows a "draft" notice.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-15';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“Waveliz”, “we”, “us”)` : 'Waveliz (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'Waveliz Terms of Service: Orders and Household Use',
    metaDescription: 'Waveliz terms of service in plain English: how 3, 6 and 12-month IPTV plans are ordered, the 1 to 3 screen limit, household use, refunds and fair use.',
    description: 'The rules that apply when you browse this website or buy a Waveliz plan.',
    sections: [
      { h: '1. Who these terms apply to', p: [`These terms apply to every visit to ${domain} and to every subscription supplied by ${operator}. By placing an order you agree to them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What we supply', p: ['Waveliz is an internet television service. Once your order is confirmed we send login details, which you type into a compatible player app made by a third party. We do not build, sell or control those apps.', 'Channels and titles change over time. If a particular channel is important to you, ask [the team](/contact/) before paying, or request a [free trial](/free-trial/).'] },
      { h: '3. Ordering and payment', p: ['You order by writing to us on WhatsApp, either directly or through the [pricing page](/pricing/) and the [order form](/order/), which only prepare that message. This website does not take payments.', facts.paymentMethods.length ? `Accepted payment methods: ${facts.paymentMethods.join(', ')}.` : 'The team explains the payment options in the chat when you order.'] },
      { h: '4. Screens and household use', p: ['Each plan allows a set number of screens to stream at the same time. You may install the player on more devices, but only that many can play together.', 'Your login is for your own household. Giving it to people outside your home, reselling it or posting it online is not permitted, and lines used that way may be suspended. Reselling is possible only through the official [reseller program](/reseller/).'] },
      { h: '5. Fair use', p: ['You agree not to use the service for anything unlawful, not to interfere with it, not to record or redistribute streams and not to bypass its technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests are handled under our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We aim to keep the service stable, but your experience also depends on things outside our control, such as your internet line, your device and third-party apps. We cannot promise uninterrupted access.'] },
      { h: '8. Copyright', p: ['We respect the rights of content owners. The [DMCA & Copyright Policy](/dmca/) describes how to raise a concern.'] },
      { h: '9. Liability', p: ['To the extent the law allows, Waveliz is not liable for indirect or consequential loss connected to the service. Nothing in these terms limits your statutory consumer rights.'] },
      { h: '10. Changes to these terms', p: ['We may update these terms from time to time. The date at the top shows which version is in force.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Contact', p: [`Questions about these terms? Reach us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'Waveliz Privacy Policy: What We Keep and Why',
    metaDescription: 'Waveliz privacy policy explained: no user accounts, no tracking cookies, forms that only open WhatsApp, the few subscription details we keep and your rights.',
    description: 'What this website and the Waveliz team collect, why we collect it and the choices you have.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy explains how ${operator} handles personal data when you visit ${domain} or get in touch. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. The website', p: ['The site has no customer accounts and does not store what you enter in its forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms run inside your browser and open WhatsApp with a ready-made message. Nothing leaves your device until you press send in WhatsApp.', 'Our hosting provider may process routine technical data, such as an IP address, browser type and requested pages, in order to deliver the site securely.'] },
      { h: '3. Cookies and local storage', p: ['We set no advertising or analytics cookies. One session value stays in your browser so the WhatsApp tip remains closed after you dismiss it. If this ever changes we will update this policy and ask for consent where the law requires it.'] },
      { h: '4. WhatsApp conversations', p: ['When you write to us on WhatsApp we can see your phone number, profile name and messages. We use them to answer you, process orders and provide support. WhatsApp is operated by WhatsApp LLC / Meta, whose own policy covers how messages are handled.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what is necessary: your contact number, your plan with its start and end dates and, for MAG boxes, the MAC address of the device.'] },
      { h: '6. How long we keep data', p: ['Subscription and support records are kept for as long as they are needed to operate the service and meet legal obligations, and are deleted afterwards.'] },
      { h: '7. Sharing', p: ['We never sell personal data. It is passed on only to providers needed to run the service, or when the law requires it.'] },
      { h: '8. Your rights', p: [`To view, correct or delete your data, contact us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you further rights.`] },
      { h: '9. Updates', p: ['This policy may change. The “last updated” date above shows the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'Waveliz Refund Policy: 5-Day Technical Guarantee',
    metaDescription: 'Waveliz refund policy: report a technical fault within 5 days of buying and, if support cannot repair it, request your money back. Steps and limits explained.',
    description: 'When a Waveliz subscription qualifies for a refund and how to request one.',
    sections: [
      { h: '1. Before you buy', p: ['Read the [setup guide](/installation/) for your device and ask the team about compatibility or specific channels before paying. A [free trial](/free-trial/) on request removes most of the guesswork.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault prevents you from using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If it is still unresolved after that period, you may request a refund.` : 'The team confirms the refund period in writing when you order.', 'To request a refund, message us on [WhatsApp](/contact/) with your order details and a short description of the problem.'] },
      { h: '3. When a refund does not apply', p: ['Refunds cover faults on our side that support cannot repair. They are normally not granted when the cause is an internet line below the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Let us try to fix it first', p: ['Most problems, such as [login errors](/support/troubleshooting/#login-error), choosing a player or [buffering](/blog/fix-iptv-buffering/), are solved quickly. Please give the team a chance to help before a refund is processed.'] },
      { h: '5. How the refund is paid', p: ['Approved refunds return through the original payment method where possible. The time it takes depends on that method.'] },
      { h: '6. Your statutory rights', p: ['This policy does not reduce any right you hold under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'Waveliz DMCA and Copyright Policy: Filing a Notice',
    metaDescription: 'Waveliz DMCA and copyright policy: how a rights holder files a notice, the six items it must contain, how counter-notices work and what repeat reports mean.',
    description: 'How rights holders can report a copyright concern to Waveliz, and how counter-notices work.',
    sections: [
      { h: '1. Our approach', p: ['Waveliz respects the rights of content owners and expects customers to do the same. Every copyright notice is reviewed, and a valid one is acted on, which may include removing or disabling access to the material.'] },
      { h: '2. Filing a notice', p: [`Send notices to us on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. Please include:`], list: ['A physical or electronic signature of the rights holder or of a person authorised to act for them', 'A description of the copyrighted work you believe has been infringed', 'The material or channel concerned, described precisely enough for us to locate it', 'Your full name, postal address, telephone number and email address', 'A good-faith statement that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you are entitled to act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you believe material was removed by mistake, you may send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat reports', p: ['We may suspend or end the subscriptions of users who repeatedly infringe copyright.'] },
      { h: '5. Trademarks', p: ['Device, app and channel names on this website belong to their respective owners and appear only to describe [compatibility](/devices/). Mentioning them does not imply endorsement.'] },
    ],
  },
};
