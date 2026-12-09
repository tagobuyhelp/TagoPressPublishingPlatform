import { useEffect, useState } from "react";

type IconName =
  | "arrow"
  | "check"
  | "chevron"
  | "domain"
  | "globe"
  | "layers"
  | "media"
  | "menu"
  | "pen"
  | "spark"
  | "wallet"
  | "x";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m14 7 5 5-5 5" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    domain: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.4 2.5 3.6 5.5 3.6 9s-1.2 6.5-3.6 9c-2.4-2.5-3.6-5.5-3.6-9S9.6 5.5 12 3Z" />
      </>
    ),
    layers: (
      <>
        <path d="m12 3-9 5 9 5 9-5-9-5Z" />
        <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
      </>
    ),
    media: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <circle cx="8.5" cy="9" r="1.5" />
        <path d="m21 15-5-5L5 20" />
      </>
    ),
    menu: (
      <>
        <path d="M4 7h16M4 12h16M4 17h16" />
      </>
    ),
    pen: (
      <>
        <path d="m15 5 4 4L8 20H4v-4L15 5Z" />
        <path d="m13 7 4 4" />
      </>
    ),
    spark: (
      <>
        <path d="m12 3 1.3 4.2a5 5 0 0 0 3.3 3.3L21 12l-4.4 1.5a5 5 0 0 0-3.3 3.3L12 21l-1.3-4.2a5 5 0 0 0-3.3-3.3L3 12l4.4-1.5a5 5 0 0 0 3.3-3.3L12 3Z" />
      </>
    ),
    wallet: (
      <>
        <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4H18v16H6a2 2 0 0 1-2-2V6.5Z" />
        <path d="M4 7h14M15 11h6v5h-6a2.5 2.5 0 0 1 0-5Z" />
      </>
    ),
    x: (
      <>
        <path d="m6 6 12 12M18 6 6 18" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

const tourModules = [
  {
    number: "01",
    short: "AI Newsroom",
    title: "AI Newsroom & Content Writer",
    text: "Draft, rewrite, summarize & optimize with SEO titles, meta descriptions & schema.",
    icon: "pen" as IconName,
    label: "AI ARTICLE DRAFT",
  },
  {
    number: "02",
    short: "Multilingual",
    title: "Multilingual Publishing Engine",
    text: "Linked Bengali, Hindi, Tamil & English editions with 1-click AI translation & editorial review.",
    icon: "globe" as IconName,
    label: "4 LINKED EDITIONS",
  },
  {
    number: "03",
    short: "Media wallet",
    title: "Separate AI Media Credit Wallet",
    text: "Pre-flight credit quotes for AI images & video, rechargeable anytime.",
    icon: "wallet" as IconName,
    label: "CREDIT ESTIMATE",
  },
  {
    number: "04",
    short: "Themes & DNS",
    title: "Theme Registry & Custom Domains",
    text: "5 free themes included, live customization, guided DNS & automated SSL.",
    icon: "layers" as IconName,
    label: "LIVE THEME PREVIEW",
  },
  {
    number: "05",
    short: "Billing",
    title: "Centralized Billing & Guarantee",
    text: "GST-ready invoices, 1-month paid starter entry, and 7-day money-back protection.",
    icon: "check" as IconName,
    label: "BILLING OVERVIEW",
  },
];

const cycles = [
  { key: "monthly", label: "Monthly", discount: "" },
  { key: "quarterly", label: "Quarterly", discount: "5% OFF" },
  { key: "half", label: "Half-Yearly", discount: "10% OFF" },
  { key: "yearly", label: "Yearly", discount: "17% OFF" },
] as const;

type CycleKey = (typeof cycles)[number]["key"];

const plans = [
  {
    name: "Starter",
    badge: "1-Month Paid Starter",
    intro: "For independent publishers ready to launch.",
    prices: {
      monthly: { price: "₹499", suffix: "/mo", note: "Billed monthly" },
      quarterly: { price: "₹1,422", suffix: "", note: "Save ₹75 · 5% OFF" },
      half: { price: "₹2,695", suffix: "", note: "Save ₹299 · 10% OFF" },
      yearly: { price: "₹4,999", suffix: "", note: "₹417/mo · Save ₹989 · 17% OFF" },
    },
    features: [
      "Unlimited Manual Article Publishing",
      "2 Languages + Custom Domain & SSL",
      "Standard AI Writing & Rewriting",
      "Basic AI SEO + Free Themes",
      "7-Day Money-Back Guarantee",
    ],
    cta: "Get Starter",
  },
  {
    name: "Growth",
    badge: "Most Popular",
    intro: "For growing editorial teams and regional brands.",
    featured: true,
    prices: {
      monthly: { price: "₹799", suffix: "/mo", note: "Billed monthly" },
      quarterly: { price: "₹2,277", suffix: "", note: "Save ₹120 · 5% OFF" },
      half: { price: "₹4,315", suffix: "", note: "Save ₹479 · 10% OFF" },
      yearly: { price: "₹7,999", suffix: "", note: "₹667/mo · Save ₹1,589 · 17% OFF" },
    },
    features: [
      "Unlimited Manual Article Publishing",
      "3 Languages + Custom Domain & SSL",
      "Premium AI Content Writer & Enhancer",
      "Advanced AI SEO & Editorial Workflow",
      "Selected Premium Themes + 7-Day Guarantee",
    ],
    cta: "Get Growth",
  },
  {
    name: "Professional",
    badge: "Full Scale",
    intro: "For multi-publication teams operating at scale.",
    prices: {
      monthly: { price: "₹1,499", suffix: "/mo", note: "Billed monthly" },
      quarterly: { price: "₹4,272", suffix: "", note: "Save ₹225 · 5% OFF" },
      half: { price: "₹8,095", suffix: "", note: "Save ₹899 · 10% OFF" },
      yearly: { price: "₹14,999", suffix: "", note: "₹1,250/mo · Save ₹2,989 · 17% OFF" },
    },
    features: [
      "Unlimited Manual Article Publishing",
      "Multi-Language Publishing + Custom Domain & SSL",
      "Premium AI Writer + Full AI Discovery",
      "Full Editorial Workflow & Pro Analytics",
      "Premium Theme Collection + Priority Support",
    ],
    cta: "Get Professional",
  },
];

function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#overview" className={`logo ${light ? "logo-light" : ""}`} aria-label="TagoPress home">
      <span className="logo-mark">
        <span>T</span>
      </span>
      <span className="logo-type">
        <strong>TagoPress</strong>
        <small>AI CONTENT PUBLISHING PLATFORM</small>
      </span>
    </a>
  );
}

