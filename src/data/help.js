/**
 * Waveliz help centre: topics and short answers.
 * Every topic has its own page (/support/<id>/); answers are anchored
 * sections (#<slug>) so the search box can jump straight to them.
 * Paragraphs accept [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Start here',
    seoTitle: 'Waveliz First Steps: Order, Login and First Channel',
    metaDescription: 'Waveliz first steps for the best IPTV subscription: order on WhatsApp, receive an Xtream, M3U or MAG login and open 50,000+ channels in a player app.',
    intro: 'Everything you need on day one: how an order works, which login you receive, what kind of app to install and how to reach your first channel.',
    articles: [
      {
        slug: 'placing-an-order',
        title: 'How an order works',
        body: [
          'Pick a length and a screen count on the [pricing page](/pricing/) or in the [order form](/order/). Both open WhatsApp with your choice already written, so all you do is press send.',
          'A member of the Waveliz team answers in that chat, confirms the total and the payment steps, then activates your line. No payment is ever taken on this website.',
        ],
      },
      {
        slug: 'login-types',
        title: 'Xtream Codes, M3U or MAG portal: which login do I get?',
        body: [
          'An **Xtream Codes** login has three parts: a server address, a username and a password. Most modern players prefer it because it loads channel groups, the guide, movies and series in one go.',
          'An **M3U link** is a single web address holding the whole playlist, useful for VLC, older apps and some Smart TV players. A **MAG portal** is an address typed into a MAG box, which identifies your box by its MAC address.',
          'Tell us which device you own and we send the login that fits. Each [device guide](/installation/) shows where the details go.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Picking a player app',
        body: [
          'Waveliz plays inside player apps made by independent developers. The right one depends on your hardware, so the team suggests an app that currently behaves well on your model.',
          'Once it is installed, open the [guide for your device](/installation/). You may put the app on any number of devices; your plan only caps how many stream together.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Signing in for the first time',
        body: [
          'Enter the details exactly as sent. Usernames and passwords are case-sensitive, and even a stray space at the end causes an error. The first load downloads the channel list and the guide, which may take a minute or two.',
          'When it finishes, mark your most-watched channels as favourites so they move to the top.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'Requesting the free trial',
        body: [
          'Complete the [free trial form](/free-trial/) with your device, your player and the channels that matter to you. WhatsApp opens with your answers ready to send.',
          'Test access arrives in the chat at no cost, and you only choose a plan if you like what you see. The [plan length guide](/blog/choose-iptv-plan/) lists what to check during the test.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'Waveliz Fixes: Buffering, Login Errors and Empty Guide',
    metaDescription: 'Waveliz troubleshooting for a #1 IPTV service: stop buffering, fix a refused login, an empty TV guide, a dead channel or a crashing app, with 24/7 help.',
    intro: 'Quick remedies for the problems we hear about most. If none of them works, the team answers on WhatsApp at any hour.',
    articles: [
      {
        slug: 'buffering',
        title: 'Freezing or buffering picture',
        body: [
          'Restart the device and the router, then replace Wi-Fi with a network cable. While testing, pause downloads, console updates and other streams in the house.',
          'Also count the screens in your plan: a phone or a second TV still playing in another room uses one. The [buffering guide](/blog/fix-iptv-buffering/) walks through each check in order.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The app rejects my login',
        body: [
          'Type the details by hand instead of pasting them. Watch for capital letters, a zero that is really the letter O, and a missing http:// or port number in the server address.',
          'Still no luck? Send a photo of the screen to the [team](/contact/) and we will check the line and resend the details.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide (EPG) is empty',
        body: [
          'The guide is a separate feed that lists what is on now and next. It often appears a few minutes after the first sign-in. Look for Refresh EPG or Update guide in the player settings and run it once.',
          'Some players only display the guide with an Xtream Codes login. On an M3U link, ask whether another [login type](/support/getting-started/#login-types) would suit you better, and check that the date, time and time zone on the device are correct.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'A single channel will not play',
        body: [
          'Open two or three other channels. If they play, the problem is limited to that channel, so send us its exact name and the group it sits in.',
          'If nothing plays, restart the player and the router and work through the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free up some storage. On a Firestick, a nearly full stick is the usual cause.',
          'If it still closes, reinstall the player or ask the team for a different app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Plans and payments',
    seoTitle: 'Waveliz Billing Help: Renewals, Screens and Refunds',
    metaDescription: 'Waveliz billing help for the best IPTV subscription: renewing, adding screens and the 5-day refund window. Plans from $35 with no automatic renewal.',
    intro: 'Renewals, extra screens, refunds and keeping your login private.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing your plan',
        body: [
          'A plan never renews on its own because this website holds no card details. Message the team before it ends and choose the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding a screen',
        body: [
          'Need one more screen at home? Send your current plan details to the [team](/contact/) and we will explain how to move your line to two or three screens.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Asking for a refund',
        body: [
          'If a technical fault stops you watching and support cannot solve it within 5 days of purchase, you can request a refund. The exact terms are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login is meant for your own household. Do not post it online or give it to people outside your home: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the help-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
