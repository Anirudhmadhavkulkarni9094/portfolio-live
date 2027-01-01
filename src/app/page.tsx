import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Mail,
} from "lucide-react";
import GetQuote from "@/components/GetQuote/GetQuote";
import { AVAILABILITY, EXPERIENCE_YEARS, GITHUB_URL, SITE_NAME, SITE_URL, projects } from "@/lib/site";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  url: SITE_URL,
  image: `${SITE_URL}/Profile.jpg`,
  jobTitle: "Software Engineer",
  description:
    "Software engineer in Bengaluru, India, building web products with React, Next.js and Node.js.",
  address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
  knowsAbout: ["React", "Next.js", "Node.js", "Express", "MongoDB", "Full-stack development"],
  sameAs: [GITHUB_URL],
};

const capabilities = [
  {
    number: "01",
    title: "Product engineering",
    description:
      "From a first useful version to the details that make a product feel considered.",
  },
  {
    number: "02",
    title: "Full-stack development",
    description:
      "Interfaces and application logic that work together, built with React and Next.js.",
  },
  {
    number: "03",
    title: "Backend systems",
    description:
      "APIs and data flows with Node.js, Express and MongoDB, shaped around the product.",
  },
  {
    number: "04",
    title: "Infrastructure",
    description:
      "Interested in the practical work of getting software into production and keeping it reliable.",
  },
  {
    number: "05",
    title: "Applied AI",
    description:
      "Exploring useful ways to bring AI into products without losing sight of the user or the system.",
  },
];

