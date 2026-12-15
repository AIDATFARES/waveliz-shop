/** Marketing blocks. Every claim in this file must stay true for Waveliz. */

import SIZE from './screen-sizes.json'; // pixel size of each processed capture

const LOGIN = '/support/getting-started/#login-types';

/** Line-up sections (homepage + /channels/). Only the confirmed totals are published, never per-section counts. */
export const categoryTabs = [
  { id: 'all', label: 'Everything' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Movies & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Family & kids' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football, week after week', text: 'League fixtures, cup nights and international tournaments, each kick-off marked in the TV guide so you know what is on before you sit down.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NFL, NBA, MLB and NHL', text: 'American leagues on the national sports networks, plus the extra game-day feeds that show up around busy fixtures.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Racing, boxing and MMA', text: 'Grand Prix weekends and fight cards live in their own folders, so Saturday night is not a scavenger hunt.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A movie library of 200,000+ titles', text: 'Recent releases and old favourites with a cover, a rating and a short synopsis before you press play.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Series split into seasons', text: 'Every show is cut into seasons and episodes, so you can begin at the pilot or pick up right after the last episode you saw.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A 4K corner', text: 'Ultra HD channels and titles are collected together, with Full HD copies close by for slower lines and older sets.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News from morning to midnight', text: 'National and international bulletins all day, and live coverage whenever a big story breaks.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'The major networks and their local affiliates sorted by city, each showing what is airing now and what follows.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries, music and cooking', text: 'Nature, travel, food, reality and music channels for the evenings when no big match is scheduled.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Channels for children', text: 'Cartoon and kids’ channels sit in a folder of their own, which most players let you keep apart from the grown-up groups.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Family movie night', text: 'Animated features and all-ages films in the on-demand library, ready for a rainy Sunday.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Channels from other countries', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, handy in homes where more than one language is spoken.' },
];

export const steps = [
  { n: 1, title: 'Choose your plan', text: 'Pick 1, 2 or 3 screens and a 3, 6 or 12-month card on the [pricing page](/pricing/), or request a [free trial](/free-trial/) before you decide.', href: '/pricing/', cta: 'See the plans' },
  { n: 2, title: 'Message us on WhatsApp', text: `The [order form](/order/) prepares the message for you. Once payment is agreed, your [Xtream, M3U or MAG login](${LOGIN}) arrives in the same chat.`, href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Log in and start watching', text: 'Follow the [guide for your device](/installation/), type in the login and the channel list loads. Stuck anywhere? A real person replies on WhatsApp.', href: '/installation/', cta: 'Find your setup guide' },
];

/** Genuine customer reviews only. Leave empty until real, consented reviews exist. */
export const reviews = [];

/** Player captures shown in the horizontal strip (never in the hero). Captions describe only what is visible. */
export const screenFilters = [
  { id: 'all', label: 'All captures' },
  { id: 'sport', label: 'Live sport' },
  { id: 'vod', label: 'Movies & series' },
];

const S = (name) => `/images/player/${name}.webp`;

export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 960];

export const screens = [
  { id: 'us-football', cat: 'sport', tag: 'American football', image: S('wv-shot-01'), title: 'College football with US sports channels beside it', text: 'A game in progress in the preview window, next to a list of American sports channels and what each one is showing.' },
  { id: 'espn-mlb', cat: 'sport', tag: 'Baseball', image: S('wv-shot-02'), title: 'A Dutch sports group with an MLB opener', text: 'A sport folder in the sidebar, a numbered list of sport channels and an ESPN baseball intro playing.' },
  { id: 'uk-football', cat: 'sport', tag: 'Football', image: S('wv-shot-03'), title: 'A UK football channel group', text: 'A football match in the preview and a long column of UK sport channels with their programme lines.' },
  { id: 'nfl-replay', cat: 'sport', tag: 'American football', image: S('wv-shot-04'), title: 'NFL replay channels, one per game', text: 'An NFL package where every replay has its own entry, with a game on the field in the preview.' },
  { id: 'nba-package', cat: 'sport', tag: 'Basketball', image: S('wv-shot-05'), title: 'An NBA package with a channel for each fixture', text: 'Basketball on the large preview and a list of numbered game channels on the left.' },
  { id: 'hockey', cat: 'sport', tag: 'Ice hockey', image: S('wv-shot-06'), title: 'Hockey with a programme timeline', text: 'An ice hockey game in the player with the timeline of upcoming programmes along the bottom.' },
  { id: 'series-wall', cat: 'vod', tag: 'Series', image: S('wv-shot-07'), title: 'A wall of series under a streaming-service folder', text: 'Rows of series covers with title, year and score, grouped in a 4K series folder on the left.' },
  { id: 'movie-shelf', cat: 'vod', tag: 'Movies', image: S('wv-shot-08'), title: 'A movie shelf with covers and ratings', text: 'A grid of movie covers from the on-demand library, each tagged with its year and rating.' },
  { id: 'mlb-package', cat: 'sport', tag: 'Baseball', image: S('wv-shot-09'), title: 'An MLB package with every game listed', text: 'A pitcher on the preview screen and a column of baseball game entries in the list beside it.' },
  { id: 'cl-replay', cat: 'sport', tag: 'Football', image: S('wv-shot-10'), title: 'European cup replay channels', text: 'A replay open in the player, with numbered replay channels for the competition on the left.' },
  { id: 'movie-playing', cat: 'vod', tag: 'Movies', image: S('wv-shot-11'), title: 'A superhero movie playing in the built-in player', text: 'A film on screen with the movie categories listed in the sidebar and playback controls underneath.' },
  { id: 'cartoon-playing', cat: 'vod', tag: 'Family', image: S('wv-shot-12'), title: 'A cartoon special from the family folder', text: 'An animated special playing in the player, with kids and family categories on the left.' },
];

