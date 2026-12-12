import { useState, useEffect, useRef } from 'react'
import axios from 'axios'
import {
  FaShieldAlt, FaFolderOpen, FaTools, FaBug, FaGraduationCap,
  FaEnvelope, FaPhone, FaMapMarkerAlt, FaGlobe,
  FaGithub, FaLinkedin, FaDatabase, FaNetworkWired, FaLock,
  FaSearch, FaArrowRight, FaCheck, FaClock, FaBars, FaTimes,
} from 'react-icons/fa'

/* ─────────────────────────────── DATA ─────────────────────────────── */

const SERVICES = [
  {
    num: '01', icon: FaFolderOpen, title: 'Deleted File Recovery',
    tag: 'file_recovery',
    desc: 'Recover deleted files from NTFS, FAT32 and exFAT using file system recovery and file carving. Simple cases keep original names and folders; forensic-level cases add metadata and MFT analysis.',
    caps: ['File System Recovery', 'File Carving', 'Unallocated Space Scan', 'Metadata & MFT Analysis', 'Integrity Verification', 'Chain-of-Custody'],
  },
  {
    num: '02', icon: FaTools, title: 'File Corruption Repair',
    tag: 'file_repair',
    desc: 'Restore damaged PDF and DOCX files through structural analysis and component-level reconstruction — repairing headers and corrupted XML, then repackaging a clean, working file.',
    caps: ['Structural Analysis', 'PDF Header Repair', 'DOCX / XML Reconstruction', 'Hex Editing (HxD)', 'ZIP Repackaging', 'Content Verification'],
  },
  {
    num: '03', icon: FaBug, title: 'Malware Analysis',
    tag: 'malware_analysis',
    desc: 'Static, dynamic and reputation analysis to reverse-engineer malicious code and expose attacker behavior, persistence and intent — with clear indicators of compromise.',
    caps: ['Static Analysis', 'Dynamic / Sandbox', 'Reputation Analysis', 'Persistence Detection', 'IOC Extraction', 'C2 Mapping'],
  },
  {
    num: '04', icon: FaGraduationCap, title: 'Awareness Training',
    tag: 'awareness_training',
    desc: 'Scenario-driven security training to fortify your human layer against phishing, weak passwords and social engineering — measured with simulations, quizzes and scenarios.',
    caps: ['User Risk Assessment', 'Phishing Simulations', 'Workshops & Webinars', 'Scenario Exercises', 'Completion Certificates', 'Risk Report'],
  },
  {
    num: '05', icon: FaShieldAlt, title: 'DFIR',
    tag: 'incident_response',
    desc: 'Digital Forensics and Incident Response: triage, containment, evidence acquisition, forensic analysis, timeline reconstruction, eradication, recovery and full incident reporting.',
    caps: ['Incident Triage', 'Containment', 'Evidence Acquisition', 'Timeline Reconstruction', 'Eradication & Recovery', 'Incident Reporting'],
  },
]

const PRICING = [
  {
    icon: FaFolderOpen, title: 'File Recovery', from: '$0.25', unit: '/ file',
    note: 'Volume-based recovery across small, medium and large cases.',
    tiers: ['Small · 10–50 files', 'Medium · 50–300 files', 'Large · 300–2000 files'],
  },
  {
    icon: FaBug, title: 'Malware Analysis', from: '$25', unit: '/ case',
    note: 'From quick scans to full ransomware investigations.',
    tiers: ['Basic · few files + scan', 'Standard · infected device', 'Advanced · ransomware'],
  },
  {
    icon: FaGraduationCap, title: 'Awareness Training', from: '$150', unit: '/ session',
    note: 'Scenario-driven training sized to your team.',
    tiers: ['Small · under 50 people', 'Medium · 50–100 people', 'Large · 100+ people'],
  },
  {
    icon: FaShieldAlt, title: 'DFIR', from: '$200', unit: '/ case',
    note: 'Incident response scaled from one device to a whole network.',
    tiers: ['Basic · single device', 'Standard · multiple devices', 'Advanced · network-wide'],
  },
]

const INCLUDES = [
  'Documented chain-of-custody',
  'Integrity & hash verification',
  'Written recovery / incident report',
  'Strict NDA & confidentiality',
  '24/7 emergency response',
  'Pay-as-you-go — no retainer',
]

