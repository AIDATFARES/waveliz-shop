import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import PosterStrip from '@/components/PosterStrip';
import ScreenGallery from '@/components/ScreenGallery';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { activeDurations, formatMoney, getPrice, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const homeFrom = formatMoney(lowestPlanPrice(1));
const title = 'Waveliz: Best IPTV Subscription for 2027 | Free Trial';
const description =
  'Waveliz IPTV puts 50,000+ channels and 200,000+ VOD movies and series in 4K on your TV, phone or PC. The best IPTV subscription from $35, free trial on request.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const monthly = activeDurations()
    .map((d) => ({ d, p: getPrice(1, d.id).price }))
    .filter((x) => x.p != null)
    .map((x) => x.p / x.d.months);
  const lowestMonthly = monthly.length ? formatMoney(Math.min(...monthly)) : null;
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: full-width photo, soft dark overlay, centred copy */}
      <section className="wv-hero" aria-labelledby="hero-title">
        <Image
          className="wv-hero__bg"
          src="/images/sections/wv-hero-sofa.webp"
          alt="A smiling couple on a grey sofa choosing a channel with the remote, watching TV together with Waveliz IPTV"
          fill
          sizes="100vw"
          priority
          unoptimized
        />
        <div className="wv-hero__shade" aria-hidden="true" />
        <div className="container wv-hero__inner">
          <div className="wv-hero__copy">
            <p className="wv-hero__pill">{homeFrom ? `IPTV plans from ${homeFrom}` : 'Official Waveliz IPTV website'}</p>
            <h1 id="hero-title">Waveliz IPTV: live sport, movies and every show in one subscription</h1>
            <p className="lead">
              Waveliz opens <Link href="/channels/">50,000+ live channels</Link> and a library of 200,000+ movies and series on the screens you already own. Streams reach up to 4K from servers with 99.9% uptime, and each <Link href="/devices/">TV, stick, phone or computer</Link> has its own <Link href="/installation/">setup guide</Link>.
            </p>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary btn--lg">
                View the plans <Icon name="arrow" />
              </Link>
              {facts.freeTrial && (
                <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                  Try it free
                </WhatsAppButton>
              )}
            </div>
            <ul className="wv-hero__points">
              <li><Icon name="spark" /> 4K and Full HD</li>
              <li><Icon name="screens" /> 1, 2 or 3 screens</li>
              <li><Icon name="chat" /> WhatsApp help 24/7</li>
              {lowestMonthly && <li><Icon name="plans" /> From {lowestMonthly} a month</li>}
            </ul>
          </div>
        </div>
      </section>

      {/* Fact board: confirmed facts only (the one section between hero and plans) */}
      <section className="specs" aria-label="Waveliz key facts">
        <ul className="specs__list">
          {highlights.slice(0, 4).map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      {/* Plans */}
      <section className="section section--alt" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="IPTV subscription plans" title="Choose how long, then how many screens" id="plans-title" center>
            Every Waveliz plan includes the full [channel line-up](/channels/), the movie and series library, 4K and Full HD, the TV guide and [support day and night](/support/). The longer the plan, the less each month costs.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="Order, log in, watch: three short steps" id="how-title" center>
            No technician, no dish on the roof and no rented box. A [compatible device](/devices/) and your home internet are all it takes.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Movie and series posters */}
      <section className="section section--alt" aria-labelledby="vod-title">
        <div className="container">
          <SectionHead eyebrow="On demand" title="200,000+ movies and series, ready when you are" id="vod-title">
            Between live matches there is always something to press play on: recent releases, long-running series and family films, each sorted by genre, year and season. See how the library and the live groups fit together on the [channels page](/channels/).
          </SectionHead>
          <PosterStrip />
        </div>
      </section>

      {/* Categories */}
      <section className="section" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="Inside the line-up" title="Live TV by genre, so you find the right channel quickly" id="cats-title">
            Sport, movies, news, kids’ shows and world channels each have their own corner, which keeps tonight’s match or the next episode only a few taps away.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Player capture strip */}
      <section className="section section--alt" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Inside the player" title="See how a Waveliz channel list looks" id="gallery-title">
            Unedited captures from a player app signed in to the service: live games next to their channel lists, plus movie and series shelves. All of it comes with one [Waveliz plan](/pricing/). Tap any capture to enlarge it.
          </SectionHead>
          <ScreenGallery />
        </div>
      </section>

      {/* Screens in the home */}
      <section className="section" aria-labelledby="home-title">
        <div className="container">
          <div className="build-intro">
            <div>
              <span className="eyebrow">One login, every room</span>
              <h2 id="home-title">Pick the number of screens your household really uses</h2>
              <p className="lead">
                With two or three screens, the match can play in the lounge, a series in the bedroom and cartoons on a tablet, all at once under one Waveliz login.
              </p>
              <ul className="check-list">
                <li><Icon name="check" /> <span>Two screens cost 10% less than two separate one-screen plans</span></li>
                <li><Icon name="check" /> <span>Install the app on as many devices as you want; the plan only limits simultaneous streams</span></li>
                <li><Icon name="check" /> <span>Not sure about the length? Read the <Link href="/blog/choose-iptv-plan/">plan guide</Link></span></li>
              </ul>
            </div>
            <ul className="net-grid net-grid--two">
              <li className="net-card"><h3>Lounge</h3><p className="net-card__note">Screen 1</p><ul><li>Live sport in 4K</li><li>Big-screen movie nights</li></ul></li>
              <li className="net-card"><h3>Bedroom</h3><p className="net-card__note">Screen 2</p><ul><li>Series, season by season</li><li>News before bed</li></ul></li>
              <li className="net-card"><h3>On the move</h3><p className="net-card__note">Screen 3</p><ul><li>Phone or tablet</li><li>Cartoons for the kids</li></ul></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Devices */}
      <section className="section section--alt" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="Waveliz runs on the screens in your home" id="devices-title">
            Use it on [Fire TV Stick](/installation/firestick/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) Smart TVs, [Android TV](/installation/android-tv/), Apple TV, MAG boxes, phones, tablets and computers. Every device comes with a step-by-step guide.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">See all devices <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Setup guides</Link>
          </div>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">For resellers</span>
              <h2 id="resell-title">Start your own IPTV business with Waveliz credits</h2>
              <p className="lead">
                Buy credits in bulk, open lines for your customers in your own panel and set the retail price yourself. One credit pays one month of one connection, and packs begin at {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">Reseller program <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Request a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>Your own panel</strong> for creating, renewing and tracking lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packs</strong> from {packs[0].credits} to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A profit calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>A WhatsApp line</strong> straight to the Waveliz team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="Before you subscribe, read these" id="faq-title">
              Short answers to the questions we hear most. The [full FAQ](/faq/) and the [help centre](/support/) go into more detail.
            </SectionHead>
            <div className="faq-foot">
              <p>Another question?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Message the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="Two long reads for new IPTV users" id="blog-title">
            Practical, in-depth articles written by the Waveliz team. All of them live on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.slice(0, 2).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready for your next match night?"
        text="Pick a plan today, or [ask for a free trial](/free-trial/) and check the picture on your own TV first."
        primary={{ href: '/pricing/', label: 'See Waveliz plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Free trial on WhatsApp"
      />
    </>
  );
}