export default function Home() {
  return (
    <main className="portfolio">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Anirudh Kulkarni, home">
          AK<span>.</span>
        </a>
        <nav className="primary-nav" aria-label="Main navigation">
          <a href="/#work">Work</a>
          <a href="/services">Services</a>
          <a href="/about">About</a>
          <a href="/pricing">Pricing</a>
          <a href="/blogs">Journal</a>
          <a className="nav-contact" href="#contact">Let&apos;s Talk <ArrowUpRight size={14} aria-hidden="true" /></a>
        </nav>
      </header>

      <section className="hero section-wrap" id="home" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-mark" /> {AVAILABILITY} ? Bengaluru, India</p>
          <h1 id="hero-title">I build digital products for ambitious businesses<span className="period">.</span></h1>
          <div className="hero-bottom">
            <p className="hero-intro">I&apos;m Anirudh, an independent full-stack developer helping startups and businesses turn ideas into reliable, scalable and thoughtfully built software.</p>
            <div className="hero-actions"><a className="button-link" href="#contact">Let&apos;s build together <ArrowUpRight size={15} aria-hidden="true" /></a><a className="text-link" href="#work">Explore my work <ArrowDown size={15} aria-hidden="true" /></a></div>
            <div className="hero-credibility"><span>{EXPERIENCE_YEARS} years of development</span><span>International projects</span><span>End-to-end full-stack</span></div>
          </div>
        </div>
        <figure className="portrait">
          <Image src="/Profile.jpg" alt="Anirudh Kulkarni" width={520} height={620} sizes="(max-width: 760px) 42vw, 320px" priority />
          <figcaption><span>ANIRUDH KULKARNI</span><span>SOFTWARE ENGINEER</span></figcaption>
        </figure>
      </section>

      <section className="work-section section-wrap" id="work" aria-labelledby="work-title">
        <div className="section-heading">
          <p className="section-label"><span>01</span> Selected work</p>
          <h2 id="work-title">Products made for real people.</h2>
          <p className="section-intro">
            A few products I&apos;ve had the chance to work on. Each one starts
            with a different problem; the details here stick to what I can
            verify.
          </p>
        </div>

        <div className="project-list">
          {projects.map((project, index) => (
            <article className={`project project-${project.slug}`} key={project.name}>
              <a
                className="project-visual"
                href={project.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`Visit ${project.name} website`}
              >
                <Image
                  className={`project-screenshot project-screenshot-${project.slug}`}
                  src={project.image}
                  alt={`Screenshot of the ${project.name} website`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 560px"
                />
                <span className="visual-open" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </a>
              <div className="project-details">
                <div className="project-title-line">
                  <span className="project-number">{String(index+1).padStart(2,"0")}</span>
                  <div>
                    <p className="project-kind">{project.industry}</p>
                    <h3>{project.name}</h3>
                  </div>
                  <a
                    className="project-link"
                    href={`/work/${project.slug}`}
                    aria-label={`View ${project.name} case study`}
                  >
                    View case study <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
                <p className="project-summary">{project.summary}</p>
                <div className="project-story">
                  <div className="story-point">
                    <span>The need</span>
                    <p>{project.problem}</p>
                  </div>
                  <div className="story-point">
                    <span>Product response</span>
                    <p>{project.solution}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section section-wrap home-services" id="services">
        <p className="section-label"><span>02</span> Services</p>
        <h2 className="page-subheading">Ways I can help move your product forward.</h2>
        <div className="editorial-list">{["Website development", "SaaS & MVP development", "Custom web applications", "Backend & API development", "Maintenance & optimization"].map((item, i) => <article className="editorial-row" key={item}><span className="capability-number">{String(i+1).padStart(2,"0")}</span><h3>{item}</h3><p>Thoughtful engineering shaped around your product and business needs.</p></article>)}</div>
        <a className="text-link" href="/services">Explore services <ArrowUpRight size={15}/></a>
      </section>
      <section className="approach-section section-wrap" id="approach" aria-labelledby="approach-title">
        <div className="section-heading approach-heading">
          <p className="section-label"><span>02</span> Engineering</p>
          <h2 id="approach-title">Good software is a team sport.</h2>
          <p className="section-intro">
            I care about how a product feels to use and how it holds up under
            the hood. The work is connecting those two things.
          </p>
        </div>
        <div className="capability-list">
          {capabilities.map((capability) => (
            <article className="capability" key={capability.number}>
              <span className="capability-number">{capability.number}</span>
              <h3>{capability.title}</h3>
              <p>{capability.description}</p>
            </article>
          ))}
        </div>
        <p className="tech-line">
          <span>Tools I work with</span>
          React Â· Next.js Â· Node.js Â· Express Â· MongoDB
        </p>
      </section>

      <section className="experience-section section-wrap" aria-labelledby="experience-title">
        <div className="experience-intro">
          <p className="section-label"><span>03</span> Experience</p>
          <h2 id="experience-title">{EXPERIENCE_YEARS} years of building for the web.</h2>
        </div>
        <div className="experience-detail">
          <span className="experience-rule" />
          <p>
            My work so far has been about building and shipping web products,
            from full-stack applications to software for early-stage teams.
            I&apos;m most at home where product decisions and engineering meet.
          </p>
        </div>
      </section>

      <section className="notes-section section-wrap" aria-labelledby="notes-title">
        <div>
          <p className="section-label"><span>04</span> Field notes</p>
          <h2 id="notes-title">Lately, I&apos;ve been thinking about<span className="period">.</span></h2>
        </div>
        <div className="notes-content">
          <p>
            Applied AI that earns its place in a product. System design that
            makes trade-offs clear. The infrastructure and developer tools
            that make shipping feel less fragile.
          </p>
          <span className="notes-aside">Things I&apos;m curious about â€” not a checklist.</span>
        </div>
      </section>

      <section className="page-section section-wrap" aria-labelledby="faq-title">
        <p className="section-label"><span>05</span> FAQ</p><h2 id="faq-title" className="page-subheading">A few useful details.</h2>
        <div className="editorial-list">{[["What kinds of projects do you take on?","Websites, SaaS products, custom web applications, backend work and ongoing product support."],["Do you work with international clients?","Yes. My project experience includes teams in Sri Lanka and Australia."],["How much does a project cost?","Indicative starting prices are on the pricing page. Final scope and cost depend on the work involved."],["How long does development take?","Timing depends on scope, complexity and feedback. We can agree milestones during planning."],["Can you work with an existing codebase?","Yes. Share the repository context and goals when you enquire."],["Is post-launch support available?","Ongoing maintenance and support can be discussed as part of the project."],["How do we get started?","Send a short project enquiry with your goals, budget range and timeline." ]].map(([q,a],i)=><article className="faq-row" key={q}><span className="capability-number">{String(i+1).padStart(2,"0")}</span><h3>{q}</h3><p>{a}</p></article>)}</div>
      </section>
      <section className="about-section section-wrap" id="about" aria-labelledby="about-title">
        <p className="section-label"><span>05</span> A little more</p>
        <div className="about-copy">
          <h2 id="about-title">Engineer by trade.<br />Builder by nature.</h2>
          <div>
            <p>
              I like making things that are useful, learning how they work,
              and figuring out how they could work better. Outside the editor,
              I&apos;m usually reading, planning a trip, or finding another
              rabbit hole to follow.
            </p>
            <p>
              I&apos;m based in Bengaluru, India, and interested in thoughtful
              teams building ambitious things.
            </p>
          </div>
        </div>
      </section>

      <footer className="contact-section section-wrap" id="contact">
        <p className="section-label"><span>06</span> Contact</p>
        <div className="contact-main">
          <div>
            <p className="contact-overline">Have something interesting to build?</p>
            <h2>Let&apos;s make it<br />work in the world<span className="period">.</span></h2>
          </div>
          <a className="contact-email" href="mailto:anirudh.kulkarni.dev@gmail.com">
            <Mail size={17} aria-hidden="true" />
            anirudh.kulkarni.dev@gmail.com
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
        <GetQuote />
        <div className="footer-bottom">
          <span>Â© {new Date().getFullYear()} Anirudh Kulkarni</span>
          <span>Bengaluru, India</span>
          <a href="https://github.com/Anirudhmadhavkulkarni9094" target="_blank" rel="noreferrer">
            <Github size={15} aria-hidden="true" /> GitHub
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </main>
  );
}

