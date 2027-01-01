import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { headerData } from '../../data/headerData';
import { aboutData } from '../../data/aboutData';
import { contactsData } from '../../data/contactsData';
import { educationData } from '../../data/educationData';
import { experienceData } from '../../data/experienceData';
import { projectsData } from '../../data/projectsData';
import { skillsImage } from '../../utils/skillsImage';
import SEO from '../SEO/SEO';
import PortfolioProjectCard from './PortfolioProjectCard';
import './PortfolioHome.css';

const featuredSlugs = [
    'tripverse-travel-planner',
    'nestcraft-business-suite',
    'chatcraft-ai-whatsapp-assistant',
    'zimmo-real-estate-data-quality',
    'point-of-sale-retail-system',
    'careerpilot-job-search-workspace',
    'aabroo-custom-ecommerce-platform',
];

const expertise = [
    { title: 'Product strategy & ownership', skills: ['Product vision', 'Roadmaps', 'MVP scope', 'Feature prioritization', 'Requirements analysis', 'Acceptance criteria'] },
    { title: 'Leadership & delivery', skills: ['Stakeholder collaboration', 'Developer mentoring', 'Delivery planning', 'Technical decisions', 'Issue resolution', 'Client communication'] },
    {
        title: 'Backend & APIs',
        skills: ['PHP', 'Symfony', 'Laravel', 'Node JS', 'Express', 'Nest JS', 'Fastify', 'REST APIs'],
    },
    {
        title: 'Data engineering',
        skills: ['Python', 'Scrapy', 'Data extraction', 'Data validation', 'Monitoring'],
    },
    {
        title: 'Applied AI & retrieval',
        skills: ['LLM integrations', 'Embeddings', 'pgvector', 'Semantic search', 'Grounded Q&A'],
    },
    {
        title: 'Frontend & CMS',
        skills: ['React', 'Next JS', 'JavaScript', 'TypeScript', 'Craft CMS', 'WordPress', 'Tailwind'],
    },
    {
        title: 'Data stores & delivery',
        skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'SQLite', 'Redis', 'Docker', 'Nginx', 'Git', 'Ubuntu', 'AWS'],
    },
];

