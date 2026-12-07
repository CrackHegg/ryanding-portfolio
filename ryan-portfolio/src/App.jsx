import { ArrowUpRight, Mail } from 'lucide-react'
import styles from './App.module.css'

const projects = [
  {
    name: 'Microduck',
    area: 'Robotics · Voice interfaces',
    description: 'Prototyped a voice interface for a small robot. A wake word opens a short command window, with audio pre-roll to capture commands spoken in the same utterance.',
    result: 'Used offline replay to test intent handling and documented the handoff for future robot integration.',
    stack: 'Python / Streaming audio / Speech recognition',
  },
  {
    name: 'Kitchen Object Tracking',
    area: 'CMU Reliable Autonomous Systems Lab',
    description: 'Built a multi-camera RGB-D pipeline using Grounding DINO and 3D registration to locate objects across a kitchen and track them through occlusion.',
    result: '+194% average precision with prompt tuning and multi-view consolidation.',
    stack: 'Grounding DINO / OpenCV / RGB-D',
    link: ['Lab', 'https://github.com/CMU-RASL'],
  },
  {
    name: 'Act2Goal',
    area: 'Video understanding',
    description: 'Extended ActionFormer with a nine-stage feature pyramid to detect actions in first-person video, then used language and vision-language models to infer goals.',
    result: '+7.5 mAP over baseline and experiments on 80+ hours of Ego4D video.',
    stack: 'PyTorch / ActionFormer / Ego4D',
  },
  {
    name: 'PathForge',
    area: 'Full-stack AI',
    description: 'Built an education platform that processes transcripts asynchronously, extracts skills with GPT-4o, and models learning milestones as a prerequisite graph.',
    result: 'Delivered instructor and student dashboards for grading feedback and progress tracking.',
    stack: 'FastAPI / RabbitMQ / React / SQLite',
  },
]

const experience = [
  ['Starting Feb 2027', 'General Motors', 'Incoming full-time Software Engineer', 'Simulation Eval team, Autonomous Vehicles division · Sunnyvale, CA'],
  ['May–Aug 2026', 'Cruise', 'AI/ML Software Engineer Intern', 'Built simulation coverage tooling for 6,000+ scenes, diagnosed 100+ simulated collisions, and supported VLM evaluation across 6+ driving behaviors.'],
  ['May 2024–Present', 'CMU Robotics Institute', 'Research Assistant', 'Built multi-camera perception and occlusion-aware tracking at the Reliable Autonomous Systems Lab.'],
  ['Jan 2025–Present', 'CMU School of Computer Science', 'Teaching Assistant', 'Led recitations for 100+ students in Concepts in AI and supported Autonomous Agents.'],
  ['Jul–Dec 2025', 'Sparq Solutions', 'Full Stack AI and Software Developer', 'Built TypeScript services and PostgreSQL workflows for content automation.'],
]

const links = [
  ['Email', 'mailto:ryanwding@gmail.com'],
  ['GitHub', 'https://github.com/CrackHegg'],
  ['LinkedIn', 'https://www.linkedin.com/in/ryan-ding-2a8987273/'],
  ['Résumé', '/Ryan_Ding_Resume.pdf'],
]

export default function App() {
  return (
    <div className={styles.page} id="home">
      <a className={styles.skip} href="#main">Skip to content</a>
      <header className={styles.header}>
        <a className={styles.brand} href="#home">Ryan Ding</a>
        <nav aria-label="Main navigation">
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main">
        <section className={styles.hero} aria-labelledby="name">
          <div>
            <h1 id="name">Ryan Ding</h1>
            <p className={styles.lead}>Software engineer working on robotics, perception, and autonomy.</p>
            <p className={styles.education}>B.S. Artificial Intelligence · Carnegie Mellon University · Dec 2026</p>
            <div className={styles.actions}>
              <a className={styles.primary} href={links[0][1]}><Mail size={17} aria-hidden="true" /> Email me</a>
              <a href={links[3][1]}>Résumé <ArrowUpRight size={16} aria-hidden="true" /></a>
            </div>
          </div>
          <aside className={styles.next}>
            <p className={styles.label}>Starting February 2027</p>
            <h2>General Motors</h2>
            <p>Incoming full-time Software Engineer</p>
            <p>Simulation Eval · Autonomous Vehicles</p>
            <p>Sunnyvale, CA</p>
          </aside>
        </section>

        <section className={styles.section} id="projects" aria-labelledby="projects-title">
          <h2 id="projects-title">Selected projects</h2>
          <div className={styles.projects}>
            {projects.map(({ name, area, description, result, stack, link }) => (
              <article className={styles.project} key={name}>
                <p className={styles.label}>{area}</p>
                <h3>{name}</h3>
                <p>{description}</p>
                <p className={styles.result}>{result}</p>
                <footer>
                  <span>{stack}</span>
                  {link && <a href={link[1]}>{link[0]} <ArrowUpRight size={15} aria-hidden="true" /></a>}
                </footer>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section} id="experience" aria-labelledby="experience-title">
          <h2 id="experience-title">Experience</h2>
          {experience.map(([date, company, role, detail]) => (
            <article className={styles.job} key={company}>
              <p className={styles.label}>{date}</p>
              <div><h3>{company}</h3><p className={styles.role}>{role}</p><p>{detail}</p></div>
            </article>
          ))}
        </section>
      </main>

      <footer className={styles.section} id="contact">
        <h2>Contact</h2>
        <div className={styles.actions}>
          {links.map(([label, href]) => <a href={href} key={label}>{label} <ArrowUpRight size={15} aria-hidden="true" /></a>)}
        </div>
      </footer>
    </div>
  )
}
