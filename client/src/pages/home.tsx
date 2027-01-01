import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X, Phone, MessageSquare, Globe, Link2, RefreshCw, Code, Smartphone } from "lucide-react";
import "./home.css";

function ScrollReveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-64px" });
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      ref={ref}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: reduceMotion ? 0 : 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeMenu = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header className="asap-header">
      <div className="asap-wrap asap-header-inner">
        <a className="asap-brand" href="#hero" onClick={closeMenu} aria-label="ASAP the Agency home">
          <span><span className="asap-brand-mark">AS</span>AP</span>
          <span className="asap-brand-label">THE AGENCY</span>
        </a>
        <nav className={`asap-nav${open ? " is-open" : ""}`} id="primary-navigation" aria-label="Main navigation">
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#process" onClick={closeMenu}>Process</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a className="asap-book-link asap-mobile-book" href="https://calendar.app.google/VsFj1QWbVNASCKTm6" target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
            Start a conversation <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </nav>
        <a className="asap-book-link asap-header-cta" href="https://calendar.app.google/VsFj1QWbVNASCKTm6" target="_blank" rel="noopener noreferrer">
          Start a conversation <ArrowUpRight size={16} aria-hidden="true" />
        </a>
        <button
          ref={menuButtonRef}
          className="asap-menu-button"
          type="button"
          aria-expanded={open}
          aria-controls="primary-navigation"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section id="hero" className="asap-hero">
      <div className="asap-wrap asap-hero-content">
        <ScrollReveal>
          <p className="asap-eyebrow asap-hero-kicker">AI SOFTWARE AUTOMATION PARTNERS</p>
          <h1 className="asap-hero-title"><span>Make work</span><span className="asap-red">work better.</span></h1>
          <div className="asap-hero-deck">
            <p className="asap-hero-subline">AI that works for your business.</p>
            <p className="asap-hero-statement">A clearer system for the conversations, follow-ups and tasks that move a business forward.</p>
          </div>
          <div className="asap-hero-actions">
            <a
              className="asap-book-link"
              href="https://calendar.app.google/VsFj1QWbVNASCKTm6"
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a free strategy call <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

