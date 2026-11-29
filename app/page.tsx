import Image from 'next/image';
import { getInitialBitcoinSnapshot } from '@/lib/bitcoin-snapshot';
import SupplyHeroModule from './SupplyHeroModule';

const ventures = [
  {
    index: '01',
    title: 'Secret Satoshis Newsletter',
    label: 'Bitcoin market analysis',
    description:
      'A yearly Bitcoin price outlook and weekly market analysis that tracks it, written for long-term investors.',
    href: 'https://newsletter.secretsatoshis.com/',
    cta: 'Read the newsletter',
  },
  {
    index: '02',
    title: 'Agent 21',
    label: 'Bitcoin-native AI agent',
    description:
      'An AI analyst that queries live Bitcoin blocks, real-time Polymarket odds, and Secret Satoshis research—with cited sources on every answer.',
    href: 'https://agent21.secretsatoshis.com/',
    cta: 'Meet Agent 21',
  },
  {
    index: '03',
    title: 'Open-Source Code',
    label: 'Open data and code',
    description:
      'The data, notebooks, charts and models behind the analysis, open on GitHub for anyone to check and reuse.',
    href: 'https://github.com/SecretSatoshis',
    cta: 'View on GitHub',
  },
];

const featuredArticles = [
  {
    category: 'Annual Outlook',
    title: '2026 Bitcoin Price Outlook',
    summary: 'Bear, base, and bull year-end price scenarios tracked in public all year.',
    href: 'https://newsletter.secretsatoshis.com/p/bitcoin-2026-price-outlook',
  },
  {
    category: 'Long-Term Research',
    title: 'Bitcoin Adoption Thesis',
    summary: 'How Bitcoin is gaining adoption as an internet-native network and a form of global money.',
    href: 'https://newsletter.secretsatoshis.com/p/bitcoin-ahead-of-the-curve',
  },
  {
    category: 'Investment Strategy',
    title: 'Should I Buy Bitcoin?',
    summary: 'A data-driven study testing a long-term Bitcoin savings plan across real price history.',
    href: 'https://newsletter.secretsatoshis.com/p/should-i-buy-bitcoin',
  },
];

