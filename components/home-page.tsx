'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { useEffect, useState, type FormEvent } from 'react'
import {
  ArrowRight,
  AudioLines,
  BadgeCheck,
  BookOpen,
  Calculator,
  ChartNoAxesColumn,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Clock,
  FlaskConical,
  Globe2,
  GraduationCap,
  Heart,
  Languages,
  Laptop,
  LibraryBig,
  Lightbulb,
  Mail,
  MapPin,
  Menu,
  Monitor,
  Navigation,
  Palette,
  Pencil,
  Phone,
  PieChart,
  Play,
  Send,
  Sparkles,
  Sprout,
  Star,
  Trophy,
  UsersRound,
  X,
} from 'lucide-react'

const WHATSAPP_NUMBER = '919677022212'
const DISPLAY_PHONE = '+91 96770 22212'
const WHATSAPP_DEFAULT_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Hello Sai Vak Vadhini Tuition Centre! I would like to enquire about online/offline classes and book a free assessment session.'
)}`
const MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=6%2C%20Krishna%20St%2C%20Bharath%20Nagar%2C%20Adambakkam%2C%20Chennai%20600088&t=&z=16&ie=UTF8&iwloc=&output=embed'
const MAPS_DIRECTIONS_URL =
  'https://www.google.com/maps/search/?api=1&query=6+Krishna+St+Bharath+Nagar+Adambakkam+Chennai+600088'

const courses = [
  { name: 'Mathematics', sub: 'All Boards & Grades', icon: Calculator, color: 'blue' },
  { name: 'Science', sub: 'Physics, Chemistry & Bio', icon: FlaskConical, color: 'green' },
  { name: 'Social Science', sub: 'History, Civics & Geo', icon: Globe2, color: 'aqua' },
  { name: 'Computer Science', sub: 'Coding & Fundamentals', icon: Laptop, color: 'mint' },
  { name: 'Accountancy', sub: 'Class 11 & 12 Commerce', icon: ChartNoAxesColumn, color: 'peach' },
  { name: 'Statistics', sub: 'for Economics', icon: PieChart, color: 'cream' },
  { name: 'English', sub: 'Grammar & Literature', icon: BookOpen, color: 'lavender' },
  { name: 'Phonetics', sub: 'Reading & Pronunciation', icon: AudioLines, color: 'peach' },
  { name: 'Tamil', sub: 'Reading, Writing & Lit.', icon: Languages, color: 'rose' },
  { name: 'Hindi', sub: 'Prathamic to Praveen', icon: Languages, color: 'cream' },
  { name: 'Drawing', sub: 'Creative Art & Sketching', icon: Palette, color: 'yellow' },
  { name: 'Handwriting', sub: 'Neatness & Speed', icon: Pencil, color: 'blue' },
  { name: 'Physics & Chemistry', sub: 'Concepts & Numericals', icon: FlaskConical, color: 'aqua' },
  { name: 'Biology', sub: 'Diagrams & Life Sciences', icon: Sprout, color: 'mint' },
  { name: 'Spoken English', sub: 'Fluency & Confidence', icon: AudioLines, color: 'lavender' },
  { name: 'Olympiad & Exam Prep', sub: 'NTSE, Board & Mock Tests', icon: Trophy, color: 'yellow' },
]

const learningModes = [
  {
    title: 'Offline Classroom',
    badge: 'Adambakkam, Chennai',
    icon: UsersRound,
    points: [
      'Small-batch face-to-face mentoring',
      'Distraction-free study environment',
      'On-spot notebook & homework review',
    ],
  },
  {
    title: 'Online Live Classes',
    badge: 'India & Abroad',
    icon: Monitor,
    points: [
      'Interactive 1-on-1 & small-group live sessions',
      'Digital whiteboard, notes & recorded recaps',
      'Flexible time-zone friendly schedules',
    ],
  },
  {
    title: 'Hybrid Flexible Mode',
    badge: 'Best of Both',
    icon: Globe2,
    points: [
      'Switch seamlessly between centre & online',
      'Ideal during exams, travel, or weather days',
      'Unified weekly tests & parent feedback',
    ],
  },
]

const boards = [
  { name: 'CBSE', detail: 'Grades 1 – 12 · NCERT & Exemplar focus' },
  { name: 'ICSE / ISC', detail: 'Grades 1 – 12 · Concept-rich syllabus' },
  { name: 'TN State Board', detail: 'Samacheer Kalvi · Board exam prep' },
  { name: 'IGCSE & IB', detail: 'International curricula · Online & in-person' },
]

const methodSteps = [
  {
    step: '01',
    title: 'Free Diagnostic Assessment',
    desc: 'We start with a friendly one-on-one session to understand your child’s current level, strengths, and learning gaps.',
    tag: 'Learn',
  },
  {
    step: '02',
    title: 'Concept-First Coaching',
    desc: 'Small batches and personalized attention ensure every topic is understood deeply—never memorized blindly.',
    tag: 'Practice',
  },
  {
    step: '03',
    title: 'Regular Tests & Parent Updates',
    desc: 'Weekly chapter tests, clear feedback, and consistent parent check-ins build exam confidence and lasting results.',
    tag: 'Excel',
  },
]

const highlights = [
  { title: 'Individual Attention', text: 'Small batches and personalized guidance tailored to every student’s pace.', icon: UsersRound },
  { title: 'Concept Clarity', text: 'Strong fundamentals and logical thinking for lasting academic results.', icon: Lightbulb },
  { title: 'Value Education', text: 'Nurturing discipline, respect, kindness, and character alongside marks.', icon: Heart },
]

const reasons = [
  { title: 'Experienced Faculty', desc: 'Dedicated educators with years of board-exam mentoring.', icon: Trophy },
  { title: 'Regular Tests & Feedback', desc: 'Chapter-wise assessments with actionable progress reports.', icon: ClipboardCheck },
  { title: 'Free Assessment Session', desc: 'Evaluate learning needs before enrolling—zero obligation.', icon: BadgeCheck },
  { title: 'Quality Study Materials', desc: 'Curated notes, worksheets, and past-paper practice sets.', icon: LibraryBig },
  { title: 'Online & In-Person Classes', desc: 'Flexible live online classes or Adambakkam classroom batches.', icon: Monitor },
  { title: 'Students in India & Abroad', desc: 'Trusted by families across Chennai, India, and overseas.', icon: Globe2 },
]

const testimonials = [
  {
    quote: 'Excellent individual attention and very helpful study materials. My child’s confidence and marks in Mathematics have improved tremendously!',
    name: 'Priya Kumar',
    role: 'Parent · Class 9 CBSE',
    img: '/gallery-reading.png',
  },
  {
    quote: 'Regular tests and the friendly approach helped me understand tough concepts easily and score much better in my board exams.',
    name: 'Arjun S',
    role: 'Student · Class 10 ICSE',
    img: '/gallery-study.png',
  },
  {
    quote: 'A wonderful place for quality education with strong moral values. Teachers genuinely care about every student’s growth.',
    name: 'Meena R',
    role: 'Parent · Class 7 State Board',
    img: '/about-classroom.png',
  },
  {
    quote: 'Online 1-on-1 sessions are so well structured and interactive. Even from abroad, my daughter feels completely supported.',
    name: 'Karthik V',
    role: 'Parent · Grade 8 IGCSE (Online)',
    img: '/gallery-classroom.png',
  },
  {
    quote: 'Weekly chapter tests and clear doubt-clearing sessions helped me jump from 72% to 94% in Class 12 Accountancy & Maths.',
    name: 'Divya Lakshmi',
    role: 'Student · Class 12 CBSE',
    img: '/gallery-library.png',
  },
  {
    quote: 'My son’s handwriting, phonetics, and reading fluency improved within just two months. Very patient and encouraging teachers.',
    name: 'Suresh Babu',
    role: 'Parent · Class 4 ICSE',
    img: '/gallery-reading.png',
  },
]

const gallery = [
  { src: '/gallery-classroom.png', alt: 'Bright, welcoming tuition classroom', caption: 'Focused Classroom' },
  { src: '/gallery-study.png', alt: 'Students learning together', caption: 'Guided Study' },
  { src: '/gallery-reading.png', alt: 'Students browsing books', caption: 'Reading Corner' },
  { src: '/gallery-library.png', alt: 'Library shelves and a green plant', caption: 'Resource Library' },
  { src: '/about-classroom.png', alt: 'Teacher guiding students through classwork', caption: '1-on-1 Mentoring' },
]

const nav = [
  ['Home', '#home'],
  ['Courses', '#courses'],
  ['Programs', '#programs'],
  ['About', '#about'],
  ['Why Us', '#why-us'],
  ['Testimonials', '#testimonials'],
  ['Gallery', '#gallery'],
  ['Location & Map', '#contact'],
]

const fade = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' as const } },
}

function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <div className={`brand-mark ${light ? 'brand-mark-light' : ''}`} aria-label="Sai Vak Vadhini logo">
      <Image
        src="/logo.jpg"
        alt="Sai Vak Vadhini Tuition Centre Logo"
        fill
        sizes={light ? '84px' : '60px'}
        style={{ objectFit: 'cover' }}
      />
    </div>
  )
}

function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.95L0 24l6.32-1.66a11.86 11.86 0 0 0 5.74 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42Zm-8.46 18.3h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.75.98 1-3.65-.24-.38a9.86 9.86 0 0 1-1.51-5.24c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.88-9.89 9.88Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  )
}

function WaveDivider({
  fill,
  bg = 'transparent',
  variant = 'smooth',
  flip = false,
}: {
  fill: string
  bg?: string
  variant?: 'smooth' | 'layered' | 'gentle'
  flip?: boolean
}) {
  return (
    <div
      className={`wave-divider${flip ? ' wave-flip' : ''}`}
      style={{ backgroundColor: bg }}
      aria-hidden="true"
    >
      {variant === 'layered' ? (
        <svg viewBox="0 0 1440 96" preserveAspectRatio="none">
          <path
            d="M0,42 C240,92 480,4 720,44 C960,84 1200,12 1440,52 L1440,96 L0,96 Z"
            fill={fill}
            opacity="0.45"
          />
          <path
            d="M0,62 C320,16 640,96 960,54 C1180,26 1340,48 1440,66 L1440,96 L0,96 Z"
            fill={fill}
          />
        </svg>
      ) : variant === 'gentle' ? (
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path
            d="M0,48 C360,8 1080,88 1440,36 L1440,80 L0,80 Z"
            fill={fill}
          />
        </svg>
      ) : (
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none">
          <path
            d="M0,32 C280,88 560,8 880,48 C1140,80 1320,42 1440,26 L1440,90 L0,90 Z"
            fill={fill}
          />
        </svg>
      )}
    </div>
  )
}

export default function HomePage() {
  const [testimonialOffset, setTestimonialOffset] = useState(0)
  const [hasScrolled, setHasScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('#home')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [formState, setFormState] = useState({
    studentName: '',
    gradeBoard: '',
    subject: 'Mathematics',
    mode: 'Offline (Adambakkam Centre)',
    phone: '',
  })

  useEffect(() => {
    const updateScrolledState = () => setHasScrolled(window.scrollY > 12)
    updateScrolledState()
    window.addEventListener('scroll', updateScrolledState, { passive: true })
    return () => window.removeEventListener('scroll', updateScrolledState)
  }, [])

  useEffect(() => {
    const sectionIds = nav.map(([, href]) => href.slice(1))
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveSection(`#${visible[0].target.id}`)
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const orderedTestimonials = Array.from(
    { length: 3 },
    (_, i) => testimonials[(i + testimonialOffset + testimonials.length) % testimonials.length]
  )

  const handleCourseSelect = (courseName: string) => {
    setFormState((prev) => ({ ...prev, subject: courseName }))
    setSubmitted(false)
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleWhatsAppSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const message = [
      'Hello Sai Vak Vadhini Tuition Centre!',
      'I would like to book a Free Assessment Session:',
      `• Student Name: ${formState.studentName || 'Not specified'}`,
      `• Grade & Board: ${formState.gradeBoard || 'Not specified'}`,
      `• Subject(s): ${formState.subject}`,
      `• Preferred Mode: ${formState.mode}`,
      `• Parent Phone: ${formState.phone || 'Not specified'}`,
    ].join('\n')

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
    setSubmitted(true)
  }

  return (
    <main>
      <header className={`site-header${hasScrolled ? ' scrolled' : ''}`}>
        <a className="brand" href="#home">
          <BrandMark />
          <span>
            <b>SAI VAK VADHINI</b>
            <small>Tuition Centre</small>
          </span>
        </a>

        <nav aria-label="Main navigation">
          {nav.map(([label, href]) => (
            <a
              className={activeSection === href ? 'active' : ''}
              href={href}
              key={label}
              onClick={() => setActiveSection(href)}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a
            className="button button-whatsapp button-small"
            href={WHATSAPP_DEFAULT_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
          >
            <WhatsAppIcon size={15} />
            <span className="hide-sm">WhatsApp</span>
          </a>
          <a className="button button-small" href="#contact">
            Free Assessment <ArrowRight size={15} />
          </a>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="mobile-nav-drawer" role="dialog" aria-label="Mobile navigation">
          {nav.map(([label, href]) => (
            <a href={href} key={label} onClick={() => setMobileMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a
            className="button button-whatsapp"
            href={WHATSAPP_DEFAULT_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
          >
            <WhatsAppIcon size={16} /> Chat on WhatsApp
          </a>
        </div>
      )}

      <section className="hero-band" id="home">
        <div className="hero section-wrap">
          <div className="hero-copy">
            <span className="eyebrow">
              <GraduationCap size={16} fill="currentColor" /> Learn <i>•</i> Practice <i>•</i> Excel
            </span>
            <h1>
              SAI VAK VADHINI
              <br />
              <em>Tuition Centre</em>
            </h1>
            <p className="hero-tagline">Building Strong Concepts... Shaping Bright Futures...</p>
            <p className="hero-description">
              Personalized academic coaching for students across all grades and boards—available in{' '}
              <strong>both Online &amp; Offline modes</strong> at our Adambakkam, Chennai centre and worldwide.
            </p>
            <div className="hero-actions">
              <a className="button" href="#contact">
                Book a Free Assessment <ArrowRight size={17} />
              </a>
              <a className="button button-outline" href="#about">
                <Play size={14} fill="currentColor" /> Our Story
              </a>
            </div>
            <div className="hero-metrics" aria-label="Key highlights">
              <div>
                <strong>Grades 1–12</strong>
                <span>All Major Boards</span>
              </div>
              <div>
                <strong>Online &amp; Offline</strong>
                <span>Dual Learning Modes</span>
              </div>
              <div>
                <strong>India &amp; Abroad</strong>
                <span>Individual Attention</span>
              </div>
            </div>
          </div>
        </div>
        <WaveDivider fill="#ffffff" variant="layered" />
      </section>

      <section className="courses section-wrap" id="courses">
        <motion.div
          className="section-heading"
          variants={fade}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <span>Our Courses</span>
          <h2>Comprehensive Coaching for All Subjects</h2>
          <p className="section-subtitle">
            Structured conceptual coaching, regular practice sheets, and exam readiness across school subjects and
            skill-building programs.
          </p>
        </motion.div>
        <div className="course-grid">
          {courses.map(({ name, sub, icon: Icon, color }, i) => (
            <motion.button
              type="button"
              className={`course-card ${color}`}
              key={name}
              variants={fade}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              onClick={() => handleCourseSelect(name)}
              aria-label={`Enquire about ${name}`}
            >
              <span className="course-icon">
                <Icon size={24} strokeWidth={2.1} />
              </span>
              <strong>{name}</strong>
              {sub && <small>{sub}</small>}
              <span className="course-enquire">Enquire →</span>
            </motion.button>
          ))}
        </div>
      </section>

      <WaveDivider fill="#fbf9f0" bg="#ffffff" variant="smooth" />

      <section className="programs-band" id="programs">
        <div className="section-wrap programs-inner">
          <motion.div
            className="section-heading"
            variants={fade}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <span>Learn · Practice · Excel</span>
            <h2>Curricula &amp; Our 3-Step Learning Method</h2>
            <p className="section-subtitle">
              Tailored study plans aligned with each board’s exam pattern, delivered with warmth and accountability.
            </p>
          </motion.div>

          <div className="boards-grid">
            {boards.map((board) => (
              <div className="board-pill" key={board.name}>
                <Sparkles size={18} />
                <div>
                  <strong>{board.name}</strong>
                  <span>{board.detail}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="modes-grid">
            {learningModes.map(({ title, badge, icon: Icon, points }) => (
              <div className="mode-card" key={title}>
                <div className="mode-card-head">
                  <span className="mode-icon">
                    <Icon size={22} />
                  </span>
                  <div>
                    <small>{badge}</small>
                    <h3>{title}</h3>
                  </div>
                </div>
                <ul>
                  {points.map((pt) => (
                    <li key={pt}>
                      <CheckCircle2 size={15} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="method-grid">
            {methodSteps.map((item, idx) => (
              <motion.article
                className="method-card"
                key={item.step}
                variants={fade}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
              >
                <div className="method-top">
                  <span className="method-step">{item.step}</span>
                  <span className="method-tag">{item.tag}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <WaveDivider fill="#ffffff" bg="#fbf9f0" variant="gentle" />

      <section className="about section-wrap" id="about">
        <motion.div
          className="about-image"
          initial={{ opacity: 0, scale: 1.02 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Image
            src="/about-classroom.png"
            alt="Teacher helping two students with their classwork"
            fill
            sizes="(max-width: 760px) 100vw, 40vw"
          />
        </motion.div>

        <motion.div
          className="about-copy"
          variants={fade}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <span className="mini-heading">About Us</span>
          <h2>
            Where Learning
            <br />
            Meets Values
          </h2>
          <p>
            At <b>SAI VAK VADHINI</b>, we believe education is not just about marks, but also about character. Our
            mission is to provide concept-focused learning with individual attention, discipline, respect, kindness, and
            perseverance—building confident lifelong learners.
          </p>
          <div className="about-cta-row">
            <a className="button" href="#contact">
              Know More About Us <ArrowRight size={16} />
            </a>
            <a
              className="button button-outline"
              href={WHATSAPP_DEFAULT_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon size={15} /> Talk to a Mentor
            </a>
          </div>
        </motion.div>

        <div className="about-highlights">
          {highlights.map(({ title, text, icon: Icon }) => (
            <div className="highlight" key={title}>
              <span>
                <Icon size={24} fill={title === 'Value Education' ? 'currentColor' : 'none'} />
              </span>
              <div>
                <b>{title}</b>
                <small>{text}</small>
              </div>
            </div>
          ))}
        </div>
      </section>

      <WaveDivider fill="#f2f7ec" bg="#ffffff" variant="layered" />

      <section className="why" id="why-us">
        <div className="section-wrap">
          <div className="section-heading compact">
            <h2>Why Choose SAI VAK VADHINI?</h2>
            <p className="section-subtitle">
              A supportive academic environment designed for measurable progress and peace of mind for parents.
            </p>
          </div>
          <div className="reason-grid">
            {reasons.map(({ title, desc, icon: Icon }, i) => (
              <motion.div
                className="reason"
                key={title}
                variants={fade}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="reason-icon">
                  <Icon size={28} strokeWidth={1.8} />
                </div>
                <b>{title}</b>
                <span>{desc}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <WaveDivider fill="#ffffff" bg="#f2f7ec" variant="smooth" />

      <section className="testimonials section-wrap" id="testimonials">
        <div className="section-heading compact">
          <h2>What Parents &amp; Students Say</h2>
          <p className="section-subtitle">Real stories from families learning with us in Chennai and online.</p>
        </div>
        <div className="testimonial-stage">
          <button
            className="carousel-arrow left"
            aria-label="Previous testimonials"
            onClick={() =>
              setTestimonialOffset((testimonialOffset - 1 + testimonials.length) % testimonials.length)
            }
          >
            <ChevronLeft size={20} />
          </button>
          <div className="testimonial-grid">
            {orderedTestimonials.map(({ quote, name, role, img }) => (
              <article className="testimonial-card" key={name}>
                <p className="testimonial-quote">“{quote}”</p>
                <div className="testimonial-meta">
                  <Image src={img} alt={`${name}, parent or student`} width={54} height={54} />
                  <div>
                    <strong>{name}</strong>
                    <small>{role}</small>
                  </div>
                  <span className="stars" role="img" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star key={index} size={14} fill="currentColor" strokeWidth={1.5} />
                    ))}
                  </span>
                </div>
              </article>
            ))}
          </div>
          <button
            className="carousel-arrow right"
            aria-label="Next testimonials"
            onClick={() => setTestimonialOffset((testimonialOffset + 1) % testimonials.length)}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </section>

      <section className="gallery section-wrap" id="gallery">
        <div className="section-heading compact">
          <h2>Our Learning Environment</h2>
          <p className="section-subtitle">A calm, welcoming space in Adambakkam built for focus and curiosity.</p>
        </div>
        <div className="gallery-grid">
          {gallery.map((item) => (
            <figure key={item.src}>
              <Image src={item.src} alt={item.alt} fill sizes="(max-width: 760px) 72vw, 20vw" />
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <WaveDivider fill="#fbf9f0" bg="#ffffff" variant="gentle" />

      <section className="contact-map-band" id="contact">
        <div className="section-wrap contact-map-inner">
          <div className="section-heading">
            <span>Visit or Connect Instantly</span>
            <h2>Location Map &amp; WhatsApp Enquiry</h2>
            <p className="section-subtitle">
              Visit our Adambakkam centre or send your child’s details directly on WhatsApp to schedule a free
              assessment.
            </p>
          </div>

          <div className="contact-map-grid">
            <div className="map-card">
              <div className="map-frame-wrap">
                <iframe
                  title="Sai Vak Vadhini Tuition Centre Location Map"
                  src={MAPS_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <div className="map-details">
                <div className="map-address">
                  <MapPin size={20} />
                  <div>
                    <strong>SAI VAK VADHINI Tuition Centre</strong>
                    <p>6, Krishna St, Bharath Nagar, Adambakkam, Chennai - 600088</p>
                  </div>
                </div>
                <div className="map-meta-row">
                  <span>
                    <Clock size={16} /> Mon – Sat: 6:30 AM – 8:30 AM &amp; 4:00 PM – 8:30 PM
                  </span>
                  <a
                    className="button button-outline button-small"
                    href={MAPS_DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Navigation size={14} /> Get Directions
                  </a>
                </div>
              </div>
            </div>

            <div className="enquiry-card">
              <div className="enquiry-header">
                <span className="whatsapp-badge">
                  <WhatsAppIcon size={16} /> WhatsApp Integrated
                </span>
                <h3>Book a Free Assessment Session</h3>
                <p>Fill in quick details below and send directly to our academic coordinator on WhatsApp.</p>
              </div>

              <form className="enquiry-form" onSubmit={handleWhatsAppSubmit}>
                <div className="form-row">
                  <label>
                    Student Name
                    <input
                      type="text"
                      required
                      placeholder="e.g., Ananya Krishnan"
                      value={formState.studentName}
                      onChange={(e) => setFormState({ ...formState, studentName: e.target.value })}
                    />
                  </label>
                  <label>
                    Grade &amp; Board
                    <input
                      type="text"
                      required
                      placeholder="e.g., Class 8 · CBSE"
                      value={formState.gradeBoard}
                      onChange={(e) => setFormState({ ...formState, gradeBoard: e.target.value })}
                    />
                  </label>
                </div>

                <div className="form-row">
                  <label>
                    Primary Subject
                    <select
                      value={formState.subject}
                      onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    >
                      {courses.map((c) => (
                        <option key={c.name} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                      <option value="All Subjects">All Subjects</option>
                    </select>
                  </label>

                  <label>
                    Class Mode
                    <select
                      value={formState.mode}
                      onChange={(e) => setFormState({ ...formState, mode: e.target.value })}
                    >
                      <option value="Offline (Adambakkam Centre)">Offline (Adambakkam Centre)</option>
                      <option value="Online Live Classes">Online Live Classes</option>
                      <option value="Hybrid (Online + Offline)">Hybrid (Online + Offline)</option>
                    </select>
                  </label>
                </div>

                <label>
                  Parent WhatsApp / Phone Number
                  <input
                    type="tel"
                    required
                    placeholder={DISPLAY_PHONE}
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                  />
                </label>

                <div className="enquiry-actions">
                  <button type="submit" className="button button-whatsapp">
                    <WhatsAppIcon size={17} /> Send Enquiry on WhatsApp <Send size={15} />
                  </button>
                  <a className="button button-outline" href={`tel:+${WHATSAPP_NUMBER}`}>
                    <Phone size={15} /> Call {DISPLAY_PHONE}
                  </a>
                </div>

                {submitted && (
                  <p className="form-success" role="status">
                    <CheckCircle2 size={16} /> Opening WhatsApp with your assessment request! You can also email us at{' '}
                    <a href="mailto:info@saivakvadhini.in">info@saivakvadhini.in</a>.
                  </p>
                )}
              </form>
            </div>
          </div>

          <section className="cta">
            <div className="cta-cap">
              <GraduationCap size={58} strokeWidth={1.4} />
            </div>
            <div className="cta-text">
              <h2>Give Your Child the Best Learning Experience</h2>
              <p>Book a free assessment session today—online or at our Adambakkam centre!</p>
            </div>
            <div className="cta-buttons">
              <a
                className="button button-gold"
                href={WHATSAPP_DEFAULT_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon size={17} /> WhatsApp Us <ArrowRight size={17} />
              </a>
            </div>
            <Sprout className="cta-leaf" size={68} />
          </section>
        </div>
      </section>

      <WaveDivider fill="#063d23" bg="#fbf9f0" variant="layered" />

      <footer className="footer">
        <div className="footer-main section-wrap">
          <div className="footer-brand">
            <BrandMark light />
            <div>
              <b>SAI VAK VADHINI</b>
              <span>Tuition Centre</span>
              <small>Learn · Practice · Excel</small>
            </div>
          </div>
          <div className="footer-links">
            <h3>Quick Links</h3>
            <div>
              {nav.slice(0, 6).map(([label, href]) => (
                <a href={href} key={label}>
                  {label}
                </a>
              ))}
            </div>
          </div>
          <div className="footer-modes">
            <h3>Learning Modes</h3>
            <ul>
              <li>Offline Classroom (Adambakkam)</li>
              <li>Online Live (India &amp; Abroad)</li>
              <li>Hybrid Flexible Batches</li>
              <li>Mon – Sat · 4:00 PM – 8:30 PM</li>
            </ul>
          </div>
          <div className="footer-contact">
            <h3>Contact Us</h3>
            <p>
              <MapPin size={16} fill="currentColor" />{' '}
              <span>
                6, Krishna St, Bharath Nagar,
                <br />
                Adambakkam, Chennai - 600088
              </span>
            </p>
            <a href={`tel:+${WHATSAPP_NUMBER}`}>
              <Phone size={15} fill="currentColor" /> {DISPLAY_PHONE}
            </a>
            <a href="mailto:info@saivakvadhini.in">
              <Mail size={15} fill="currentColor" /> info@saivakvadhini.in
            </a>
          </div>
          <div className="footer-social">
            <h3>Connect</h3>
            <div>
              <a
                aria-label="WhatsApp"
                href={WHATSAPP_DEFAULT_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon size={16} />
              </a>
              <a aria-label="Directions" href={MAPS_DIRECTIONS_URL} target="_blank" rel="noopener noreferrer">
                <MapPin size={16} />
              </a>
              <a aria-label="Email" href="mailto:info@saivakvadhini.in">
                <Mail size={16} />
              </a>
            </div>
          </div>
        </div>
        <div className="copyright">
          <span>© 2026 SAI VAK VADHINI Tuition Centre. All Rights Reserved.</span>
          <i>Education Today... A Better Tomorrow...</i>
        </div>
      </footer>

      <a
        className="floating-whatsapp"
        href={WHATSAPP_DEFAULT_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Sai Vak Vadhini Tuition Centre on WhatsApp"
      >
        <WhatsAppIcon size={24} />
        <span>Chat on WhatsApp</span>
      </a>
    </main>
  )
}
