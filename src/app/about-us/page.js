import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Waveliz IPTV: About the Team Behind the Service';
const description =
  'Waveliz IPTV, also known as Wave Liz: a best-value IPTV service for the USA, Canada and Europe with 50,000+ channels and 200,000+ VOD in 4K.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Nothing hidden', text: 'Prices, setup guides and [policies](/terms-of-service/) are all public on this site, so you choose with the full picture.' },
  { icon: 'devices', title: 'No new hardware', text: 'Waveliz works on the [devices you already own](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'One guide per device', text: 'Each [setup guide](/installation/) covers a single device, so you only read the steps that apply to you.' },
  { icon: 'chat', title: 'People, not scripts', text: 'Your message reaches a team member who looks at your actual setup. Begin on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About Waveliz"
        lead="Waveliz is a [4K IPTV service](/features/) for people who want live TV, sport and movies when it suits them, with no cable contract, no dish and no technical background needed. You will also see the name typed as Waveliz IPTV, Waveliz TV or Wave Liz."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="fact-panel">
              <strong>USA · Canada · Europe</strong>
              <span>the regions Waveliz is built for</span>
            </div>
          </div>
          <div className="prose">
            <h2>What Waveliz gives you</h2>
            <p>
              Waveliz delivers live channels and an on-demand library over your internet connection, in up to 4K. Install a player on a <Link href="/devices/">device you already have</Link>, enter the login we send and the complete line-up appears, sorted by genre and country.
            </p>
            <h2>Why it is built this way</h2>
            <p>
              Few homes share one screen anymore. The match is on in the lounge, a drama runs on a tablet and the news plays on a phone, often at the same time. Waveliz is designed around that: <Link href="/pricing/">plans that are easy to read</Link>, a <Link href="/free-trial/">free trial</Link> before you commit and support that never assumes you know what an M3U link is.
            </p>
            <h2>About the name</h2>
            <p>
              Waveliz is one word, but people search for it in several ways: Waveliz IPTV, Waveliz TV or two words, Wave Liz. They all lead to this website, waveliz.shop.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="Waveliz in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="How we work" title="What matters to us" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="prose">
            <h2>Made for viewers in three regions</h2>
            <p>
              Waveliz serves homes in the USA, Canada and Europe, with national and local channels from those regions next to packages from the rest of the world. Looking for something particular? Read the <Link href="/channels/">channels page</Link> or send us your list.
            </p>
            <h2>For resellers</h2>
            <p>
              Independent sellers can offer Waveliz to their own customers through the <Link href="/reseller/">reseller program</Link>, with a personal panel and credit packs.
            </p>
            <h2>For content owners</h2>
            <p>
              Our <Link href="/dmca/">copyright policy</Link> is public, and valid notices from rights holders are acted upon.
            </p>
            <div className="btn-row" style={{ marginTop: 32 }}>
              <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
              <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Got a question first?" text="Message us on WhatsApp before you buy. Many answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