const servicesData = [
  {
    id: "google-reviews",
    label: "Reputation Automation",
    icon: MessageSquare,
    tagline: "Google Review Automation",
    content: {
      intro: "Turn completed jobs into more genuine Google reviews — automatically. $197/month.",
      description: "Your customers are busy, and so is your team. ASAP sets up and manages a simple review system that checks in after each completed job, asks eligible customers for honest feedback, and follows up once. Build a stronger online reputation without adding another task to your day.",
      howItWorks: [
        { title: "Check in after every completed job", desc: "A personalized text checks how the service went and helps your team identify any concerns." },
        { title: "Ask for an honest Google review", desc: "Eligible customers receive the same Google review link, regardless of their feedback or rating. Opt-outs are respected." },
        { title: "Send one gentle reminder", desc: "Customers who have not clicked the review link receive a short follow-up, making it easier to share their experience." },
        { title: "Reconnect with past customers", desc: "Launch a review request campaign for eligible past customers who can be contacted, and monitor incoming reviews." },
      ],
      whyChoose: [
        { title: "Build trust with future customers", desc: "A steady flow of genuine feedback helps prospects understand what it is like to work with your business." },
        { title: "Make asking for reviews effortless", desc: "Your team can focus on serving customers while the review requests and follow-ups run in the background." },
        { title: "Stay on top of your reputation", desc: "Manage incoming reviews, with response automation and alerts for feedback that needs personal attention." },
        { title: "Simple monthly pricing", desc: "$197 per month for a managed review automation system. No guaranteed review count or ranking claims." },
      ],
    },
  },
  {
    id: "rise",
    label: "R.I.S.E.",
    icon: RefreshCw,
    tagline: "Revive Inactive Sales Engagements",
    content: {
      intro:
        "Is your sales pipeline filled with dead leads? Don't let them collect dust any longer!",
      description:
        "Introducing R.I.S.E. (Revive Inactive Sales Engagements) — the game-changing service that re-engages your old leads and puts them back into your sales process.",
      howItWorks: [
        {
          title: "You provide your old leads",
          desc: "Send us the list of leads that have gone cold or weren't followed up on.",
        },
        {
          title: "Our AI-powered system gets to work",
          desc: "Using Alina, our advanced text agent, we reinitiate contact with these leads and strategically nurture them with personalized messages.",
        },
        {
          title: "We put the leads back into your sales process",
          desc: "Once we've re-engaged them, we seamlessly place these revitalized leads into your active sales funnel, giving you another chance to close the deal.",
        },
      ],
      whyChoose: [
        {
          title: "Turn Dead Leads into Dollars",
          desc: "Stop letting your old leads slip away. With R.I.S.E., we breathe new life into them and give you a second shot at success.",
        },
        {
          title: "Save Time and Effort",
          desc: "Let Alina do the heavy lifting by automating the re-engagement process. No need to waste hours manually reaching out to old prospects.",
        },
        {
          title: "Increase Conversions",
          desc: "Reconnecting with cold leads can increase your sales opportunities and conversion rates. Some of your best customers might have just slipped through the cracks.",
        },
      ],
    },
  },
  {
    id: "frontdesk",
    label: "Front Desk",
    icon: Phone,
    tagline: "ASAP Connect — Front Desk",
    content: {
      intro:
        "Say goodbye to missed calls and overloaded receptionists with ASAP Connect - Front Desk!",
      description:
        "Our inbound AI voice agent, Jessica, works just like a receptionist, handling customer calls seamlessly, scheduling appointments, and providing the information your clients need – all without lifting a finger.",
      howItWorks: [
        {
          title: "Professional Call Handling",
          desc: "Jessica answers incoming calls, offering a polished, friendly greeting to each caller. She can assist with basic inquiries, book appointments, and direct customers to the right department.",
        },
        {
          title: "Appointment Scheduling",
          desc: "Direct access to your Google Calendar means Jessica can check availability, schedule appointments, and confirm bookings – all in real-time.",
        },
        {
          title: "24/7 Availability",
          desc: "No more worrying about after-hours calls. Jessica is always available to ensure your customers are never left hanging.",
        },
        {
          title: "Customer Experience at its Best",
          desc: "With Jessica, your clients get the same level of service they would expect from a human receptionist—without the need for someone to be physically available at all times.",
        },
      ],
      whyChoose: [
        {
          title: "Cost Savings",
          desc: "Reduce the need for a full-time receptionist while still offering top-notch customer service.",
        },
        {
          title: "Efficiency & Accuracy",
          desc: "With seamless integration to your calendar, Jessica ensures appointments are scheduled promptly and accurately.",
        },
        {
          title: "Scalability",
          desc: "Whether you're a small business or a growing enterprise, Jessica can handle as many calls as you need—keeping things efficient as your business scales.",
        },
      ],
    },
  },
  {
    id: "dmdispatch",
    label: "DM Dispatch",
    icon: MessageSquare,
    tagline: "ASAP Chat — DM Dispatch",
    content: {
      intro: "Boost Your Engagement, Automate Your DMs, and Save Time!",
      description:
        "Do you find yourself overwhelmed by endless direct messages on social media? Are you missing out on valuable conversations simply because you can't keep up with the volume? Say hello to ASAP Chat – DM Dispatch, your solution for automating direct messages, powered by Alina, our intelligent AI assistant.",
      howItWorks: [
        {
          title: "Automated Responses",
          desc: "Alina answers DMs on your behalf, providing fast, relevant answers to your customers.",
        },
        {
          title: "Instant Engagement",
          desc: "Don't leave your customers waiting! Alina responds immediately, creating a seamless experience that boosts engagement and keeps your brand in the spotlight.",
        },
        {
          title: "Customized Conversations",
          desc: "With Alina's ability to adapt, you can set up specific flows and responses tailored to your business, products, and customer needs.",
        },
        {
          title: "24/7 Availability",
          desc: "Never miss a message. Alina operates around the clock, ensuring you never lose touch with a potential lead, even when you're asleep!",
        },
      ],
      whyChoose: [
        {
          title: "Save Time",
          desc: "Stop wasting hours each week responding to the same questions over and over. Let Alina handle it for you.",
        },
        {
          title: "Increase Efficiency",
          desc: "With automated responses, your team can focus on higher-value tasks and engage with customers in a more meaningful way.",
        },
        {
          title: "Maximize Lead Conversion",
          desc: "Faster response times mean higher chances of converting leads into customers. Alina qualifies and engages leads, giving you more opportunities to close deals.",
        },
        {
          title: "Boost Your Brand Presence",
          desc: "Stay top of mind with customers who appreciate immediate responses. Fast replies can build trust and enhance customer satisfaction.",
        },
      ],
    },
  },
  {
    id: "sitesupport",
    label: "Site Support",
    icon: Globe,
    tagline: "ASAP Chat — Site Support",
    content: {
      intro: "Instant, 24/7 Support for Your Website Visitors",
      description:
        "Tired of missing out on customer inquiries because your team is busy, or worse—because the visitor just leaves before you can respond? With ASAP Chat – Site Support, your website gets a powerful, intelligent chatbot that's always ready to engage and answer questions — all while freeing up your team to focus on more important tasks.",
      howItWorks: [
        {
          title: "Instant Responses",
          desc: "As soon as a visitor lands on your website, Alina, your AI chatbot assistant, is there to respond. No more waiting. Just immediate answers to customer questions.",
        },
        {
          title: "Answers Made Easy",
          desc: "Alina is programmed to provide clear, accurate responses to common inquiries, helping customers get the information they need—fast.",
        },
        {
          title: "24/7 Availability",
          desc: "Day or night, Alina is always on your website, ready to respond. You won't miss another customer interaction, even when you're not around.",
        },
      ],
      whyChoose: [
        {
          title: "Boost Customer Satisfaction",
          desc: "Visitors appreciate fast, efficient support. With ASAP Chat, they'll never be left hanging.",
        },
        {
          title: "Increase Conversions",
          desc: "Engaging with users in real-time means you're more likely to convert them into leads or customers.",
        },
        {
          title: "Save Time & Money",
          desc: "Let Alina handle all of the repetitive questions, so your team can focus on more important tasks. No need to hire additional support staff.",
        },
        {
          title: "Seamless Integration",
          desc: "ASAP Chat integrates seamlessly into your website, providing a smooth, uninterrupted experience for your visitors. It's easy to set up and even easier to maintain.",
        },
      ],
    },
  },
  {
    id: "leadlink",
    label: "Lead Link",
    icon: Link2,
    tagline: "ASAP Chat — LeadLink",
    content: {
      intro: "Qualify Leads Faster, Capture Data Instantly",
      description:
        "Tired of wasting time chasing down unqualified leads? With ASAP Chat – LeadLink, your website visitors will be greeted by Alina, the AI-powered chatbot, who'll not only engage with them but will qualify their interest and seamlessly send all the data over to your team in real-time via Google Sheets.",
      howItWorks: [
        {
          title: "Instant Lead Qualification",
          desc: "Alina automatically engages with visitors as soon as they land on your website, asking the right questions to qualify leads on the spot. No more guessing or wasted time!",
        },
        {
          title: "Smart Data Collection",
          desc: "As leads are qualified, all the relevant information is gathered and sent straight to a Google Sheet. You can see the data in real-time, easily tracking leads and their journey through the qualification process.",
        },
        {
          title: "Seamless Integration",
          desc: "ASAP Chat – LeadLink works perfectly with your existing website and Google Sheets. Setting up and automating the process is simple, and all your leads are organized in one place, ready for follow-up.",
        },
        {
          title: "24/7 Lead Capture",
          desc: "Whether it's 3 p.m. or 3 a.m., Alina is on duty, capturing and qualifying leads at all hours. Your business never misses a chance to connect with potential customers.",
        },
      ],
      whyChoose: [
        {
          title: "Save Time on Lead Qualification",
          desc: "Let Alina do the heavy lifting by handling the qualification process. Your team only deals with qualified leads, saving you time and effort.",
        },
        {
          title: "Automated Lead Data Collection",
          desc: "All lead information is instantly captured and logged in Google Sheets, ensuring nothing slips through the cracks. Your team has everything they need in one place to follow up efficiently.",
        },
        {
          title: "Increase Conversion Rates",
          desc: "With automated, efficient lead qualification, you're more likely to convert those leads into paying customers. No more wasting time on low-quality leads.",
        },
        {
          title: "Easy Integration",
          desc: "ASAP Chat – LeadLink integrates smoothly into your website, and Google Sheets is easy to manage. It's an all-in-one solution to streamline your lead generation process.",
        },
      ],
    },
  },
  {
    id: "webdesign",
    label: "Web Design",
    icon: Code,
    tagline: "Web Design & Development",
    content: {
      intro:
        "Stunning, High-Performance Websites That Convert Visitors Into Customers",
      description:
        "Your website is your digital storefront — it needs to make an unforgettable first impression. At ASAP, we design and develop custom websites that don't just look beautiful, they perform. From sleek landing pages to full-scale e-commerce platforms, our team builds responsive, lightning-fast sites tailored to your brand and business goals.",
      howItWorks: [
        {
          title: "Discovery & Strategy",
          desc: "We start by understanding your business, your audience, and your goals. Every pixel is planned with purpose — ensuring your website speaks directly to the people who matter most.",
        },
        {
          title: "Custom Design & Prototyping",
          desc: "Our design team creates pixel-perfect mockups that capture your brand identity. You'll see and approve every detail before a single line of code is written.",
        },
        {
          title: "Development & Testing",
          desc: "Using modern frameworks and best practices, we build your site for speed, security, and scalability. Every page is rigorously tested across devices and browsers.",
        },
        {
          title: "Launch & Ongoing Support",
          desc: "We handle deployment, performance optimization, and provide ongoing maintenance so your site stays fast, secure, and up-to-date.",
        },
      ],
      whyChoose: [
        {
          title: "Conversion-Focused Design",
          desc: "Every element is strategically placed to guide visitors toward taking action — whether that's filling out a form, making a purchase, or booking a call.",
        },
        {
          title: "Mobile-First Responsiveness",
          desc: "Your site will look and function flawlessly on every device, from desktop monitors to smartphones.",
        },
        {
          title: "SEO-Optimized from Day One",
          desc: "We build with search engines in mind, ensuring your site ranks well and attracts organic traffic from the start.",
        },
        {
          title: "Fast Turnaround",
          desc: "We move quickly without cutting corners. Get a world-class website delivered on time and on budget.",
        },
      ],
    },
  },
  {
    id: "software",
    label: "Software Dev",
    icon: Smartphone,
    tagline: "Software Design & Development",
    content: {
      intro:
        "Custom Mobile & Desktop Applications Built to Scale Your Business",
      description:
        "Off-the-shelf software doesn't fit every business. That's why ASAP builds custom mobile and desktop applications designed around your unique workflows, challenges, and growth plans. Whether you need an internal tool to streamline operations or a customer-facing app that wows users, we bring your vision to life with clean code and intuitive design.",
      howItWorks: [
        {
          title: "Requirements & Architecture",
          desc: "We work closely with you to map out every feature, user flow, and integration. Our architects design a scalable foundation that grows with your business.",
        },
        {
          title: "UI/UX Design",
          desc: "Our designers craft intuitive interfaces that users love. Every interaction is thoughtfully designed for clarity, speed, and delight.",
        },
        {
          title: "Agile Development",
          desc: "We build in sprints, delivering functional features regularly so you can see progress and provide feedback throughout the process.",
        },
        {
          title: "Quality Assurance & Deployment",
          desc: "Rigorous testing ensures your application is rock-solid before launch. We handle deployment to app stores, cloud infrastructure, or your own servers.",
        },
      ],
      whyChoose: [
        {
          title: "Cross-Platform Expertise",
          desc: "Whether it's iOS, Android, Windows, or Mac — we build native and cross-platform applications that deliver a seamless experience everywhere.",
        },
        {
          title: "Scalable Architecture",
          desc: "Our apps are built on modern, scalable architecture that handles growth without breaking a sweat. Start small, scale big.",
        },
        {
          title: "End-to-End Partnership",
          desc: "From initial concept to post-launch support, we're with you every step of the way. You get a dedicated team invested in your success.",
        },
        {
          title: "Security-First Approach",
          desc: "We implement industry-standard security practices to protect your data and your users. Peace of mind is built into every line of code.",
        },
      ],
    },
  },
];

