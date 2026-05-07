import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Mail, Download, MapPin } from 'lucide-react'
import './App.css'

function IconGithub({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  )
}

function IconWhatsapp({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
    </svg>
  )
}

function IconLinkedin({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

gsap.registerPlugin(ScrollTrigger)

// ─── DATA ──────────────────────────────────────────────────────────────────
const EXPERIENCES = [
  {
    period: 'Déc. 2025 – Présent',
    title: 'Directeur Préfectoral de l\'Environnement',
    company: 'Direction Préfectorale de l\'Environnement de Vo – Togo',
    description:
      'Mise en œuvre de la politique de l\'environnement et de la politique forestière au niveau local. Contrôle de l\'exploitation forestière, collaboration intersectorielle avec les services de santé et d\'élevage, appui technique aux 4 communes de la préfecture.',
  },
  {
    period: 'Déc. 2019 – Déc. 2025',
    title: 'Assistant du Point Focal — Convention de Minamata',
    company: 'Direction de l\'Environnement – Lomé, Togo',
    description:
      'Assistance à la mise en œuvre de la Convention de Minamata sur le mercure (EMAPE, cadre réglementaire, surveillance produits mercuriels). Élaboration du 2ème rapport complet de mise en œuvre au Togo. Participation à la COP6 à Genève.',
  },
  {
    period: 'Avr. 2010 – Août 2019',
    title: 'Chargé d\'Études — Planification & Environnement',
    company: 'Ministère de l\'Environnement – Lomé, Togo',
    description:
      'Planification stratégique et opérationnelle du ministère, élaboration des politiques sectorielles et du programme d\'investissement public (PIP). Protection des ressources forestières, gestion des écosystèmes fragiles et des zones humides.',
  },
]

const SKILLS = [
  { name: 'Épidémiologie de terrain', level: 95 },
  { name: 'Génie Sanitaire & Eaux Usées', level: 92 },
  { name: 'Biostatistique (SAS, R, Epi Info)', level: 85 },
  { name: 'SIG (ArcView, QGIS)', level: 82 },
  { name: 'Rédaction & Communication scientifique', level: 90 },
]

const EDUCATION = [
  {
    year: '2024',
    degree: 'Master en Épidémiologie de Terrain',
    institution: 'Université Joseph Ki-Zerbo – Ouagadougou, Burkina Faso',
  },
  {
    year: '2008',
    degree: 'Master Spécialisé — Génie Sanitaire & Environnement',
    institution: 'Institut International d\'Ingénierie de l\'Eau et de l\'Environnement (2iE) – Ouagadougou',
  },
  {
    year: '2005',
    degree: 'Ingénieur des Travaux — Gestion de l\'Eau & de l\'Environnement',
    institution: 'ESTBA / Université de Lomé – Togo',
  },
]

const CIRCUMFERENCE = 2 * Math.PI * 40 // r=40 → ≈251.33

// ─── NAVBAR ────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'À propos', href: '#about' },
    { label: 'Expérience', href: '#experience' },
    { label: 'Compétences', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <nav
      className={`fixed top-5 left-1/2 z-50 flex items-center gap-6 px-5 py-3 rounded-full transition-all duration-500
        ${scrolled
          ? 'bg-background/70 backdrop-blur-xl border border-primary/10 shadow-lg'
          : 'bg-transparent'
        }`}
      style={{ transform: 'translateX(-50%)', whiteSpace: 'nowrap' }}
    >
      <span className="font-mono text-sm font-medium text-accent tracking-widest">TK</span>

      <div className="hidden md:flex items-center gap-5">
        {links.map(({ label, href }) => (
          <a
            key={href}
            href={href}
            className={`text-sm font-medium link-lift
              ${scrolled ? 'text-graphite hover:text-accent' : 'text-white/80 hover:text-white'}`}
          >
            {label}
          </a>
        ))}
      </div>

      <a
        href="/CV-tchaa.pdf"
        download
        className="btn-magnetic hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full
          bg-accent text-white text-sm font-medium"
      >
        <Download size={14} />
        Télécharger CV
      </a>

      {/* Mobile hamburger */}
      <button
        className="md:hidden flex flex-col gap-1 p-1"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Menu"
        aria-expanded={menuOpen}
      >
        {[0, 1, 2].map(i => (
          <span
            key={i}
            className={`block h-0.5 w-5 transition-all duration-300
              ${scrolled ? 'bg-primary' : 'bg-white'}`}
          />
        ))}
      </button>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="absolute top-14 left-1/2 -translate-x-1/2 w-52 bg-background rounded-2xl
          shadow-xl border border-primary/10 p-4 flex flex-col gap-3">
          {links.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-graphite hover:text-accent transition-colors"
            >
              {label}
            </a>
          ))}
          <a href="/CV-tchaa.pdf" download
            className="mt-1 text-center px-4 py-2 rounded-full bg-accent text-white text-sm font-medium">
            Télécharger CV
          </a>
        </div>
      )}
    </nav>
  )
}