export default async function Home() {
  const currentYear = new Date().getFullYear();
  const initialBitcoinData = await getInitialBitcoinSnapshot();

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#top" aria-label="Trey Brunson home">
            Trey Brunson<span aria-hidden="true">.</span>
          </a>
          <nav className="header-links" aria-label="External links">
            <a href="https://secretsatoshis.com/" target="_blank" rel="noopener noreferrer">Secret Satoshis <span aria-hidden="true">↗</span></a>
            <a href="https://www.linkedin.com/in/trey-brunson" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
          </nav>
        </div>
      </header>

      <main id="main-content">
        <section className="hero" id="top">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-inner">
            <h1 className="hero-title">
              Focused on <em>Bitcoin</em> and its growing role in finance since 2016.
            </h1>
            <div className="hero-bottom">
              <p>I’m Trey Brunson, founder of Secret Satoshis. After a decade across crypto exchanges, institutional Bitcoin products, and venture fund operations, I publish open Bitcoin market research and build Agent 21.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#work">Explore the work <span aria-hidden="true">↓</span></a>
                <a className="button button-secondary" href="#about">About me</a>
              </div>
            </div>
            <SupplyHeroModule initialData={initialBitcoinData} />
            <div className="hero-foot">
              <span>Experience across</span>
              <div className="company-list" aria-label="Selected companies">
                <strong>Blockchain.com</strong><i aria-hidden="true" /><strong>Grant Thornton</strong><i aria-hidden="true" /><strong>Binance.US</strong><i aria-hidden="true" /><strong>21Shares</strong><i aria-hidden="true" /><strong>Tribe Capital</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="work section-shell" id="work">
          <div className="section-label light-label"><span>01</span>Selected work</div>
          <div className="work-intro">
            <h2>Platforms &amp; projects</h2>
            <p>I build Secret Satoshis—a Bitcoin research publication, the AI analyst Agent 21, and the open-source tools behind them.</p>
          </div>
          <div className="venture-list">
            {ventures.map((venture) => (
              <a className="venture-card" href={venture.href} target="_blank" rel="noopener noreferrer" key={venture.index}>
                <span className="venture-index">{venture.index}</span>
                <div><p className="venture-label">{venture.label}</p><h3>{venture.title}</h3></div>
                <p className="venture-description">{venture.description}</p>
                <span className="venture-link">{venture.cta} <b aria-hidden="true">↗</b></span>
              </a>
            ))}
          </div>
          <div className="essays-block" aria-labelledby="selected-research-heading">
            <div className="essays-head">
              <p className="eyebrow">Selected research</p>
              <h3 id="selected-research-heading">Featured articles</h3>
            </div>
            <div className="essay-list">
              {featuredArticles.map((article) => (
                <a className="essay-card" href={article.href} target="_blank" rel="noopener noreferrer" key={article.href}>
                  <p className="essay-category">{article.category}</p>
                  <h4>{article.title}</h4>
                  <p className="essay-summary">{article.summary}</p>
                  <span className="essay-link">Read article <b aria-hidden="true">↗</b></span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="about section-shell" id="about">
          <div className="section-label"><span>02</span>About</div>
          <div className="about-grid">
            <figure className="portrait-wrap">
              <Image className="portrait" src="/trey-headshot.webp" alt="Portrait of Trey Brunson" width={1213} height={1818} loading="eager" sizes="(max-width: 760px) 100vw, (max-width: 1000px) 76vw, 42vw" />
              <figcaption><span>New York</span><span>Focused on Bitcoin since 2016</span></figcaption>
            </figure>
            <div className="about-copy">
              <p className="eyebrow">About me</p>
              <h2>A decade working in Bitcoin.</h2>
              <p className="about-lead">I got into Bitcoin in 2016 while studying at the University of Delaware. Over the next decade, I’ve worked across management consulting, crypto exchange operations, and institutional Bitcoin products at Blockchain.com, Grant Thornton, Binance.US, and 21Shares—and today I lead crypto operations for Tribe Capital’s venture capital funds.</p>
              <p>I founded <a className="inline-link" href="https://secretsatoshis.com/" target="_blank" rel="noopener noreferrer">Secret Satoshis</a> to help friends, family, and long-term investors make sense of Bitcoin without the noise. Each January I publish a price outlook and track it publicly in my Monday recaps, sharing the underlying data, open-source code, and AI tools so readers can draw their own conclusions.</p>
              <div className="about-links">
                <a className="text-link" href="https://www.linkedin.com/in/trey-brunson" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
                <a className="text-link" href="https://x.com/SecretSatoshis" target="_blank" rel="noopener noreferrer">X (@SecretSatoshis) <span aria-hidden="true">↗</span></a>
                <a className="text-link" href="https://github.com/SecretSatoshis" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
              </div>
            </div>
          </div>
        </section>

        <section className="closing">
          <p className="eyebrow">Follow the research</p>
          <h2>Clear Bitcoin research,{' '}<br /><em>built in the open.</em></h2>
          <p className="closing-support">Read my yearly Bitcoin price outlook and Monday market recaps in the Secret Satoshis Newsletter, or connect with me on LinkedIn.</p>
          <div className="closing-links">
            <a className="button button-primary" href="https://newsletter.secretsatoshis.com/" target="_blank" rel="noopener noreferrer">Subscribe to Secret Satoshis <span aria-hidden="true">↗</span></a>
            <a className="button button-secondary" href="https://www.linkedin.com/in/trey-brunson" target="_blank" rel="noopener noreferrer">Connect on LinkedIn <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="supply-mark" href="#top" aria-label="Back to top"><strong>∞</strong><span>/ 21 Million</span></a>
        <nav className="footer-links" aria-label="Footer links">
          <a href="https://secretsatoshis.com/" target="_blank" rel="noopener noreferrer">Secret Satoshis</a>
          <a href="https://www.linkedin.com/in/trey-brunson" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://x.com/SecretSatoshis" target="_blank" rel="noopener noreferrer">X</a>
          <a href="https://github.com/SecretSatoshis" target="_blank" rel="noopener noreferrer">GitHub</a>
        </nav>
        <span className="copyright">Trey Brunson · © {currentYear}</span>
      </footer>
    </>
  );
}
