import ExperienceSection from '@/components/ExperienceSection';
import SkillsEcosystem from '@/components/SkillsEcosystem';
import { FEATURED_WORK, PROFILE } from '@/data/portfolio';

const FEATURED_FOUR = [
  FEATURED_WORK[0],
  FEATURED_WORK[1],
  FEATURED_WORK[2],
  FEATURED_WORK[3],
];

export default function HomePage() {
  return (
    <>
      <header className="nav nav--split">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">
            Skip to content
          </a>
          <a className="nav__logo" href="#top">
            <span className="mark mark--initial" aria-hidden="true">
              G
            </span>
            {PROFILE.name}
          </a>
          <nav className="nav__links" aria-label="Main">
            <div className="nav__item">
              <a className="nav__link" href="#about">
                About
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#work">
                Work
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#experience">
                Experience
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#skills">
                Skills
              </a>
            </div>
          </nav>
          <div className="nav__actions">
            <a
              className="nav__link"
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              className="btn btn--primary"
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Connect on LinkedIn
            </a>
          </div>
          <button
            className="nav__toggle"
            type="button"
            aria-expanded="false"
            aria-label="Menu"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path
                d="M2 5h14M2 13h14"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </header>

      <main id="top">
        <section
          className="hero hero--statement"
          data-enter=""
          aria-labelledby="hero-h"
        >
          <div className="wrap">
            <div className="hero-text hero__in">
              <div className="hero__top">
                <div className="hero__text">
                  <p className="hero__kicker">
                    <span className="dot" aria-hidden="true" />
                    {PROFILE.location} · Nurture Next Consulting LLC
                  </p>
                  <h1 id="hero-h">{PROFILE.name}</h1>
                  <p className="hero__lead">
                    Founder and Forward Deployed Builder for enterprise AI,
                    automation, and strategic partnerships.
                  </p>
                  <div className="btn-row">
                    <a
                      className="btn btn--primary"
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Connect on LinkedIn
                      <svg
                        className="m-arrow"
                        viewBox="0 0 12 12"
                        aria-hidden="true"
                      >
                        <path className="m-arrow__stem" d="M1 6h8" />
                        <path
                          className="m-arrow__head"
                          d="M4.5 2.5 8 6l-3.5 3.5"
                        />
                      </svg>
                    </a>
                    <a
                      className="btn btn--secondary"
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Visit GitHub
                    </a>
                  </div>
                </div>
                <img
                  className="hero__portrait"
                  src="/images/ganesan.webp"
                  alt={`Portrait of ${PROFILE.name}`}
                  width={1024}
                  height={768}
                  fetchPriority="high"
                />
              </div>

              <dl className="hero__facts">
                {PROFILE.heroFacts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section
          id="about"
          className="section statement-section section-surface"
          data-moment="word-highlight"
          aria-labelledby="about-h"
        >
          <div className="wrap">
            <div className="section-head">
              <h2 id="about-h">About me</h2>
            </div>
            <p className="mo-wh__text">
              I am the Founder and AI Builder at{' '}
              <strong>Nurture Next Consulting LLC</strong> in the San Francisco
              Bay Area, working with startups and enterprises on AI automation,
              product development, and strategic partnerships. Previously, I
              served as Head of Partnerships and Partner Solutions at Kognitos,
              Director of Solutions Architecture and Services at UiPath, and
              spent over 17 years in product management and enterprise
              architecture leadership roles at SAP. I hold a Bachelor of
              Engineering in Computer Science from PSG College of Technology and
              focus on AI agents, enterprise automation, SAP ecosystems, and
              user experience.
            </p>
          </div>
        </section>

        <section id="work" className="section" aria-labelledby="work-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="work-h">Featured work</h2>
              <p className="t-lead muted mt-3 max-w-[56ch]">
                Selected enterprise builds, integrations, and product programs from my career.
              </p>
            </div>
            <div className="grid">
              {FEATURED_FOUR.map((item) => (
                <article key={item.id} className="work-card span-6">
                  <div>
                    <p className="work-card__meta">
                      {item.organization} · {item.period}
                    </p>
                    <h3>{item.title}</h3>
                    <p className="work-card__summary">{item.summary}</p>
                  </div>
                  <p className="work-card__outcome">{item.outcome}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <ExperienceSection />

        <SkillsEcosystem />
      </main>

      <footer id="contact" className="footer closing" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--type">
            <div className="section-head">
              <h2 id="close-h">Contact and profiles</h2>
              <p className="t-lead muted mt-3 max-w-[50ch]">
                Reach out on LinkedIn for AI consulting, startup advisory, or partnership conversations.
              </p>
            </div>
            <div className="btn-row">
              <a
                className="btn btn--primary btn--xl"
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Connect on LinkedIn
                <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                  <path className="m-arrow__stem" d="M1 6h8" />
                  <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
                </svg>
              </a>
              <a
                className="btn btn--secondary"
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit GitHub
              </a>
            </div>
          </div>

          <div className="closing__links">
            <div className="grid">
              <div className="span-6 stack-5">
                <a className="nav__logo" href="#top">
                  <span className="mark mark--initial" aria-hidden="true">
                    G
                  </span>
                  {PROFILE.name}
                </a>
                <p className="footer__lede">
                  {PROFILE.headline} · {PROFILE.location}
                </p>
              </div>
              <div className="span-3">
                <h3 className="t-label">Sections</h3>
                <ul className="footer__col mt-3">
                  <li>
                    <a href="#about">About</a>
                  </li>
                  <li>
                    <a href="#work">Featured work</a>
                  </li>
                  <li>
                    <a href="#experience">Experience</a>
                  </li>
                  <li>
                    <a href="#skills">Skills</a>
                  </li>
                </ul>
              </div>
              <div className="span-3">
                <h3 className="t-label">Profiles</h3>
                <ul className="footer__col mt-3">
                  <li>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="footer__legal">
              <span>&copy; 2026 {PROFILE.name}</span>
              <span>Product names and logos are trademarks of their owners</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