const VALUES = [
  ['Integrity Above All', 'Conclusions follow the evidence — never the expectations of any party.'],
  ['Affordability', 'Fair, transparent pay-as-you-go pricing starting at just $10.'],
  ['Quality & Consistency', 'Every case follows documented, repeatable forensic methodology.'],
  ['Accountability', 'Dedicated case handling with clear deliverables and recovery reports.'],
  ['Urgency', 'Digital evidence degrades — 24/7 emergency incident response.'],
  ['Confidentiality', 'All client information and evidence handled under strict NDA.'],
]

const TOOLS = [
  ['Forensics', [
    ['PhotoRec', 'File carving'],
    ['Autopsy', 'Disk forensics'],
    ['Recuva', 'File recovery'],
    ['Windows File Recovery', 'Microsoft utility'],
  ]],
  ['File Repair', [
    ['HxD Hex Editor', 'Hex editing'],
    ['VS Code', 'XML repair'],
    ['zip / unzip', 'Repackaging'],
  ]],
  ['Malware & DFIR', [
    ['Sysinternals', 'Live triage'],
    ['VirusTotal', 'Reputation'],
    ['Any.Run', 'Sandbox analysis'],
    ['Volatility', 'Memory forensics'],
    ['FTK Imager', 'Disk imaging'],
    ['Wireshark', 'Network capture'],
  ]],
]

const STATS = [
  ['5', 'Core services'],
  ['24/7', 'Incident response'],
  ['100%', 'Chain-of-custody'],
  ['$10+', 'Starting price'],
]

const RECOVERED = [
  { name: 'Q3_financials.xlsx', meta: 'NTFS · 1.2 MB', done: true },
  { name: 'client_contracts.zip', meta: 'exFAT · 48 MB', done: true },
  { name: 'media_archive.raw', meta: 'Carving…', done: false },
]

const HERO_FACTS = [
  { icon: FaClock, label: '24/7 incident response' },
  { icon: FaShieldAlt, label: 'Chain-of-custody verified' },
  { icon: FaLock, label: 'NDA protected' },
]

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

const KEYWORDS = [
  ...SERVICES.map((s) => s.title),
  'Chain-of-Custody',
  'MFT Analysis',
  'IOC Extraction',
  'PhotoRec',
  'Autopsy',
  'Volatility',
  'Wireshark',
  'FTK Imager',
  'VirusTotal',
  'Any.Run',
  'Sysinternals',
]

/* ─────────────────────────── SMALL PARTS ─────────────────────────── */

function SectionHead({ eyebrow, title, sub }) {
  return (
    <div className="max-w-2xl mb-12">
      <span className="inline-flex items-center gap-2 rounded-full bg-lime-soft px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-forest">
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl md:text-4xl">{title}</h2>
      {sub && <p className="mt-3 text-muted leading-relaxed">{sub}</p>}
    </div>
  )
}

/* fade-up on scroll */
function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        shown ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  )
}

/* ─────────────────────────────── APP ─────────────────────────────── */