// ─── HERO ──────────────────────────────────────────────────────────────────
function Hero() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-item', {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.12,
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={ref}
      className="relative h-dvh bg-primary flex items-center justify-center overflow-hidden"
    >
      <div className="text-center px-6 max-w-3xl mx-auto">
        {/* Photo de profil */}
        <img
          src="/photo-profil.jpg"
          alt="Tchaa KATANSAOU"
          width="144"
          height="144"
          fetchpriority="high"
          className="hero-item mx-auto mb-8 w-36 h-36 rounded-full border-2 border-accent object-cover object-top"
        />

        {/* Name */}
        <h1 className="hero-item font-sans font-bold leading-none tracking-tight text-white mb-4"
          style={{ fontSize: 'clamp(2.5rem, 8vw, 5.5rem)' }}>
          Tchaa<br />KATANSAOU
        </h1>

        {/* Title */}
        <p className="hero-item font-serif italic text-white/60 mb-8"
          style={{ fontSize: 'clamp(1rem, 2.5vw, 1.5rem)' }}>
          Ingénieur Génie Sanitaire &amp; Environnement ·<br className="sm:hidden" />{' '}
          Épidémiologiste de Terrain
        </p>

        {/* Stats */}
        <div className="hero-item flex flex-wrap justify-center items-center gap-2 mb-10 font-mono text-white/40"
          style={{ fontSize: '0.8rem' }}>
          <span>15+ ans d&apos;expérience</span>
          <span className="text-accent">|</span>
          <span>5 publications scientifiques</span>
          <span className="text-accent">|</span>
          <span className="flex items-center gap-1"><MapPin size={12} />Lomé, Togo</span>
        </div>

        {/* CTAs */}
        <div className="hero-item flex flex-wrap justify-center gap-4">
          <a
            href="/CV-tchaa.pdf"
            download
            className="btn-magnetic inline-flex items-center gap-2 px-8 py-3 rounded-full
              bg-accent text-white font-medium"
          >
            <Download size={16} />
            Télécharger CV
          </a>
          <a
            href="#contact"
            className="link-lift inline-flex items-center px-8 py-3 rounded-full
              border border-white/20 text-white/70 font-medium hover:border-white/40 hover:text-white
              transition-colors duration-200"
          >
            Me contacter
          </a>
        </div>
      </div>

      {/* Subtle bottom gradient */}
      <div className="absolute bottom-0 inset-x-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(to top, rgba(28,28,30,1), transparent)' }} />
    </section>
  )
}