/** Network and country groups for the channels page (text cards, no screenshots, no per-group counts). */
export const networkGroups = [
  { id: 'usa', title: 'United States', note: 'Network, cable and sports', items: ['ABC, CBS, NBC and FOX affiliates', 'ESPN, FS1 and regional sports', 'CNN, FOX News and MSNBC', 'HBO, Showtime and Starz feeds', 'NFL, NBA, MLB and NHL packages'] },
  { id: 'canada', title: 'Canada', note: 'National and regional', items: ['CBC, CTV and Global stations', 'TSN and Sportsnet', 'Hockey Night match feeds', 'French-language Canadian TV', 'Local city stations'] },
  { id: 'uk-ie', title: 'United Kingdom & Ireland', note: 'Free-to-air and premium', items: ['BBC, ITV and Channel 4 groups', 'Premier League and cup football', 'Rugby, cricket and darts', 'Irish national channels', 'Documentary and drama'] },
  { id: 'europe', title: 'Western & Southern Europe', note: 'Country by country', items: ['France, Belgium and Switzerland', 'Spain and Portugal', 'Italy and Malta', 'Germany, Austria and the Netherlands', 'Nordic and Baltic packages'] },
  { id: 'latam', title: 'Latin America', note: 'Spanish and Portuguese', items: ['Mexico and Central America', 'Argentina, Chile and Colombia', 'Brazil in Portuguese', 'Telenovelas and sport', 'Regional news'] },
  { id: 'world', title: 'Africa, Middle East & Asia', note: 'International groups', items: ['Arabic news and entertainment', 'Turkish drama channels', 'South Asian packages', 'African regional channels', 'East Asian movie groups'] },
];

/** Headline figures (confirmed facts only; see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1–3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp support' },
  { icon: 'globe', value: 'USA · CA · EU', label: 'regions covered' },
];

export const features = [
  { icon: 'spark', title: '4K where the stream has it', text: 'Plenty of channels and titles come in 4K Ultra HD, the rest in Full HD. The final picture also depends on the source, your screen and [your connection](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'A TV guide in the player', text: 'In supported apps the [EPG](/support/troubleshooting/#empty-guide) lists what is on now and next, so you stop flicking through channels to find the game.' },
  { icon: 'devices', title: 'No extra box to buy', text: 'Install a player app on a [device you already have](/devices/): Fire TV, Smart TV, Apple TV, MAG, phone, tablet or computer.' },
  { icon: 'doc', title: 'Xtream, M3U or MAG portal', text: `Use the login your app likes best. The [login types answer](${LOGIN}) explains all three without jargon.` },
  { icon: 'grid', title: 'A list that is easy to scan', text: 'Sport, news, movies, kids and world TV are grouped by type and country, so the [channel line-up](/channels/) reads quickly.' },
  { icon: 'screens', title: 'One, two or three screens', text: 'Decide how many screens play at once. The app can live on more devices; your [plan](/pricing/) only limits simultaneous streams.' },
  { icon: 'chat', title: 'Real people on WhatsApp', text: 'Write to the [support team](/support/) at any hour. Someone looks at your setup and answers with a fix, not a canned reply.' },
  { icon: 'gift', title: 'Try it before you pay', text: 'Request a [free trial](/free-trial/) and judge the picture on your own TV and broadband before spending a cent.' },
];

/** Short reassurances shown next to the plans. */
export const promises = [
  { icon: 'gift', title: 'Free trial on request', text: 'A [free trial](/free-trial/) lets you test Waveliz on your own screen before ordering.' },
  { icon: 'plans', title: 'One price, shown up front', text: '[Every plan](/pricing/) lists its length, screens and full price. No contract and no add-ons afterwards.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and support cannot solve it, the [refund policy](/refund-policy/) covers your first 5 days.' },
  { icon: 'globe', title: 'Built for three regions', text: 'Made for viewers in the USA, Canada and Europe, with channels gathered from around the world.' },
];