function App() {
  const [form, setForm] = useState({ name: '', email: '', service: '', message: '' })
  const [status, setStatus] = useState('idle')
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      await axios.post('/api/contact', form)
      setStatus('sent')
      setForm({ name: '', email: '', service: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  const field =
    'w-full rounded-2xl border border-ink/10 bg-cream px-4 py-3 text-ink placeholder:text-muted/60 outline-none transition focus:border-lime-deep focus:bg-white focus:ring-4 focus:ring-lime/25'

  return (
    <div className="min-h-screen overflow-x-hidden bg-white font-sans text-ink">

      {/* HEADER */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/5 bg-white/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#home" onClick={closeMenu} className="flex items-center gap-2.5 font-display text-lg font-extrabold">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-lime text-ink">
              <FaShieldAlt className="text-sm" />
            </span>
            ZeroLoss
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-muted md:flex">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="transition hover:text-ink">{l.label}</a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-ink shadow-[0_10px_24px_-10px_rgba(123,201,75,0.9)] transition hover:-translate-y-0.5 hover:bg-lime-deep md:inline-flex"
          >
            Get a consultation <FaArrowRight className="text-xs" />
          </a>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-xl border border-ink/10 text-ink transition hover:bg-cream md:hidden"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-ink/5 bg-white md:hidden">
            <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 sm:px-6">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={closeMenu}
                  className="rounded-xl px-3 py-3 text-sm font-medium text-muted transition hover:bg-cream hover:text-ink"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={closeMenu}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-lime px-5 py-3 text-sm font-semibold text-ink transition hover:bg-lime-deep"
              >
                Get a consultation <FaArrowRight className="text-xs" />
              </a>
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* HERO */}
        <section
          id="home"
          className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-lime-soft/70 via-white to-white pt-28 pb-20 sm:pt-32"
        >
          <div
            className="pointer-events-none absolute inset-0 bg-grid"
            style={{
              maskImage: 'radial-gradient(ellipse 80% 55% at 50% 0%, black, transparent 75%)',
              WebkitMaskImage: 'radial-gradient(ellipse 80% 55% at 50% 0%, black, transparent 75%)',
            }}
          />
          <div className="pointer-events-none absolute -right-32 -top-40 h-[30rem] w-[30rem] rounded-full bg-lime/40 blur-3xl" />
          <div className="pointer-events-none absolute -left-40 top-40 h-[26rem] w-[26rem] rounded-full bg-lime/20 blur-3xl" />

          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
            <div className="animate-fadeUp">
              <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-1.5 text-xs font-semibold text-muted shadow-card">
                <span className="h-2 w-2 rounded-full bg-lime-deep" />
                Digital forensics for startups &amp; SMEs in Cambodia
              </span>

              <h1 className="mt-6 font-display text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl md:text-6xl">
                Recover what was lost.
                <br />
                <span className="rounded-xl bg-lime px-2">Investigate</span> what happened.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Affordable digital forensics &amp; cybersecurity for startups and SMEs in Cambodia —
                file recovery, corruption repair, malware analysis, awareness training and incident response.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_-14px_rgba(14,42,18,0.7)] transition hover:-translate-y-0.5 hover:bg-forest"
                >
                  Request a consultation <FaArrowRight className="text-xs" />
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3 text-sm font-semibold text-ink transition hover:border-ink/30 hover:bg-cream"
                >
                  Explore services
                </a>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
                {HERO_FACTS.map((f) => (
                  <div key={f.label} className="flex items-center gap-2 text-sm text-muted">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-lime-soft text-forest">
                      <f.icon className="text-[10px]" />
                    </span>
                    {f.label}
                  </div>
                ))}
              </div>
            </div>

            {/* Dashboard mock */}
            <div className="relative mx-auto w-full max-w-md lg:mx-0">
              <div className="rounded-4xl bg-forest p-3 shadow-soft">
                <div className="rounded-3xl bg-white p-5 sm:p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted">Case #ZL-2481</div>
                      <div className="font-display text-lg font-bold">Evidence Recovery</div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-lime-soft px-3 py-1 text-xs font-semibold text-forest">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime-deep" />
                      In progress
                    </span>
                  </div>

                  <div className="mt-6">
                    <div className="mb-2 flex justify-between text-xs text-muted">
                      <span>Recovery progress</span>
                      <span className="font-semibold text-ink">92%</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-cream">
                      <div className="h-full w-[92%] rounded-full bg-lime" />
                    </div>
                  </div>

                  <div className="mt-6 space-y-3">
                    {RECOVERED.map((r) => (
                      <div key={r.name} className="flex items-center gap-3 rounded-2xl bg-cream px-4 py-3">
                        <span className="grid h-8 w-8 place-items-center rounded-xl bg-white text-forest shadow-card">
                          <FaCheck className="text-xs" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-sm font-semibold text-ink">{r.name}</div>
                          <div className="text-xs text-muted">{r.meta}</div>
                        </div>
                        <span className={`text-xs font-semibold ${r.done ? 'text-forest' : 'text-muted'}`}>
                          {r.done ? 'Recovered' : 'Scanning'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-5 left-4 w-36 animate-floaty rounded-2xl bg-lime p-4 shadow-soft ring-4 ring-white sm:-left-6 sm:w-40">
                <div className="font-display text-2xl font-extrabold text-ink">2,048</div>
                <div className="text-xs font-medium text-forest">files restored</div>
              </div>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {STATS.map((s, i) => (
              <Reveal key={s[1]} delay={i * 60} className="h-full">
                <div className="flex h-full flex-col justify-center rounded-3xl border border-ink/5 bg-cream p-6 text-center transition hover:-translate-y-1 hover:shadow-card">
                  <div className="font-display text-3xl font-extrabold text-ink md:text-4xl">{s[0]}</div>
                  <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">{s[1]}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* KEYWORD MARQUEE */}
        <section aria-hidden="true" className="border-y border-ink/5 bg-white py-5">
          <div className="relative overflow-hidden">
            <div className="flex w-max animate-marquee gap-3">
              {[...KEYWORDS, ...KEYWORDS].map((k, i) => (
                <span
                  key={i}
                  className="flex items-center gap-2 whitespace-nowrap rounded-full border border-ink/5 bg-cream px-4 py-2 text-sm font-medium text-forest"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-lime-deep" />
                  {k}
                </span>
              ))}
            </div>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent" />
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 md:py-20">
          <SectionHead
            eyebrow="Services"
            title="Five specialist service lines"
            sub="Each delivered with documented, repeatable forensic methodology and a clear chain-of-custody."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {SERVICES.map((s, i) => {
              const Icon = s.icon
              return (
                <Reveal key={s.num} delay={i * 70} className="h-full">
                  <article className="group flex h-full flex-col rounded-3xl border border-ink/5 bg-white p-6 shadow-card outline outline-1 outline-transparent transition duration-300 hover:-translate-y-1 hover:border-lime-deep/40 hover:outline-lime/40 hover:shadow-soft sm:p-7">
                    <div className="flex items-center gap-4">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-lime to-lime-deep text-lg text-ink transition group-hover:from-ink group-hover:to-forest group-hover:text-lime">
                        <Icon />
                      </span>
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted">
                          {s.num} — {s.tag}
                        </div>
                        <h3 className="font-display text-xl font-bold text-ink">{s.title}</h3>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-muted">{s.desc}</p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {s.caps.map((c) => (
                        <span key={c} className="rounded-full bg-cream px-3 py-1 text-xs font-medium text-forest">
                          {c}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </section>

        {/* PRICING */}
        <section id="pricing" className="scroll-mt-24 bg-cream py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionHead
              eyebrow="Pricing"
              title="Transparent, pay-as-you-go pricing"
              sub="Every engagement is scoped to your case. Rates below show the starting point — request a quote for an exact figure."
            />

            <div className="grid gap-6 lg:grid-cols-3">
              {/* Tiers */}
              <div className="grid gap-6 sm:grid-cols-2 lg:col-span-2">
                {PRICING.map((p, i) => {
                  const Icon = p.icon
                  return (
                    <Reveal key={p.title} delay={i * 70} className="h-full">
                      <div className="flex h-full flex-col rounded-3xl border border-ink/5 bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-lime-deep/40 hover:shadow-soft">
                        <div className="flex items-center gap-3">
                          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-lime to-lime-deep text-forest">
                            <Icon />
                          </span>
                          <h3 className="font-display font-bold text-ink">{p.title}</h3>
                        </div>

                        <div className="mt-5 flex items-baseline gap-1.5">
                          <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted">from</span>
                          <span className="font-display text-3xl font-extrabold text-ink">{p.from}</span>
                          <span className="text-sm text-muted">{p.unit}</span>
                        </div>

                        <p className="mt-2 text-sm leading-relaxed text-muted">{p.note}</p>

                        <div className="mt-4 flex-1">
                          <div className="flex flex-wrap gap-2">
                            {p.tiers.map((t) => (
                              <span key={t} className="rounded-full bg-cream px-3 py-1 text-xs font-medium text-forest">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>

                        <a
                          href="#contact"
                          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-forest transition hover:gap-3 hover:text-ink"
                        >
                          Request a quote <FaArrowRight className="text-xs" />
                        </a>
                      </div>
                    </Reveal>
                  )
                })}
              </div>

              {/* Inclusions */}
              <Reveal delay={140} className="h-full">
                <div className="flex h-full flex-col rounded-3xl bg-forest p-7 text-white shadow-soft">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-lime">Every case includes</div>
                  <h3 className="mt-3 font-display text-xl font-bold">Included as standard</h3>

                  <ul className="mt-6 flex-1 space-y-4">
                    {INCLUDES.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-white/80">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-lime text-forest">
                          <FaCheck className="text-[10px]" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-bold text-ink shadow-[0_12px_28px_-12px_rgba(159,232,112,0.9)] transition hover:-translate-y-0.5 hover:bg-lime-deep"
                  >
                    Request a quote <FaArrowRight className="text-xs" />
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 md:py-20">
          <SectionHead
            eyebrow="About"
            title="One-stop digital forensics for Cambodia"
            sub="Built for startups and technology-based SMEs that run on digital systems but may not have in-house cybersecurity expertise."
          />

          <div className="mb-14 grid items-start gap-10 lg:grid-cols-2">
            <Reveal className="space-y-4 leading-relaxed text-muted">
              <p>
                ZeroLoss is a digital forensic service built for startups and technology-based SMEs in
                Cambodia that run on digital systems but may not have the budget or in-house expertise for
                full-scale cybersecurity.
              </p>
              <p>
                We provide file recovery (including corrupted and permanently deleted files), malware
                analysis, cybersecurity awareness training, and Digital Forensics and Incident Response —
                delivered with affordability, quality, efficiency, accountability and consistency.
              </p>
              <p>
                Based in Phnom Penh, we help organizations prevent threats, reduce human error, preserve
                digital evidence, and protect critical data.
              </p>
            </Reveal>

            <Reveal delay={120} className="relative overflow-hidden rounded-3xl bg-forest p-8 text-white shadow-soft">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-lime/20 blur-3xl" />
              <div className="relative">
                <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-lime">Mission</div>
                <p className="mt-4 font-display text-2xl font-bold leading-snug">
                  "We leave <span className="text-lime">no evidence</span> behind — and neither should you."
                </p>
                <div className="mt-5 text-sm text-white/60">ZeroLoss Digital Forensics Division</div>
              </div>
            </Reveal>
          </div>

          <h3 className="mb-5 font-display text-xl font-bold text-ink">Core values</h3>
          <div className="mb-14 grid gap-4 md:grid-cols-3">
            {VALUES.map((v, i) => (
              <Reveal key={v[0]} delay={i * 50} className="h-full">
                <div className="h-full rounded-3xl border border-ink/5 bg-white p-5 shadow-card transition hover:-translate-y-1 hover:shadow-soft">
                  <div className="mb-2 flex items-center gap-2">
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-lime text-forest">
                      <FaCheck className="text-[10px]" />
                    </span>
                    <h4 className="font-display font-bold text-ink">{v[0]}</h4>
                  </div>
                  <p className="text-sm leading-relaxed text-muted">{v[1]}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <h3 className="mb-1 font-display text-xl font-bold text-ink">Toolkit</h3>
          <p className="mb-6 text-sm text-muted">Industry-standard forensic tools.</p>
          <div className="grid gap-4 md:grid-cols-3">
            {TOOLS.map((t, i) => (
              <Reveal key={t[0]} delay={i * 70} className="h-full">
                <div className="h-full rounded-3xl border border-ink/5 bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-lime-deep/40 hover:shadow-soft">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <h4 className="flex items-center gap-2.5 font-display font-bold text-ink">
                      <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-lime to-lime-deep text-forest">
                        {i === 0 ? <FaSearch /> : i === 1 ? <FaTools /> : <FaBug />}
                      </span>
                      {t[0]}
                    </h4>
                    <span className="rounded-full bg-lime-soft px-2.5 py-0.5 text-xs font-semibold text-forest">
                      {t[1].length}
                    </span>
                  </div>

                  <ul>
                    {t[1].map(([name, desc]) => (
                      <li
                        key={name}
                        className="flex items-center justify-between gap-3 border-b border-ink/5 py-2.5 text-sm last:border-0"
                      >
                        <span className="font-semibold text-ink">{name}</span>
                        <span className="text-right text-xs text-muted">{desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="scroll-mt-24 bg-cream py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionHead
              eyebrow="Contact"
              title="Start a confidential consultation"
              sub="Tell us what happened. A consultant responds within 2 hours — protected under NDA."
            />

            <div className="grid gap-10 lg:grid-cols-2">
              <Reveal>
              <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl border border-ink/5 bg-white p-6 shadow-card sm:p-7">
                <input
                  required
                  className={field}
                  placeholder="Your name *"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                <input
                  required
                  type="email"
                  className={field}
                  placeholder="Your email *"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                <select
                  required
                  className={`${field} text-ink`}
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                >
                  <option value="">— Select a service —</option>
                  <option>Deleted File Recovery</option>
                  <option>File Corruption Repair</option>
                  <option>Malware Analysis</option>
                  <option>Awareness Training</option>
                  <option>Digital Forensics &amp; Incident Response (DFIR)</option>
                </select>
                <textarea
                  required
                  rows="5"
                  className={`${field} resize-none`}
                  placeholder="Brief description of the situation... *"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                ></textarea>

                <button
                  disabled={status === 'sending'}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-lime px-6 py-3.5 text-sm font-bold text-ink shadow-[0_12px_28px_-12px_rgba(123,201,75,0.9)] transition hover:-translate-y-0.5 hover:bg-lime-deep disabled:opacity-50 sm:w-auto"
                >
                  {status === 'sending' ? 'Sending…' : 'Send request'}
                  {status !== 'sending' && <FaArrowRight className="text-xs" />}
                </button>

                {status === 'sent' && (
                  <p className="text-sm font-medium text-forest">
                    Message received — a consultant will contact you within 2 hours.
                  </p>
                )}
                {status === 'error' && (
                  <p className="text-sm font-medium text-red-500">
                    Could not reach the server. Please try again shortly.
                  </p>
                )}
              </form>
              </Reveal>

              <Reveal delay={120} className="space-y-4">
                {[
                  [FaEnvelope, 'contact@zeroloss.io'],
                  [FaPhone, '+855 81 622 818'],
                  [FaMapMarkerAlt, 'Phnom Penh, Cambodia'],
                  [FaGlobe, '24/7 emergency line'],
                ].map(([Icon, text]) => (
                  <div key={text} className="flex items-center gap-4 rounded-2xl bg-white px-5 py-4 shadow-card">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-lime-soft text-forest">
                      <Icon />
                    </span>
                    <span className="font-medium text-ink">{text}</span>
                  </div>
                ))}

                <div className="rounded-3xl bg-forest p-6 text-white shadow-soft">
                  <div className="flex items-center gap-2 font-display font-bold">
                    <FaLock className="text-lime" /> Active incident?
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    If you are experiencing an active breach, ransomware attack, or data loss — call
                    immediately. Time is critical.
                  </p>
                  <a
                    href="#contact"
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-ink shadow-[0_10px_24px_-10px_rgba(159,232,112,0.9)] transition hover:-translate-y-0.5 hover:bg-lime-deep"
                  >
                    Call emergency line <FaArrowRight className="text-xs" />
                  </a>
                </div>

                <div className="flex gap-3">
                  {[FaGithub, FaLinkedin, FaDatabase, FaNetworkWired].map((Icon, i) => (
                    <span
                      key={i}
                      className="grid h-11 w-11 cursor-pointer place-items-center rounded-2xl bg-white text-forest shadow-card transition hover:bg-lime hover:text-ink"
                    >
                      <Icon />
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <Reveal className="relative overflow-hidden rounded-4xl bg-forest px-6 py-12 text-center text-white shadow-soft sm:px-8 sm:py-14 md:px-16 md:py-20">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-lime/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-lime/15 blur-3xl" />
            <div className="relative">
              <h2 className="mx-auto max-w-2xl font-display text-2xl font-extrabold tracking-tight sm:text-3xl md:text-5xl">
                Ready to recover what was lost?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-white/70">
                Report your case and get a clear, evidence-based recovery plan from our team.
              </p>
              <a
                href="#contact"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-lime px-7 py-3.5 text-sm font-bold text-ink shadow-[0_14px_30px_-12px_rgba(159,232,112,0.9)] transition hover:-translate-y-0.5 hover:bg-lime-deep"
              >
                Request a consultation <FaArrowRight className="text-xs" />
              </a>
            </div>
          </Reveal>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-forest text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-10 text-center sm:px-6 md:flex-row md:text-left">
          <div className="flex items-center gap-2.5 font-display font-bold">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-lime text-ink">
              <FaShieldAlt className="text-sm" />
            </span>
            ZeroLoss
          </div>
          <p className="text-sm text-lime">zero loss, full recovery</p>
          <p className="text-xs text-white/50">© 2026 ZeroLoss Digital Forensics. All rights reserved.</p>
        </div>
      </footer>

    </div>
  )
}

export default App