function HeroDashboard() {
  return (
    <div className="hero-console" aria-label="TagoPress publishing workspace preview">
      <div className="console-top">
        <div className="console-dots">
          <i />
          <i />
          <i />
        </div>
        <span>press.tagobuy.in / workspace</span>
        <div className="live-dot">
          <i /> LIVE
        </div>
      </div>
      <div className="console-body">
        <aside className="console-side">
          <div className="mini-logo">T</div>
          {["▦", "✦", "文", "◫", "⌁"].map((item, i) => (
            <span className={i === 1 ? "active" : ""} key={item}>
              {item}
            </span>
          ))}
        </aside>
        <div className="console-main">
          <div className="console-heading">
            <div>
              <small>AI NEWSROOM</small>
              <h3>Create a new story</h3>
            </div>
            <button>
              <Icon name="spark" size={14} /> Generate article
            </button>
          </div>
          <div className="workspace-grid">
            <div className="editor-pane">
              <span className="field-label">STORY BRIEF</span>
              <h4>The future of clean energy in India</h4>
              <p>
                Explore the emerging technologies and policy changes reshaping the energy
                landscape...
              </p>
              <div className="editor-lines">
                <i />
                <i />
                <i />
                <i />
              </div>
              <div className="editor-tags">
                <span>SEO ready</span>
                <span>News schema</span>
              </div>
            </div>
            <div className="ai-pane">
              <div className="orb">
                <Icon name="spark" size={24} />
              </div>
              <strong>AI is writing</strong>
              <small>Building a complete, optimized draft</small>
              <div className="progress">
                <i />
              </div>
              <span>78% complete</span>
            </div>
          </div>
          <div className="language-row">
            <span>
              EN <b>English</b>
              <i>Ready</i>
            </span>
            <span>
              বাং <b>Bengali</b>
              <i>Translated</i>
            </span>
            <span>
              हि <b>Hindi</b>
              <i>Translated</i>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [activeTour, setActiveTour] = useState(0);
  const [cycle, setCycle] = useState<CycleKey>("monthly");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("overview");
  const [scrollProgress, setScrollProgress] = useState(0);
  const active = tourModules[activeTour];

  useEffect(() => {
    const sectionIds = ["overview", "tour", "themes", "pricing", "launch"];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.15, 0.4] },
    );
    sections.forEach((section) => observer.observe(section));

    const updateProgress = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min((window.scrollY / maxScroll) * 100, 100) : 0);
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateProgress);
    };
  }, []);

  const navClass = (section: string) => (activeSection === section ? "active" : "");

  return (
    <div className="site-shell">
      <header className={`topbar ${scrollProgress > 1 ? "scrolled" : ""}`}>
        <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />
        <div className="nav-wrap">
          <Logo />
          <nav className="desktop-nav" aria-label="Primary navigation">
            <a href="#overview" className={navClass("overview")}>
              Overview
            </a>
            <a href="#tour" className={navClass("tour")}>
              Product Tour
            </a>
            <a href="#themes" className={navClass("themes")}>
              Themes
            </a>
            <a href="#pricing" className={navClass("pricing")}>
              Pricing
            </a>
            <a href="#launch" className={navClass("launch")}>
              Launch Portal
            </a>
          </nav>
          <div className="nav-actions">
            <span className="guarantee">
              <Icon name="check" size={14} /> 7-Day Guarantee
            </span>
            <a href="#pricing" className="button button-dark">
              Get Started <Icon name="arrow" size={16} />
            </a>
          </div>
          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
          >
            <Icon name={menuOpen ? "x" : "menu"} />
          </button>
        </div>
        {menuOpen && (
          <nav className="mobile-menu">
            <a href="#overview" onClick={() => setMenuOpen(false)}>
              Overview
            </a>
            <a href="#tour" onClick={() => setMenuOpen(false)}>
              Product Tour
            </a>
            <a href="#themes" onClick={() => setMenuOpen(false)}>
              Themes
            </a>
            <a href="#pricing" onClick={() => setMenuOpen(false)}>
              Pricing
            </a>
            <a href="#launch" onClick={() => setMenuOpen(false)}>
              Launch Portal
            </a>
          </nav>
        )}
      </header>

      <main>
        <section className="hero" id="overview">
          <div className="hero-noise" />
          <div className="hero-glow" />
          <div className="container hero-content">
            <div className="hero-copy">
              <div className="eyebrow dark">
                <Icon name="spark" size={14} /> AI-Powered Multilingual Content Publishing Platform
              </div>
              <h1>
                Create, Manage
                <br />
                &amp; Publish <em>Without Limits.</em>
              </h1>
              <p className="hero-lead">
                Launch your AI-powered news portal, digital magazine, or SEO blog on custom domains
                with SSL, multilingual AI writing &amp; translation, and unlimited manual publishing
                across every plan.
              </p>
              <div className="hero-badges">
                <span>
                  <Icon name="check" size={16} /> 7-Day Money-Back Guarantee
                </span>
                <span>
                  <Icon name="layers" size={16} /> Unlimited Manual Articles
                </span>
              </div>
              <div className="hero-ctas">
                <a className="button button-lime" href="#pricing">
                  Start 1-Month Starter <b>₹499/mo</b> <Icon name="arrow" size={18} />
                </a>
                <a className="text-link" href="#tour">
                  Interactive Product Tour <Icon name="chevron" size={16} />
                </a>
              </div>
            </div>
            <div className="hero-visual">
              <div className="floating-chip chip-one">
                <Icon name="domain" size={16} />
                <span>
                  <small>DOMAIN</small>SSL connected
                </span>
              </div>
              <div className="floating-chip chip-two">
                <Icon name="globe" size={16} />
                <span>
                  <small>LANGUAGES</small>4 editions live
                </span>
              </div>
              <HeroDashboard />
              <div className="console-caption">
                <span>01</span>
                <p>
                  One newsroom.
                  <br />
                  <b>Every language.</b>
                </p>
              </div>
            </div>
          </div>
          <div className="hero-strip">
            <div className="container strip-inner">
              <span>BUILT FOR MODERN PUBLISHERS</span>
              <i />
              <span>Custom domains</span>
              <span>Multilingual AI</span>
              <span>Google News ready</span>
              <span>Unlimited publishing</span>
            </div>
          </div>
        </section>

        <section className="pillars section" aria-labelledby="pillars-title">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <div className="eyebrow">
                  <span>01</span> The platform
                </div>
                <h2 id="pillars-title">
                  Everything your publication needs.
                  <br />
                  <em>Nothing it doesn’t.</em>
                </h2>
              </div>
              <p>
                A complete publishing stack that scales from your first story to a multi-language
                media network.
              </p>
            </div>
            <div className="pillar-grid">
              {[
                {
                  no: "01",
                  icon: "layers" as IconName,
                  title: "Unlimited Manual Publishing",
                  text: "Publish unlimited articles, breaking news & categories with zero daily/monthly quotas.",
                },
                {
                  no: "02",
                  icon: "spark" as IconName,
                  title: "AI Writer, SEO & Translation",
                  text: "Generate headlines, full articles, multilingual editions & Google News schema in seconds.",
                },
                {
                  no: "03",
                  icon: "media" as IconName,
                  title: "Pay-As-You-Go AI Media Wallet",
                  text: "Separate rechargeable AI Image & Video credit wallet—never pay for unused media.",
                },
                {
                  no: "04",
                  icon: "domain" as IconName,
                  title: "Custom Domain + Auto SSL",
                  text: "Connect your own domain or platform subdomain with free & premium themes.",
                },
              ].map((card) => (
                <article className="pillar-card" key={card.no}>
                  <span className="card-no">{card.no}</span>
                  <div className="icon-box">
                    <Icon name={card.icon} size={24} />
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                  <a href="#tour" aria-label={`Learn about ${card.title}`}>
                    <Icon name="arrow" size={18} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="tour section" id="tour">
          <div className="container">
            <div className="section-heading centered">
              <div className="eyebrow light">
                <span>02</span> Product tour
              </div>
              <h2>
                From blank page to <em>live story.</em>
              </h2>
              <p>One beautifully focused workspace for your entire publishing operation.</p>
            </div>
            <div className="tour-shell">
              <div className="tour-tabs" role="tablist" aria-label="Product tour modules">
                {tourModules.map((item, index) => (
                  <button
                    key={item.number}
                    role="tab"
                    aria-selected={activeTour === index}
                    aria-controls="tour-panel"
                    tabIndex={activeTour === index ? 0 : -1}
                    onClick={() => setActiveTour(index)}
                    onKeyDown={(event) => {
                      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                        event.preventDefault();
                        const direction = event.key === "ArrowRight" ? 1 : -1;
                        setActiveTour(
                          (current) =>
                            (current + direction + tourModules.length) % tourModules.length,
                        );
                      }
                    }}
                    className={activeTour === index ? "active" : ""}
                  >
                    <span>{item.number}</span>
                    {item.short}
                  </button>
                ))}
              </div>
              <div className="tour-content" id="tour-panel" role="tabpanel" aria-live="polite">
                <div className="tour-copy" key={active.number}>
                  <div className="icon-box lime">
                    <Icon name={active.icon} size={24} />
                  </div>
                  <span className="tour-kicker">{active.label}</span>
                  <h3>{active.title}</h3>
                  <p>{active.text}</p>
                  <div className="tour-points">
                    <span>
                      <Icon name="check" size={14} /> Built-in editorial review
                    </span>
                    <span>
                      <Icon name="check" size={14} /> Ready in seconds, not hours
                    </span>
                  </div>
                  <a href="#pricing" className="text-link light-link">
                    Explore this feature <Icon name="arrow" size={17} />
                  </a>
                </div>
                <TourVisual active={activeTour} />
              </div>
            </div>
          </div>
        </section>

        <section className="themes section" id="themes">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <div className="eyebrow">
                  <span>03</span> Theme registry
                </div>
                <h2>
                  Switch Themes Anytime
                  <br />
                  <em>Without Losing Content</em>
                </h2>
              </div>
              <p>
                Your content stays perfectly intact. Change your publication’s entire look whenever
                your brand evolves.
              </p>
            </div>
            <div className="theme-grid">
              <ThemeCard
                kind="classic"
                title="Classic News"
                badge="FREE INCLUDED"
                text="Newspaper grid with breaking ticker, categories & ad slots."
              />
              <ThemeCard
                kind="modern"
                title="Modern Multilingual"
                badge="FREE INCLUDED"
                text="Regional + English layout with instant language switcher."
              />
              <ThemeCard
                kind="editorial"
                title="Editorial Pro"
                badge="GROWTH / PRO"
                text="Magazine-grade storytelling layout for high engagement."
              />
            </div>
          </div>
        </section>

        <section className="pricing section" id="pricing">
          <div className="pricing-grid-bg" />
          <div className="container">
            <div className="section-heading centered">
              <div className="eyebrow dark">
                <Icon name="check" size={14} /> 1-Month Paid Starter Entry · 7-Day Money-Back
                Guarantee <b>No Free Trial</b>
              </div>
              <h2>
                Transparent publishing plans
                <br />
                for <em>every publisher.</em>
              </h2>
              <p>
                Every plan includes unlimited manual publishing, custom domain &amp; SSL. Save up to
                17% on multi-month billing.
              </p>
            </div>
            <div className="cycle-toggle" role="group" aria-label="Billing cycle">
              {cycles.map((item) => (
                <button
                  key={item.key}
                  className={cycle === item.key ? "active" : ""}
                  onClick={() => setCycle(item.key)}
                  aria-pressed={cycle === item.key}
                >
                  {item.label}
                  {item.discount && <small>{item.discount}</small>}
                </button>
              ))}
            </div>
            <div className="pricing-grid">
              {plans.map((plan) => {
                const price = plan.prices[cycle];
                return (
                  <article
                    className={`price-card ${plan.featured ? "featured" : ""}`}
                    key={plan.name}
                  >
                    {plan.featured && <div className="popular-bar">THE PUBLISHER’S CHOICE</div>}
                    <div className="price-card-top">
                      <span className="plan-badge">{plan.badge}</span>
                      <h3>{plan.name}</h3>
                      <p>{plan.intro}</p>
                      <div className="price" key={cycle} aria-live="polite">
                        <strong>{price.price}</strong>
                        <span>{price.suffix}</span>
                      </div>
                      <small className="price-note">{price.note}</small>
                    </div>
                    <a
                      href="#launch"
                      className={`button ${plan.featured ? "button-lime" : "button-outline"}`}
                    >
                      {plan.cta}
                      <Icon name="arrow" size={17} />
                    </a>
                    <div className="feature-label">WHAT’S INCLUDED</div>
                    <ul>
                      {plan.features.map((feature) => (
                        <li key={feature}>
                          <Icon name="check" size={15} />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
            <p className="pricing-footnote">
              <Icon name="check" size={15} /> Secure checkout · GST-ready invoices · Cancel anytime
              · All prices exclude applicable taxes
            </p>
          </div>
        </section>

        <section className="onboarding section" id="launch">
          <div className="container">
            <div className="onboarding-head">
              <div className="eyebrow light">
                <span>04</span> Go live
              </div>
              <h2>
                Your publication.
                <br />
                <em>Live in three steps.</em>
              </h2>
              <a className="button button-lime" href="#pricing">
                Launch your workspace <Icon name="arrow" size={17} />
              </a>
            </div>
            <div className="steps">
              <div className="step">
                <span>01</span>
                <div className="step-icon">
                  <Icon name="check" />
                </div>
                <h3>Choose Plan &amp; Cycle</h3>
                <p>Pick the scale and billing schedule that fits your publication.</p>
              </div>
              <div className="step">
                <span>02</span>
                <div className="step-icon">
                  <Icon name="domain" />
                </div>
                <h3>Set Up Your Publication</h3>
                <p>
                  Publication name, <b>*.press.tagobuy.in</b> / custom domain, languages &amp;
                  theme.
                </p>
              </div>
              <div className="step">
                <span>03</span>
                <div className="step-icon">
                  <Icon name="spark" />
                </div>
                <h3>Activate Instantly</h3>
                <p>Add owner details and go live—with a 7-day money-back guarantee.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-main">
          <div className="footer-brand">
            <Logo light />
            <p>
              AI-powered multilingual publishing for ambitious newsrooms, independent publishers and
              modern media brands.
            </p>
            <span>Built in India, for publishers everywhere.</span>
          </div>
          <div className="footer-column">
            <strong>PRODUCT</strong>
            <a href="#overview">Overview</a>
            <a href="#tour">Product Tour</a>
            <a href="#themes">Themes</a>
            <a href="#pricing">Pricing</a>
            <a href="#launch">Launch Workspace</a>
          </div>
          <div className="footer-column">
            <strong>SUPPORT</strong>
            <a href="mailto:support@tagobuy.in">support@tagobuy.in</a>
            <a href="https://tagobuy.in">tagobuy.in</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms</a>
          </div>
          <div className="footer-cta">
            <span>READY TO PUBLISH?</span>
            <h3>Your audience is waiting.</h3>
            <a className="button button-lime" href="#pricing">
              Get started <Icon name="arrow" size={17} />
            </a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 TagoPress · Tagobuy Technologies.</span>
          <span>AI CONTENT PUBLISHING PLATFORM</span>
        </div>
      </footer>

      <nav className="mobile-bottom" aria-label="Mobile quick navigation">
        <a href="#overview" className={navClass("overview")}>
          <Icon name="layers" size={18} />
          Overview
        </a>
        <a href="#tour" className={navClass("tour")}>
          <Icon name="spark" size={18} />
          Tour
        </a>
        <a href="#pricing" className={navClass("pricing")}>
          <Icon name="wallet" size={18} />
          Pricing
        </a>
        <a href="#launch" className="launch-link">
          <Icon name="arrow" size={18} />
          Launch
        </a>
      </nav>
    </div>
  );
}

function TourVisual({ active }: { active: number }) {
  const languages = ["English", "বাংলা", "हिन्दी", "தமிழ்"];
  return (
    <div className={`tour-visual visual-${active}`}>
      <div className="visual-toolbar">
        <span>
          <i />
          <i />
          <i />
        </span>
        <small>TAGOPRESS WORKSPACE</small>
        <b>
          <i /> SAVED
        </b>
      </div>
      {active === 0 && (
        <div className="visual-editor">
          <div className="editor-menu">
            <b>Headline</b>
            <span>B</span>
            <span>
              <i>I</i>
            </span>
            <span>H2</span>
            <span>☰</span>
          </div>
          <div className="editor-document">
            <small>TECHNOLOGY · 6 MIN READ</small>
            <h4>India’s clean energy transition enters a new chapter</h4>
            <p>
              With record investment and rapid innovation, the country is building a more resilient
              energy future.
            </p>
            <div className="doc-image">
              <Icon name="spark" size={30} />
              <span>AI image generated</span>
            </div>
          </div>
          <div className="seo-score">
            <strong>92</strong>
            <span>
              SEO SCORE<small>Excellent</small>
            </span>
          </div>
        </div>
      )}
      {active === 1 && (
        <div className="language-visual">
          <div className="language-source">
            <small>SOURCE ARTICLE</small>
            <h4>A cleaner energy future</h4>
            <p>Your English edition is linked to every translation.</p>
          </div>
          <div className="language-list">
            {languages.map((lang, i) => (
              <div key={lang}>
                <span>{i === 0 ? "EN" : ["BN", "HI", "TA"][i - 1]}</span>
                <b>{lang}</b>
                <small>{i === 0 ? "Original" : "AI translated"}</small>
                <Icon name="check" size={16} />
              </div>
            ))}
          </div>
        </div>
      )}
      {active === 2 && (
        <div className="wallet-visual">
          <div className="wallet-balance">
            <small>AVAILABLE MEDIA CREDITS</small>
            <strong>2,480</strong>
            <span>credits</span>
          </div>
          <div className="quote-box">
            <div>
              <Icon name="media" />
              <span>
                <b>Editorial hero image</b>
                <small>High resolution · 16:9</small>
              </span>
            </div>
            <p>
              Estimated cost <b>24 credits</b>
            </p>
            <button>
              Generate media <Icon name="arrow" size={15} />
            </button>
          </div>
        </div>
      )}
      {active === 3 && (
        <div className="theme-visual">
          <div className="mini-browser">
            <div className="mini-masthead">
              THE <b>DAILY</b> WIRE
            </div>
            <div className="mini-breaking">
              BREAKING <span>Markets reach a new high as investors...</span>
            </div>
            <div className="mini-layout">
              <div />
              <div />
              <div />
            </div>
          </div>
          <div className="theme-picker">
            <small>ACTIVE THEME</small>
            <strong>Classic News</strong>
            <span>
              <i />
              <i />
              <i />
            </span>
            <button>Customize</button>
          </div>
        </div>
      )}
      {active === 4 && (
        <div className="billing-visual">
          <div className="billing-header">
            <small>CURRENT PLAN</small>
            <h4>
              Growth <span>ACTIVE</span>
            </h4>
            <p>Next invoice · 18 April 2026</p>
          </div>
          <div className="invoice-row">
            <Icon name="check" />
            <span>
              <b>GST-ready invoice #TP-1048</b>
              <small>Paid · UPI</small>
            </span>
            <strong>₹799</strong>
          </div>
          <div className="guarantee-box">
            <Icon name="check" />
            <span>
              <b>7-day guarantee protected</b>
              <small>Your launch is completely risk-free.</small>
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

function ThemeCard({
  kind,
  title,
  badge,
  text,
}: {
  kind: string;
  title: string;
  badge: string;
  text: string;
}) {
  return (
    <article className="theme-card">
      <div className={`theme-preview ${kind}`}>
        <div className="preview-browser">
          <i />
          <i />
          <i />
          <span>yourpublication.com</span>
        </div>
        {kind === "classic" && (
          <div className="classic-paper">
            <header>
              THE <b>PRESS</b> DAILY
            </header>
            <nav>HOME　 LATEST　 BUSINESS　 SPORTS</nav>
            <div className="paper-grid">
              <div>
                <small>BREAKING NEWS</small>
                <h4>A new era of independent publishing begins</h4>
                <p>Technology is reshaping how local stories reach the world.</p>
              </div>
              <div />
              <div />
            </div>
          </div>
        )}
        {kind === "modern" && (
          <div className="modern-paper">
            <header>
              <b>pulse</b>
              <span>EN　 বাংলা</span>
            </header>
            <div className="modern-lead">
              <span>WORLD</span>
              <h4>Stories without borders.</h4>
              <p>Read this story in your language.</p>
            </div>
            <div className="modern-blocks">
              <i />
              <i />
              <i />
            </div>
          </div>
        )}
        {kind === "editorial" && (
          <div className="editorial-paper">
            <header>
              FORM / <i>STORY</i>
              <span>ISSUE 08</span>
            </header>
            <div className="editorial-lead">
              <small>THE WEEKEND EDIT</small>
              <h4>
                Culture moves
                <br />
                <i>forward.</i>
              </h4>
            </div>
          </div>
        )}
      </div>
      <div className="theme-info">
        <span className="theme-badge">{badge}</span>
        <h3>{title}</h3>
        <p>{text}</p>
        <a href="#pricing">
          View theme <Icon name="arrow" size={17} />
        </a>
      </div>
    </article>
  );
}

export default App;