// ─── ABOUT ─────────────────────────────────────────────────────────────────
function About() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-left', {
        x: -40, opacity: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 75%' },
      })
      gsap.from('.about-right', {
        x: 40, opacity: 0, duration: 0.9, ease: 'power3.out', delay: 0.15,
        scrollTrigger: { trigger: ref.current, start: 'top 75%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={ref} className="py-28 px-6 bg-background">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-start">
          {/* Left — dramatic title */}
          <div className="about-left">
            <h2
              className="font-serif italic text-primary leading-none"
              style={{ fontSize: 'clamp(3.5rem, 9vw, 6rem)' }}
            >
              À<br />propos
            </h2>
          </div>

          {/* Right — text with accent line */}
          <div className="about-right relative pl-8">
            <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-accent rounded-full" />
            <p className="font-sans text-graphite leading-relaxed"
              style={{ fontSize: 'clamp(1rem, 1.5vw, 1.15rem)', lineHeight: 1.75 }}>
              Ingénieur en génie sanitaire et environnement avec plus de 15 ans d&apos;expérience
              dans la gestion de l&apos;environnement, des eaux usées et l&apos;évaluation des
              risques sanitaires. Expert en épidémiologie de terrain avec une spécialisation
              dans la surveillance des polluants dans les eaux et l&apos;environnement.
            </p>
            <p className="font-sans text-graphite/70 mt-6 leading-relaxed"
              style={{ fontSize: 'clamp(0.9rem, 1.3vw, 1rem)', lineHeight: 1.75 }}>
              Point focal adjoint de la Convention de Minamata sur le mercure au Togo.
              Auteur de 5 publications scientifiques présentées dans des congrès internationaux
              d&apos;épidémiologie (ADELF-EPITER, SOBUSAP). Membre de l&apos;AFENET et de
              l&apos;Ordre National des Ingénieurs du Togo.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── EXPERIENCE ─────────────────────────────────────────────────────────────
function ExperienceCard({ exp }) {
  return (
    <div
      className="bg-background rounded-[2rem] p-7 shadow-sm border border-primary/5
        hover:shadow-md hover:scale-[1.01] transition-all duration-200"
    >
      <span className="font-mono text-accent text-sm block mb-3">{exp.period}</span>
      <h3 className="font-sans font-bold text-primary text-lg mb-1">{exp.title}</h3>
      <p className="text-graphite/60 text-sm mb-4 font-medium">{exp.company}</p>
      <p className="text-graphite text-sm leading-relaxed">{exp.description}</p>
    </div>
  )
}

function Experience() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.exp-row').forEach((row, i) => {
        const isLeft = i % 2 === 0
        const card = row.querySelector('.exp-card')
        const dot = row.querySelector('.timeline-dot')

        gsap.from(card, {
          x: isLeft ? -50 : 50,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: row, start: 'top 82%' },
        })
        if (dot) {
          gsap.from(dot, {
            scale: 0,
            duration: 0.4,
            ease: 'back.out(2)',
            scrollTrigger: { trigger: row, start: 'top 82%' },
          })
        }
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="experience" ref={ref} className="py-28 px-6 bg-background/80">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-sans font-bold text-primary tracking-tight mb-16"
          style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}>
          Expérience
        </h2>

        <div className="relative">
          {/* Center line — desktop only */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-accent/25"
            style={{ transform: 'translateX(-50%)' }} />

          <div className="space-y-12 md:space-y-16">
            {EXPERIENCES.map((exp, i) => {
              const isLeft = i % 2 === 0
              return (
                <div key={exp.title} className="exp-row relative md:grid md:grid-cols-2 md:gap-16">
                  {/* Timeline dot */}
                  <div
                    className="timeline-dot hidden md:block absolute top-8 w-4 h-4 rounded-full
                      bg-accent border-4 border-background shadow z-10"
                    style={{ left: '50%', transform: 'translate(-50%, 0)' }}
                  />

                  {isLeft ? (
                    <>
                      <div className="exp-card md:pr-6"><ExperienceCard exp={exp} /></div>
                      <div />
                    </>
                  ) : (
                    <>
                      <div />
                      <div className="exp-card md:pl-6"><ExperienceCard exp={exp} /></div>
                    </>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── SKILLS ────────────────────────────────────────────────────────────────
function SkillCard({ skill }) {
  const cardRef = useRef(null)
  const circleRef = useRef(null)
  const countRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const counter = { val: 0 }
      const tl = gsap.timeline({
        scrollTrigger: { trigger: cardRef.current, start: 'top 85%', once: true },
      })
      tl.to(
        counter,
        {
          val: skill.level,
          duration: 1.4,
          ease: 'power2.out',
          onUpdate() {
            if (countRef.current) countRef.current.textContent = Math.round(counter.val) + '%'
          },
        },
        0,
      )
      tl.to(
        circleRef.current,
        {
          strokeDashoffset: CIRCUMFERENCE * (1 - skill.level / 100),
          duration: 1.4,
          ease: 'power2.out',
        },
        0,
      )
    }, cardRef)
    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={cardRef}
      className="bg-background rounded-[2rem] p-6 shadow-sm border border-primary/5
        flex flex-col items-center gap-4 hover:-translate-y-1 hover:shadow-md transition-all duration-200"
    >
      {/* Circular SVG */}
      <div className="relative w-24 h-24">
        <svg width="96" height="96" viewBox="0 0 100 100" className="-rotate-90">
          <circle cx="50" cy="50" r="40" fill="none" stroke="var(--cv-track)" strokeWidth="6" />
          <circle
            ref={circleRef}
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="var(--cv-accent)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={CIRCUMFERENCE}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span ref={countRef} className="font-mono text-base font-semibold text-primary">
            0%
          </span>
        </div>
      </div>
      <span className="font-sans text-graphite text-sm font-medium text-center leading-snug">
        {skill.name}
      </span>
    </div>
  )
}

function Skills() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.skill-item', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: { trigger: ref.current, start: 'top 75%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="skills" ref={ref} className="py-28 px-6 bg-primary">
      <div className="max-w-5xl mx-auto">
        <h2
          className="font-sans font-bold text-white tracking-tight mb-16"
          style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}
        >
          Compétences
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {SKILLS.map((skill) => (
            <div key={skill.name} className="skill-item">
              <SkillCard skill={skill} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── EDUCATION ──────────────────────────────────────────────────────────────
function Education() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.edu-card', {
        y: 30,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: { trigger: ref.current, start: 'top 75%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="education" ref={ref} className="py-28 px-6" style={{ background: 'rgba(28,28,30,0.97)' }}>
      <div className="max-w-3xl mx-auto">
        <h2
          className="font-sans font-bold text-white tracking-tight mb-16"
          style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}
        >
          Formation
        </h2>
        <div className="space-y-5">
          {EDUCATION.map((edu) => (
            <div
              key={edu.degree}
              className="edu-card rounded-[2rem] p-7 border border-white/8"
              style={{ background: 'rgba(255,255,255,0.04)' }}
            >
              <span className="font-mono text-accent text-sm block mb-3">{edu.year}</span>
              <h3 className="font-sans font-bold text-white text-lg mb-1">{edu.degree}</h3>
              <p className="text-white/50 text-sm">{edu.institution}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── CONTACT ────────────────────────────────────────────────────────────────
function Contact() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(['.contact-title', '.contact-links', '.contact-cta'], {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: { trigger: ref.current, start: 'top 75%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  const links = [
    { icon: Mail, label: 'katantchaa@gmail.com', href: 'mailto:katantchaa@gmail.com' },
    { icon: IconWhatsapp, label: '+228 90 94 14 99', href: 'https://wa.me/22890941499' },
    { icon: IconLinkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/tchaa-katansaou-854a56321/' },
    { icon: IconGithub, label: 'GitHub', href: 'https://github.com/Tkatansaou' },
  ]

  return (
    <section id="contact" ref={ref} className="py-28 px-6 bg-accent">
      <div className="max-w-2xl mx-auto text-center">
        <h2
          className="contact-title font-serif italic text-white leading-tight mb-12"
          style={{ fontSize: 'clamp(2.8rem, 7vw, 5rem)' }}
        >
          Travaillons<br />ensemble
        </h2>

        <div className="contact-links flex flex-wrap justify-center gap-8 mb-12">
          {links.map(({ icon: Icon, label, href }) => (
            <a
              key={href}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="flex items-center gap-2 text-white/80 hover:text-white
                link-lift font-medium transition-colors duration-200"
            >
              <Icon size={18} />
              <span>{label}</span>
            </a>
          ))}
        </div>

        <a
          href="/CV-tchaa.pdf"
          download
          className="contact-cta btn-magnetic inline-flex items-center gap-3 px-10 py-4
            rounded-full bg-white text-accent font-bold text-lg shadow-lg"
        >
          <Download size={20} />
          Télécharger mon CV
        </a>
      </div>
    </section>
  )
}

// ─── FOOTER ─────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="bg-primary rounded-t-[4rem] py-14 px-8">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="font-sans font-bold text-white text-lg mb-1">Tchaa KATANSAOU</p>
          <p className="font-mono text-white/35 text-xs">
            Ingénieur Génie Sanitaire · Épidémiologiste · 2026
          </p>
        </div>
        <div className="font-mono text-white/35 text-xs">
          Fait avec le vibe coding
        </div>
        <div className="flex items-center gap-2">
          <div
            className="pulse-dot w-2 h-2 rounded-full bg-green-400"
          />
          <span className="font-mono text-white/35 text-xs">En ligne</span>
        </div>
      </div>
    </footer>
  )
}

// ─── APP ────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="bg-background font-sans overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Education />
      <Contact />
      <Footer />
    </div>
  )
}