function OutcomesBand() {
  return (
    <section className="asap-outcomes" aria-label="What better systems make possible">
      <div className="asap-wrap asap-outcomes-inner">
        {["Respond faster", "Capture more leads", "Automate repetitive work"].map((item) => (
          <div className="asap-outcome" key={item}><span className="asap-outcome-mark" aria-hidden="true" />{item}</div>
        ))}
      </div>
    </section>
  );
}

function AccordionServices() {
  const [expanded, setExpanded] = useState<string | null>(null);
  return (
    <section className="asap-section asap-services" id="services">
      <div className="asap-wrap">
        <div className="asap-services-top">
          <div>
            <p className="asap-eyebrow">Services / built around the work</p>
            <h2 className="asap-section-heading"><span>More capable.</span><span className="serif">Less overloaded.</span></h2>
          </div>
          <p className="asap-intro-copy">Practical systems that take friction out of the day—designed around the way your business actually runs.</p>
        </div>
        <div className="asap-service-list">
          {servicesData.map((service, index) => {
            const isExpanded = expanded === service.id;
            const panelId = `service-panel-${service.id}`;
            return (
              <article className="asap-service" key={service.id}>
                <button className="asap-service-toggle" type="button" aria-expanded={isExpanded} aria-controls={panelId} onClick={() => setExpanded(isExpanded ? null : service.id)}>
                  <span className="asap-service-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <span className="asap-service-info">
                    <span className="asap-service-title">
                      <span className="asap-service-name">{service.tagline}</span>
                      <span className="asap-service-category">{service.label}</span>
                    </span>
                    <span className="asap-service-summary">{service.content.intro}</span>
                  </span>
                  <span className="asap-service-chevron" aria-hidden="true">{isExpanded ? "−" : "+"}</span>
                </button>
                <div className="asap-service-panel" id={panelId} hidden={!isExpanded}>
                  <p className="asap-service-lede">{service.content.intro}</p>
                  <p className="asap-service-description">{service.content.description}</p>
                  {service.id === "google-reviews" && (
                    <a className="asap-book-link" href="https://calendar.app.google/VsFj1QWbVNASCKTm6" target="_blank" rel="noopener noreferrer">
                      Get started — $197/month <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}
                  <div className="asap-service-detail-grid">
                    <div>
                      <h3 className="asap-detail-heading">How it works</h3>
                      {service.content.howItWorks.map((step) => (
                        <div className="asap-detail-item" key={step.title}><h4>{step.title}</h4><p>{step.desc}</p></div>
                      ))}
                    </div>
                    <div>
                      <h3 className="asap-detail-heading">Why choose this</h3>
                      {service.content.whyChoose.map((reason) => (
                        <div className="asap-detail-item" key={reason.title}><h4>{reason.title}</h4><p>{reason.desc}</p></div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  const steps = [
    { title: "Listen", description: "We start with the real work: where time goes, what gets missed, and what would make the day easier." },
    { title: "Design", description: "Together, we shape a useful system around your people, your customers, and the tools you already rely on." },
    { title: "Build", description: "We make it work in the real world, then refine it with your team as the business changes." },
  ];
  return (
    <section className="asap-section asap-process" id="process">
      <div className="asap-wrap">
        <div className="asap-process-head">
          <div>
            <p className="asap-eyebrow">A clear way forward</p>
            <h2 className="asap-section-heading"><span>Start with the work.</span><span className="serif">Then find the right tool.</span></h2>
          </div>
          <p className="asap-process-note">Good technology follows a good understanding of what needs to change.</p>
        </div>
        <div className="asap-process-grid">
          {steps.map((step) => (
            <article className="asap-process-card" key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="asap-about" id="about">
      <div className="asap-wrap asap-about-grid">
        <div className="asap-monogram" role="img" aria-label="AS slash AP"><span>AS/AP</span></div>
        <div className="asap-about-copy">
          <p className="asap-eyebrow">About ASAP</p>
          <h2 className="asap-section-heading"><span>Useful by design.</span><span className="serif">Human by default.</span></h2>
          <p>ASAP means AI Software Automation Partners. We bring practical AI, thoughtful software, and effective automation together to solve real business needs. We don't believe in bloated platforms or generic tools; every solution is built around your specific goals.</p>
          <p>Our role is to make technology easier to put to work—so your team can spend less energy keeping up and more energy moving the business forward.</p>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="asap-cta" id="cta">
      <div className="asap-wrap asap-cta-inner">
        <div>
          <p className="asap-eyebrow">A practical next step</p>
          <h2 className="asap-cta-heading">Let's make work<span>work better.</span></h2>
        </div>
        <a className="asap-book-link" href="https://calendar.app.google/VsFj1QWbVNASCKTm6" target="_blank" rel="noopener noreferrer">
          Book a conversation <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="asap-footer">
      <div className="asap-wrap asap-footer-inner">
        <a className="asap-footer-brand" href="#hero" aria-label="ASAP the Agency home"><span className="asap-brand-mark">AS</span>AP <span className="asap-brand-label">THE AGENCY</span></a>
        <div className="asap-footer-socials" aria-label="Social media">
          <a href="https://www.facebook.com/chriscastanuela" target="_blank" rel="noopener noreferrer" aria-label="Facebook">Facebook</a>
          <a href="https://www.instagram.com/_thechriscast/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">Instagram</a>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main className="asap-page">
      <Navbar />
      <HeroSection />
      <OutcomesBand />
      <AccordionServices />
      <ProcessSection />
      <AboutSection />
      <CTASection />
      <Footer />
    </main>
  );
}