function PortfolioHome() {
    const [menuOpen, setMenuOpen] = useState(false);
    const featuredProjects = featuredSlugs
        .map((slug) => projectsData.find((project) => project.slug === slug))
        .filter(Boolean);
    const education = educationData[0];

    const closeMenu = () => setMenuOpen(false);

    return (
        <div className="portfolio-page" id="home">
            <SEO />
            <header className="portfolio-nav">
                <div className="portfolio-wrap portfolio-nav-inner">
                    <a className="portfolio-brand" href="#home" onClick={closeMenu} aria-label="Waqar Irshad home">
                        <span className="portfolio-brand-mark" aria-hidden="true" />
                        <span>Waqar Irshad<span className="portfolio-brand-dot">.</span></span>
                    </a>
                    <button
                        className="portfolio-menu-toggle"
                        type="button"
                        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
                        aria-expanded={menuOpen}
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        {menuOpen ? '×' : '☰'}
                    </button>
                    <nav className={`portfolio-nav-links${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
                        <a href="#work" onClick={closeMenu}>Work</a>
                        <a href="#experience" onClick={closeMenu}>Experience</a>
                        <a href="#expertise" onClick={closeMenu}>Expertise</a>
                        <a href="#about" onClick={closeMenu}>About</a>
                    </nav>
                    <a className="portfolio-nav-cta" href={`mailto:${contactsData.email}`}>Let’s talk <span aria-hidden="true">↗</span></a>
                </div>
            </header>

            <main>
                <section className="portfolio-hero">
                    <div className="portfolio-wrap portfolio-hero-grid">
                        <div className="portfolio-hero-copy">
                            <div className="portfolio-eyebrow"><span className="portfolio-status-dot" />Technical Product Lead · Pakistan</div>
                            <h1>Turning business<br />problems into<br /><em>better products.</em></h1>
                            <p className="portfolio-intro"><strong>I’m {headerData.name}</strong> — a product-focused technology professional with 10 years of software delivery experience. I connect business needs, product priorities and engineering execution.</p>
                            <div className="portfolio-actions">
                                <a className="portfolio-button is-primary" href="#work">Explore my work <span aria-hidden="true">↓</span></a>
                                <a className="portfolio-button is-secondary" href={`mailto:${contactsData.email}?subject=CV%20request`}>Request my CV <span aria-hidden="true">↗</span></a>
                            </div>
                            <div className="portfolio-hero-foot">
                                <span>Product ownership</span><span>Technical leadership</span><span>Data &amp; AI</span>
                            </div>
                        </div>
                        <aside className="portfolio-profile" aria-label="Professional profile">
                            <div className="portfolio-profile-head">
                                <img src={headerData.image} alt={headerData.name} />
                                <div><h2>{headerData.name}</h2><p>Founder &amp; Technical Product Lead<br />Nestcraft Solutions</p></div>
                            </div>
                            <div className="portfolio-profile-metric"><strong>10 years</strong><span>Software delivery experience</span></div>
                            <div className="portfolio-profile-steps">
                                <div><b>Understand</b><span>Business problems and user needs</span></div>
                                <div><b>Prioritize</b><span>Requirements, MVPs and roadmaps</span></div>
                                <div><b>Deliver</b><span>Practical, dependable technology</span></div>
                            </div>
                            <a href={headerData.socialLinks.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <span aria-hidden="true">↗</span></a>
                        </aside>
                    </div>
                </section>

                <section className="portfolio-focus" aria-label="Professional focus">
                    <div className="portfolio-wrap portfolio-focus-grid">
                        <div className="portfolio-focus-item"><b>Product management</b><span>Problem discovery, priorities and product strategy</span></div>
                        <div className="portfolio-focus-item"><b>Engineering leadership</b><span>Technical decisions, collaboration and delivery</span></div>
                        <div className="portfolio-focus-item"><b>Technical foundations</b><span>Data platforms, SaaS architecture and applied AI</span></div>
                    </div>
                </section>

                <section className="portfolio-section" id="work">
                    <div className="portfolio-wrap">
                        <div className="portfolio-section-head">
                            <div><div className="portfolio-kicker">Selected work</div><h2>Product decisions in practice.</h2></div>
                            <p className="portfolio-section-intro">Case studies and selected products: the problem, the decisions, the delivery and what comes next.</p>
                        </div>
                        <div className="portfolio-project-grid">
                            {featuredProjects.map((project, index) => <PortfolioProjectCard key={project.id} project={project} index={index} featured={index === 0} />)}
                        </div>
                        <div className="portfolio-all-projects"><Link to="/projects">Browse all projects <span aria-hidden="true">→</span></Link></div>
                    </div>
                </section>

                <section className="portfolio-section" id="experience">
                    <div className="portfolio-wrap">
                        <div className="portfolio-section-head">
                            <div><div className="portfolio-kicker">Experience</div><h2>From engineering to product leadership.</h2></div>
                            <p className="portfolio-section-intro">Commercial software delivery and independent product leadership, with concurrent roles clearly identified.</p>
                        </div>
                        <div className="portfolio-experience-list">
                            {experienceData.map((role) => (
                                <article className="portfolio-experience" key={role.id}>
                                    <div className="portfolio-exp-date">{role.startYear} — {role.endYear}</div>
                                    <div>
                                        <div className="portfolio-exp-company">{role.company}</div>
                                        <h3>{role.jobtitle}</h3>
                                        <p>{role.description}</p>
                                        {role.highlights && role.highlights.length > 0 && <ul>{role.highlights.slice(0, 3).map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>}
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="portfolio-section" id="expertise">
                    <div className="portfolio-wrap">
                        <div className="portfolio-section-head">
                            <div><div className="portfolio-kicker">Expertise</div><h2>Product, leadership and technology.</h2></div>
                            <p className="portfolio-section-intro">Product planning and delivery capabilities backed by hands-on engineering experience.</p>
                        </div>
                        <div className="portfolio-skills-grid">
                            {expertise.map((item) => <article className="portfolio-skill-card" key={item.title}>
                                <h3>{item.title}</h3>
                                <div className="portfolio-skill-list">
                                    {item.skills.map((skill) => {
                                        const icon = skillsImage(skill);
                                        return <span className="portfolio-skill-item" key={skill}>
                                            <span className="portfolio-skill-icon">{icon ? <img src={icon} alt="" loading="lazy" /> : <b aria-hidden="true">{skill.slice(0, 2).toUpperCase()}</b>}</span>
                                            <span>{skill}</span>
                                        </span>;
                                    })}
                                </div>
                            </article>)}
                        </div>
                    </div>
                </section>

                <section className="portfolio-section" id="about">
                    <div className="portfolio-wrap portfolio-about-grid">
                        <div><div className="portfolio-kicker">About</div><h2 className="portfolio-about-title">An engineering foundation.<br />A product mindset.</h2></div>
                        <div className="portfolio-about-copy">
                            <p>{aboutData.description1}</p>
                            <p>{aboutData.description2}</p>
                            {education && <div className="portfolio-education"><strong>Education</strong> · {education.course}, {education.institution} ({education.startYear}–{education.endYear})<br /><strong>Based in</strong> · {contactsData.address}</div>}
                        </div>
                    </div>
                </section>

                <section className="portfolio-section" id="contact">
                    <div className="portfolio-wrap portfolio-contact-box">
                        <div><div className="portfolio-kicker">Contact</div><h2>Let’s build products<br />that matter.</h2><p>{contactsData.availability}</p></div>
                        <a className="portfolio-button is-primary" href={`mailto:${contactsData.email}`}>Start a conversation <span aria-hidden="true">↗</span></a>
                    </div>
                </section>
            </main>

            <footer className="portfolio-footer">
                <div className="portfolio-wrap portfolio-footer-inner">
                    <span>© {new Date().getFullYear()} {headerData.name} · Made with care in Pakistan</span>
                    <div className="portfolio-footer-links">
                        <a href={`mailto:${contactsData.email}`}>Email</a>
                        <a href={headerData.socialLinks.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                        <a href={headerData.socialLinks.github} target="_blank" rel="noreferrer">GitHub</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default PortfolioHome;
