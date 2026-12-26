import { useEffect, useState, type ReactNode } from 'react'
import {
  DENTAL_DIRECTIONS,
  GECHO_TABS,
  LINKS,
  NAV,
  PREVIEWS,
} from './content'
import { startMotion } from './motion'

function ExternalLink({
  href,
  children,
  className,
}: {
  href: string
  children: ReactNode
  className?: string
}) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

function BrowserFrame({
  url,
  children,
}: {
  url: string
  children: ReactNode
}) {
  return (
    <div className="browser">
      <div className="browser-bar" aria-hidden="true">
        <span className="browser-dot" />
        <span className="browser-dot" />
        <span className="browser-dot" />
        <span className="browser-url">{url}</span>
      </div>
      <div className="browser-screen">{children}</div>
    </div>
  )
}

export default function App() {
  const [gechoTab, setGechoTab] = useState(0)
  const [dentalDir, setDentalDir] = useState(0)
  const activeGecho = GECHO_TABS[gechoTab]
  const activeDental = DENTAL_DIRECTIONS[dentalDir]

  useEffect(() => startMotion(), [])

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <div className="wrap header-inner">
          <a className="brand" href="#top">
            <span className="brand-name">Mustafa Rana</span>
            <span className="brand-role">AI Setup & Workflow Consultant</span>
          </a>
          <nav className="nav" aria-label="Primary">
            {NAV.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="scroll-progress" aria-hidden="true">
          <span />
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Mustafa Rana · New Westminster, BC</p>
              <h1>I set up AI tools that do real work, and I teach you to run them.</h1>
              <p className="lede">
                1:1 AI setup sessions and done-for-you websites for founders, sales
                pros, and small businesses. Built on nights and weekends.
              </p>
              <div className="cta-row">
                <ExternalLink className="btn btn-primary" href={LINKS.linkedin}>
                  Message on LinkedIn
                </ExternalLink>
                <ExternalLink className="btn btn-ghost" href={LINKS.email}>
                  Email Mustafa
                </ExternalLink>
              </div>
            </div>

            <figure className="hero-showcase">
              <div className="hero-stack">
                <div className="hero-layer hero-layer-back" data-depth="10">
                  <img
                    className="preview-dental"
                    src={PREVIEWS.dentalEditorial}
                    alt="Redesign preview of a dental laboratory website"
                    width={1440}
                    height={900}
                  />
                </div>
                <div className="hero-layer hero-layer-mid" data-depth="18">
                  <img
                    className="preview-patisserie"
                    src={PREVIEWS.patisserie}
                    alt="Concept preview of a local patisserie website"
                    width={1440}
                    height={900}
                  />
                </div>
                <div className="hero-layer hero-layer-front" data-depth="28">
                  <img
                    className="preview-gecho"
                    src={PREVIEWS.gechoSite}
                    alt="Live preview of the Gecho product site"
                    width={1440}
                    height={900}
                  />
                </div>
              </div>
              <figcaption>Selected Live Builds · 2026</figcaption>
            </figure>
          </div>
        </section>

        <section className="section" id="about">
          <div className="wrap split">
            <div className="reveal">
              <p className="section-kicker">
                <span>01</span> About
              </p>
              <h2>Practical setup, taught in plain English.</h2>
            </div>
            <div className="prose reveal">
              <p>
                Based in New Westminster, BC, in sales since 2019—spotting what a
                business actually needs and building something practical that fixes it.
              </p>
              <p>
                Instead of selling AI theory, I direct modern AI tools (Grok Bot, Codex,
                GitHub, Vercel, Obsidian) from a written brief to a finished,
                phone-tested result—and either set it up for you or teach you to run it
                yourself.
              </p>
            </div>
          </div>
        </section>

        <section className="section section-tint" id="offers">
          <div className="wrap">
            <div className="section-head reveal">
              <p className="section-kicker">
                <span>02</span> Offers
              </p>
              <h2>Clear scope. Transparent pricing in CAD.</h2>
            </div>
            <div className="offer-grid">
              <article className="offer-card reveal">
                <p className="offer-index">01</p>
                <h3>1:1 AI Setup Session</h3>
                <p className="price-figure">
                  $250 <span>CAD</span>
                </p>
                <p className="price-meta">90–120 minutes</p>
                <ul className="deliverables">
                  <li>Personal AI assistants and Grok bots with scheduled routines</li>
                  <li>GitHub repos and review loops so you control what ships</li>
                  <li>An Obsidian workspace your AI can read and write</li>
                  <li>Reusable prompt sheets and briefs</li>
                </ul>
                <p className="outcome">
                  You leave the call actually using your setup that same day.
                </p>
                <ExternalLink className="btn btn-primary" href={LINKS.linkedin}>
                  Book a session
                </ExternalLink>
              </article>

              <article className="offer-card reveal">
                <p className="offer-index">02</p>
                <h3>Done-for-You Website Redesign</h3>
                <p className="price-figure">
                  Starting at $500 <span>CAD</span>
                </p>
                <p className="founding">Founding rate for first 3 builds</p>
                <ul className="deliverables">
                  <li>Full audit of an outdated site</li>
                  <li>Modern, scroll-polished rebuild</li>
                  <li>Tested at 390px, 1024px, and 1440px</li>
                  <li>Deployed live after real-device QA</li>
                </ul>
                <p className="outcome">
                  Clear scope, fast iteration, and real-device QA before anything goes
                  live.
                </p>
                <ExternalLink className="btn btn-ghost" href={LINKS.email}>
                  Ask about a rebuild
                </ExternalLink>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="work">
          <div className="wrap">
            <div className="section-head reveal">
              <p className="section-kicker">
                <span>03</span> Featured work
              </p>
              <h2>Builds directed from brief to a working result.</h2>
            </div>

            <article className="showcase" id="gecho">
              <div className="showcase-intro reveal">
                <p className="work-index">01</p>
                <div>
                  <div className="work-meta">
                    <span className="pill">In Building Phase</span>
                    <span className="work-kind">Co-founded company</span>
                  </div>
                  <h3>Gecho — Co-Founder & AI Build Lead</h3>
                  <p>
                    Directed the end-to-end AI-powered build stack for an early-stage
                    company I co-founded. The work below is still in the building phase.
                  </p>
                </div>
              </div>

              <div className="stage reveal">
                <div className="stage-tabs" role="tablist" aria-label="Gecho live builds">
                  {GECHO_TABS.map((tab, index) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      id={`gecho-tab-${tab.id}`}
                      aria-selected={gechoTab === index}
                      aria-controls="gecho-panel"
                      className={gechoTab === index ? 'is-active' : undefined}
                      onClick={() => setGechoTab(index)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div
                  className="stage-panel"
                  id="gecho-panel"
                  role="tabpanel"
                  aria-labelledby={`gecho-tab-${activeGecho.id}`}
                >
                  <BrowserFrame url={activeGecho.frameUrl}>
                    <div className="crossfade">
                      {GECHO_TABS.map((tab, index) => (
                        <img
                          key={tab.id}
                          src={tab.image}
                          alt={tab.alt}
                          className={`${gechoTab === index ? 'is-active' : ''} preview-${tab.id}`}
                          width={1440}
                          height={900}
                        />
                      ))}
                    </div>
                  </BrowserFrame>

                  <div className="stage-caption">
                    <p>{activeGecho.highlight}</p>
                    <div className="link-row">
                      <ExternalLink className="btn btn-primary" href={activeGecho.href}>
                        {activeGecho.linkLabel}
                      </ExternalLink>
                      {activeGecho.id === 'office' ? (
                        <ExternalLink className="text-link" href={LINKS.gechoOffice}>
                          Office v1 preview
                        </ExternalLink>
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>

              <ul className="meta-strip reveal">
                <li>
                  <span>01</span>
                  <strong>Multi-bot ops system</strong>
                  <p>Specialized bots coordinating sales, growth, finance, and operations.</p>
                </li>
                <li>
                  <span>02</span>
                  <strong>Obsidian + GitHub vault</strong>
                  <p>Shared company knowledge base and structured handoff workflows.</p>
                </li>
                <li>
                  <span>03</span>
                  <strong>3D spatial graph plugins</strong>
                  <p>Files as buildings, animated link traffic, and orbital knowledge graphs.</p>
                </li>
              </ul>
            </article>

            <article className="showcase" id="dental">
              <div className="showcase-intro reveal">
                <p className="work-index">02</p>
                <div>
                  <div className="work-meta">
                    <span className="pill">Redesign Preview</span>
                    <span className="work-kind">Website</span>
                  </div>
                  <h3>BC Dental Laboratory — Redesign Preview</h3>
                  <p>
                    Audited an outdated 2017 site and built two distinct multi-page
                    directions — Home, Products, About, FAQ, Contact — with scroll-driven
                    motion, tested at 390, 1024, and 1440px.
                  </p>
                </div>
              </div>

              <div className="stage reveal">
                <div
                  className="stage-tabs"
                  role="tablist"
                  aria-label="Dental redesign directions"
                >
                  {DENTAL_DIRECTIONS.map((direction, index) => (
                    <button
                      key={direction.id}
                      type="button"
                      role="tab"
                      id={`dental-tab-${direction.id}`}
                      aria-selected={dentalDir === index}
                      aria-controls="dental-panel"
                      className={dentalDir === index ? 'is-active' : undefined}
                      onClick={() => setDentalDir(index)}
                    >
                      {direction.label}
                    </button>
                  ))}
                </div>

                <div
                  className="stage-panel"
                  id="dental-panel"
                  role="tabpanel"
                  aria-labelledby={`dental-tab-${activeDental.id}`}
                >
                  <BrowserFrame url={activeDental.frameUrl}>
                    <div className="crossfade">
                      {DENTAL_DIRECTIONS.map((direction, index) => (
                        <img
                          key={direction.id}
                          className={`${dentalDir === index ? 'is-active' : ''} preview-dental`}
                          src={direction.image}
                          alt={direction.alt}
                          width={1440}
                          height={900}
                        />
                      ))}
                    </div>
                  </BrowserFrame>

                  <div className="stage-caption">
                    <p>
                      Switch directions in place, then open the live redesign preview
                      that matches the frame.
                    </p>
                    <div className="link-row">
                      <ExternalLink className="btn btn-primary" href={LINKS.dentalPorcelain}>
                        Porcelain
                      </ExternalLink>
                      <ExternalLink className="btn btn-ghost" href={LINKS.dentalEditorial}>
                        Editorial
                      </ExternalLink>
                      <ExternalLink className="text-link" href={LINKS.dentalHub}>
                        Both directions hub
                      </ExternalLink>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            <article className="showcase showcase-split" id="patisserie">
              <div className="split-media reveal">
                <BrowserFrame url="concept preview">
                  <img
                    className="parallax-media preview-patisserie"
                    src={PREVIEWS.patisserie}
                    alt="Local patisserie concept website, live preview"
                    width={1440}
                    height={900}
                  />
                </BrowserFrame>
              </div>
              <div className="split-copy reveal">
                <p className="work-index">03</p>
                <div className="work-meta">
                  <span className="pill">Concept Preview</span>
                  <span className="work-kind">Spec build</span>
                </div>
                <h3>Local Patisserie — Concept Preview</h3>
                <p>
                  Scroll-driven cake showcase concept built from a structured written
                  AI build brief and a GitHub pull-request QA loop.
                </p>
                <ExternalLink className="btn btn-primary" href={LINKS.patisserie}>
                  Open concept preview
                </ExternalLink>
              </div>
            </article>

            <article className="showcase" id="systems">
              <div className="showcase-intro reveal">
                <p className="work-index">04</p>
                <div>
                  <div className="work-meta">
                    <span className="work-kind">Systems & native builds</span>
                  </div>
                  <h3>Systems & Native Builds</h3>
                  <p>
                    Personal tools and client setups, built to be used after the first
                    session.
                  </p>
                </div>
              </div>

              <ol className="system-list">
                <li className="reveal">
                  <span>01</span>
                  <div>
                    <p className="work-kind">Native app · iPhone</p>
                    <h4>Illuminated Mushaf</h4>
                    <p>
                      Native SwiftUI Quran app with zero external packages running live
                      on iPhone, featuring time-of-day courtyard backdrops, animated
                      calligraphy ink, a voice-reactive oil lamp, an interactive Quranic
                      root tree, and a 3D page turn.
                    </p>
                  </div>
                </li>
                <li className="reveal">
                  <span>02</span>
                  <div>
                    <p className="work-kind">Personal system · 7 routines</p>
                    <h4>Personal Multi-Bot AI System</h4>
                    <p>
                      Specialized Grok bot team running 7 scheduled routines: inbox
                      monitoring, weekday AI news digests exported to Google Sheets,
                      social draft generation, and an interactive dashboard.
                    </p>
                  </div>
                </li>
                <li className="reveal">
                  <span>03</span>
                  <div>
                    <p className="work-kind">1:1 setup · Sales workspace</p>
                    <h4>AI Sales Workspace Blueprint</h4>
                    <p>
                      Built a chief-of-staff prompt, setup blueprint, and private GitHub
                      + AI assistant workspace for a sales manager, followed by a live
                      progress review and next-steps spec.
                    </p>
                  </div>
                </li>
                <li className="reveal">
                  <span>04</span>
                  <div>
                    <p className="work-kind">Additional builds</p>
                    <h4>Further experiments</h4>
                    <ul className="plain-list">
                      <li>Custom animated Mac screensavers</li>
                      <li>3D graph view for Obsidian on iPhone</li>
                      <li>Mobile game prototypes in Godot 4</li>
                      <li>Multi-agent GitHub relay workflow</li>
                    </ul>
                  </div>
                </li>
              </ol>
            </article>
          </div>
        </section>

        <section className="section section-tint" id="proof">
          <div className="wrap">
            <div className="section-head reveal">
              <p className="section-kicker">
                <span>04</span> Real-world proof
              </p>
              <h2>Grounded results, stated plainly.</h2>
            </div>
            <blockquote className="pull-quote reveal">
              Practical setup, used the same day.
            </blockquote>
            <ol className="proof-list">
              <li className="proof-item reveal">
                <span>01</span>
                <p>
                  Turned a skeptical business owner who never believed in AI into
                  someone using it every day for his own business and sales ventures.
                </p>
              </li>
              <li className="proof-item reveal">
                <span>02</span>
                <p>
                  Set up a complete AI sales workspace, chief-of-staff prompt, and
                  private GitHub workflow for a sales manager.
                </p>
              </li>
              <li className="proof-item reveal">
                <span>03</span>
                <p>
                  Taught a peer how to build and ship with AI—he immediately saw it as
                  a paid service worth charging for and is already talking to a
                  potential client.
                </p>
              </li>
            </ol>
          </div>
        </section>

        <section className="section contact" id="contact">
          <div className="wrap contact-inner reveal">
            <p className="section-kicker">
              <span>05</span> Contact
            </p>
            <h2>
              Want AI tools set up for your work, or a clean rebuild of your website?
              Reach out and tell me what you’re looking to build.
            </h2>
            <div className="cta-row">
              <ExternalLink className="btn btn-primary" href={LINKS.linkedin}>
                LinkedIn
              </ExternalLink>
              <ExternalLink className="btn btn-ghost" href={LINKS.email}>
                mustafazrana22@gmail.com
              </ExternalLink>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <p>© 2026 Mustafa Rana · New Westminster, BC</p>
          <p>AI Setup & Workflow Consultant</p>
        </div>
      </footer>
    </>
  )
}
