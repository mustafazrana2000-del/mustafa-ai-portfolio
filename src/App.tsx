import { useEffect, type ReactNode } from 'react'
import { LINKS, NAV } from './content'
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

export default function App() {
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
            <aside className="hero-panel" aria-label="Practice snapshot">
              <p className="panel-kicker">Independent consulting</p>
              <p className="panel-title">From a written brief to a phone-tested result.</p>
              <ul className="panel-list">
                <li>1:1 setup sessions</li>
                <li>Done-for-you website rebuilds</li>
                <li>Tools you can keep running</li>
              </ul>
            </aside>
          </div>
        </section>

        <section className="section" id="about">
          <div className="wrap split">
            <div className="reveal">
              <p className="section-kicker">About</p>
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
              <p className="section-kicker">Offers</p>
              <h2>Clear scope. Transparent pricing in CAD.</h2>
            </div>
            <div className="offer-grid">
              <article className="offer-card">
                <p className="offer-index">01</p>
                <h3>1:1 AI Setup Session</h3>
                <p className="price">$250 CAD · 90–120 minutes</p>
                <p>
                  Live, hands-on session tailored to your actual work. We set up
                  personal AI assistants and Grok bots with scheduled routines, GitHub
                  repos and review loops so you control what ships, an Obsidian
                  workspace your AI can read and write, and reusable prompt sheets and
                  briefs.
                </p>
                <p className="outcome">
                  You leave the call actually using your setup that same day.
                </p>
              </article>
              <article className="offer-card">
                <p className="offer-index">02</p>
                <h3>Done-for-You Website Redesign</h3>
                <p className="price">Starting at $500 CAD</p>
                <p className="founding">Founding rate for first 3 builds</p>
                <p>
                  Full audit of your outdated site plus a modern, scroll-polished
                  rebuild tested across phone (390px), tablet (1024px), and desktop
                  (1440px), then deployed live.
                </p>
                <p className="outcome">
                  Clear scope, fast iteration, and real-device QA before anything goes
                  live.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="work">
          <div className="wrap">
            <div className="section-head reveal">
              <p className="section-kicker">Featured work</p>
              <h2>Builds directed from brief to a working result.</h2>
            </div>

            <article className="work-card work-card-lead">
              <div className="work-meta">
                <span className="pill">In Building Phase</span>
                <span className="work-kind">Co-founded company</span>
              </div>
              <h3>Gecho — Co-Founder & AI Build Lead (In Building Phase)</h3>
              <p>
                Directed the end-to-end AI-powered build stack for an early-stage
                company I co-founded. The work below is still in the building phase.
              </p>
              <ul className="detail-list">
                <li>
                  Multi-agent Grok bot operating system, with specialized bots
                  coordinating sales, growth, finance/legal, and operations
                </li>
                <li>
                  Shared Obsidian + GitHub company knowledge base and structured
                  handoff workflows
                </li>
              </ul>

              <div className="gecho-builds">
                <section className="gecho-build">
                  <h4>Bilingual Scroll-Driven Product Site</h4>
                  <p>
                    EN + Québec French. Three.js, GSAP ScrollTrigger, and Lenis
                    smooth scroll; custom code-drawn 3D iPhone (replacing a heavy
                    2.3 MB model), interactive trade switcher, CSS-3D live chat
                    overlay aligned to the phone glass, original 2D gecko mascot,
                    and mobile GPU/frame-budget optimization.
                  </p>
                  <div className="link-row">
                    <ExternalLink href={LINKS.gechoSite}>www.hellogecho.com</ExternalLink>
                  </div>
                </section>

                <section className="gecho-build">
                  <h4>Illustrated Gecko Story Scenes (Preview)</h4>
                  <p>
                    Seamless 16:9 video loops with pixel-aligned bilingual HTML/CSS
                    overlays; engineered for 60 fps mobile scroll by pivoting from a
                    913 KB WASM rig to hardware-decoded MP4/WebM loops.
                  </p>
                  <div className="link-row">
                    <ExternalLink href={LINKS.gechoScenes}>
                      gecho-gecko-scenes.vercel.app
                    </ExternalLink>
                  </div>
                </section>

                <section className="gecho-build">
                  <h4>Interactive 3D Agent Office (v1 & v2 Previews)</h4>
                  <p>
                    Interactive 3D glass-atrium office with live Open-Meteo weather,
                    day/night lighting, and agent-activity status (also packaged as
                    an Obsidian plugin tab).
                  </p>
                  <div className="link-row">
                    <ExternalLink href={LINKS.gechoOffice}>
                      gecho-office.vercel.app
                    </ExternalLink>
                    <ExternalLink href={LINKS.gechoOfficeV2}>
                      gecho-office-v2-preview.vercel.app
                    </ExternalLink>
                  </div>
                </section>

                <section className="gecho-build">
                  <h4>3D Spatial Knowledge-Graph Obsidian Plugins (Internal Builds)</h4>
                  <p>
                    Interactive 3D vault visualizations: files as buildings, animated
                    link traffic, and orbital knowledge graphs.
                  </p>
                </section>
              </div>
            </article>

            <div className="work-grid">
              <article className="work-card">
                <div className="work-meta">
                  <span className="pill">Redesign Preview</span>
                  <span className="work-kind">Website</span>
                </div>
                <h3>BC Dental Laboratory — Website Redesign</h3>
                <p>
                  Audited an outdated 2017 site (broken SSL warning, not
                  mobile-friendly, no clear contact path) and built two distinct
                  multi-page directions — Home, Products, About, FAQ, Contact — with
                  scroll-driven motion, tested at 390, 1024, and 1440px.
                </p>
                <div className="link-row">
                  <ExternalLink href={LINKS.dentalHub}>Both directions hub</ExternalLink>
                  <ExternalLink href={LINKS.dentalPorcelain}>Porcelain direction</ExternalLink>
                  <ExternalLink href={LINKS.dentalEditorial}>Editorial direction</ExternalLink>
                </div>
              </article>

              <article className="work-card">
                <div className="work-meta">
                  <span className="pill">Concept Preview</span>
                  <span className="work-kind">Spec build</span>
                </div>
                <h3>Local Patisserie — Concept Website</h3>
                <p>
                  Scroll-driven cake showcase concept built from a structured written
                  AI build brief and a GitHub pull-request QA loop.
                </p>
                <div className="link-row">
                  <ExternalLink href={LINKS.patisserie}>Early preview</ExternalLink>
                </div>
              </article>

              <article className="work-card">
                <div className="work-meta">
                  <span className="pill">Native app</span>
                  <span className="work-kind">iPhone</span>
                </div>
                <h3>Illuminated Mushaf — Native iPhone App</h3>
                <p>
                  Native SwiftUI Quran app with zero external packages running live on
                  iPhone, featuring time-of-day courtyard backdrops, animated
                  calligraphy ink, a voice-reactive oil lamp, an interactive Quranic
                  root tree, and a 3D page turn.
                </p>
              </article>

              <article className="work-card">
                <div className="work-meta">
                  <span className="pill">Personal system</span>
                  <span className="work-kind">AI workflow</span>
                </div>
                <h3>Personal Multi-Bot AI System</h3>
                <p>
                  Specialized Grok bot team running 7 scheduled routines: inbox
                  monitoring, weekday AI news digests exported to Google Sheets, social
                  draft generation, and an interactive dashboard.
                </p>
              </article>

              <article className="work-card">
                <div className="work-meta">
                  <span className="pill">1:1 setup</span>
                  <span className="work-kind">Sales workspace</span>
                </div>
                <h3>AI Sales Workspace Blueprint</h3>
                <p>
                  Built a chief-of-staff prompt, setup blueprint, and private GitHub +
                  AI assistant workspace for a sales manager, followed by a live
                  progress review and next-steps spec.
                </p>
              </article>
            </div>

            <div className="more-builds reveal">
              <p className="section-kicker">Additional builds</p>
              <ul className="tag-row">
                <li>Custom animated Mac screensavers</li>
                <li>3D graph view for Obsidian on iPhone</li>
                <li>Mobile game prototypes in Godot 4</li>
                <li>Multi-agent GitHub relay workflow</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section section-tint" id="proof">
          <div className="wrap">
            <div className="section-head reveal">
              <p className="section-kicker">Real-world proof</p>
              <h2>Grounded results, stated plainly.</h2>
            </div>
            <ol className="proof-list">
              <li className="proof-item">
                <span>01</span>
                <p>
                  Turned a skeptical business owner who never believed in AI into
                  someone using it every day for his own business and sales ventures.
                </p>
              </li>
              <li className="proof-item">
                <span>02</span>
                <p>
                  Set up a complete AI sales workspace, chief-of-staff prompt, and
                  private GitHub workflow for a sales manager.
                </p>
              </li>
              <li className="proof-item">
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
            <p className="section-kicker">Contact</p>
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
        </div>
      </footer>
    </>
  )
}
