import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import PosterStrip from '@/components/PosterStrip';
import ScreenGallery from '@/components/ScreenGallery';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { categories, categoryTabs, networkGroups } from '@/data/content';
import { serviceStats } from '@/lib/stats';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Waveliz Channels: 50,000+ Live TV and 200,000+ VOD';
const description =
  'Waveliz channel guide: the best IPTV subscription for sport, news, kids and world TV, with 50,000+ channels and 200,000+ VOD in 4K, plus an EPG.';
const path = '/channels/';

export const metadata = buildMetadata({ title, description, path });

export default function ChannelsPage() {
  const crumbs = [{ name: 'Channels', path }];
  const groups = categoryTabs.filter((t) => t.id !== 'all').map((t) => ({ ...t, items: categories.filter((c) => c.tab === t.id) }));
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Channels & library"
        title="Waveliz channels: 50,000+ live, 200,000+ on demand"
        lead="Waveliz sorts its line-up by genre and by country, so live sport, news, children’s TV and world packages stay close at hand. Everything is included in every [plan](/pricing/), in 4K or Full HD, with the TV guide."
      />

      <section className="section section--tight" aria-labelledby="numbers-title">
        <div className="container">
          <SectionHead eyebrow="The line-up in numbers" title="What one Waveliz login opens" id="numbers-title">
            The totals below are the confirmed figures. Individual channel packages change over time, so this page explains how everything is arranged instead of printing a list that goes stale.
          </SectionHead>
          <ul className="stat-tiles">
            {serviceStats().map((s) => (
              <li key={s.label}><strong>{s.value}</strong> <span>{s.label}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="regions-title">
        <div className="container">
          <SectionHead eyebrow="By country" title="Channel groups from six parts of the world" id="regions-title">
            Look for your own country first, then browse the neighbours. These cards describe the kind of channels in each region; if you hunt for one name, [ask us](/contact/) or look during a [free trial](/free-trial/).
          </SectionHead>
          <ul className="net-grid">
            {networkGroups.map((g) => (
              <Reveal as="li" key={g.id} className="net-card">
                <h3>{g.title}</h3>
                <p className="net-card__note">{g.note}</p>
                <ul>
                  {g.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="groups-title">
        <div className="container">
          <SectionHead eyebrow="By genre" title="Five areas, one login" id="groups-title">
            Besides countries, the line-up is grouped by what you feel like watching. Each area below has a folder of its own in the player.
          </SectionHead>
          <div className="channel-groups">
            {groups.map((g) => (
              <Reveal key={g.id} className="channel-group">
                <h3 className="channel-group__title">{g.label}</h3>
                <ul>
                  {g.items.map((c) => (
                    <li key={c.id} className={`bento__card bento__card--${c.tone} bento__card--static`}>
                      <div className="bento__head">
                        <span className="bento__icon"><Icon name={c.icon} /></span>
                        <h4 className="bento__title">{c.title}</h4>
                      </div>
                      <p>{c.text}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="vod-title">
        <div className="container">
          <SectionHead eyebrow="On demand" title="A library of movies and series" id="vod-title">
            Past the live channels sits the on-demand library with 200,000+ movies and series, sorted by genre, year and season.
          </SectionHead>
          <PosterStrip />
        </div>
      </section>

      <section className="section" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Player captures" title="The line-up as it appears in the player" id="gallery-title">
            Every picture is an unedited capture from a player app signed in to the service. Filter by type, then open any tile at full size.
          </SectionHead>
          <ScreenGallery filters />
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="quality-title">
        <div className="container">
          <SectionHead eyebrow="Picture and guide" title="What you can expect on screen" id="quality-title" />
          <ul className="check-list check-list--big">
            <li><Icon name="check" /> <span><strong>4K and Full HD.</strong> Many channels and titles play in 4K, the rest in Full HD. Your connection and device set the ceiling, as the <Link href="/blog/fix-iptv-buffering/">buffering guide</Link> shows.</span></li>
            <li><Icon name="check" /> <span><strong>A TV guide that works.</strong> Players with EPG support list what is on now and next. If yours is empty, try the <Link href="/support/troubleshooting/#empty-guide">guide fix</Link>.</span></li>
            <li><Icon name="check" /> <span><strong>99.9% server uptime.</strong> Capacity is planned around busy evenings and big events. If one channel misbehaves, the <Link href="/support/troubleshooting/">troubleshooting page</Link> explains what to check.</span></li>
          </ul>
          <div className="btn-row" style={{ marginTop: 28 }}>
            <Link href="/pricing/" className="btn btn--primary">Compare plans <Icon name="arrow" /></Link>
            <WhatsAppButton message={whatsappMessages.channels} variant="outline">Check a channel</WhatsAppButton>
          </div>
        </div>
      </section>

      <CtaBand
        title="Not sure your favourite channel is in?"
        text="Ask before you buy, or find out yourself during a [free trial](/free-trial/)."
        primary={{ href: '/pricing/', label: 'View Waveliz plans' }}
        whatsappMessage={whatsappMessages.channels}
        whatsappLabel="Check a channel"
      />
    </>
  );
}
