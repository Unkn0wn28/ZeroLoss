import { useState } from 'react'
import axios from 'axios'
import {
  FaShieldAlt, FaFolderOpen, FaTools, FaBug, FaGraduationCap,
  FaEnvelope, FaPhone, FaMapMarkerAlt, FaGlobe,
  FaGithub, FaLinkedin, FaDatabase, FaNetworkWired, FaLock,
  FaSearch, FaArrowRight, FaCheck, FaClock,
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
    icon: FaFolderOpen, title: 'File Recovery', setup: '+ $10 case setup',
    rows: [
      ['Small Case · 10–50 files', '$1 / file'],
      ['Medium Case · 50–300 files', '$0.50 / file'],
      ['Large Case · 300–2000 files', '$0.25 / file'],
    ],
  },
  {
    icon: FaBug, title: 'Malware Analysis', setup: '+ $10 case setup',
    rows: [
      ['Basic · few files + scan', '$25 / case'],
      ['Standard · infected device', '$50 / case'],
      ['Advanced · ransomware', '$80–200 / case'],
    ],
  },
  {
    icon: FaGraduationCap, title: 'Awareness Training', setup: '+ $10 case setup',
    rows: [
      ['Small · under 50 people', '$150 + 1 sim'],
      ['Medium · 50–100 people', '$300 + 1 sim'],
      ['Large · 100+ people', '$500 + sim + certs'],
    ],
  },
  {
    icon: FaShieldAlt, title: 'DFIR', setup: '+ $15 case setup',
    rows: [
      ['Basic · single device', '$200 / case'],
      ['Standard · multiple devices', '$500 / case'],
      ['Advanced · network-wide', '$1000 / case'],
    ],
  },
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
  ['Forensics', ['PhotoRec', 'Autopsy', 'Recuva', 'Windows File Recovery']],
  ['File Repair', ['HxD Hex Editor', 'VS Code', 'zip / unzip']],
  ['Malware & DFIR', ['Sysinternals', 'VirusTotal', 'Any.Run', 'Volatility', 'FTK Imager', 'Wireshark']],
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

/* ─────────────────────────── SMALL PARTS ─────────────────────────── */

function SectionHead({ eyebrow, title, sub }) {
  return (
    <div className="max-w-2xl mb-12">
      <span className="inline-flex items-center gap-2 rounded-full bg-lime-soft px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-forest">
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-3xl md:text-4xl font-extrabold tracking-tight text-ink">{title}</h2>
      {sub && <p className="mt-3 text-muted leading-relaxed">{sub}</p>}
    </div>
  )
}

/* ─────────────────────────────── APP ─────────────────────────────── */

function App() {
  const [form, setForm] = useState({ name: '', email: '', service: '', message: '' })
  const [status, setStatus] = useState('idle')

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
    <div className="min-h-screen bg-white font-sans text-ink">

      {/* HEADER */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/5 bg-white/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#home" className="flex items-center gap-2.5 font-display text-lg font-extrabold">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-lime text-ink">
              <FaShieldAlt className="text-sm" />
            </span>
            ZeroLoss
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-muted md:flex">
            <a href="#services" className="transition hover:text-ink">Services</a>
            <a href="#pricing" className="transition hover:text-ink">Pricing</a>
            <a href="#about" className="transition hover:text-ink">About</a>
            <a href="#contact" className="transition hover:text-ink">Contact</a>
          </nav>

          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-lime-deep sm:inline-flex"
          >
            Get a consultation <FaArrowRight className="text-xs" />
          </a>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section id="home" className="relative scroll-mt-24 overflow-hidden pt-32 pb-20">
          <div className="pointer-events-none absolute -right-32 -top-40 h-[30rem] w-[30rem] rounded-full bg-lime/40 blur-3xl" />
          <div className="pointer-events-none absolute -left-40 top-40 h-[26rem] w-[26rem] rounded-full bg-lime/20 blur-3xl" />

          <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-6 lg:grid-cols-2">
            <div className="animate-fadeUp">
              <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-1.5 text-xs font-semibold text-muted shadow-card">
                <span className="h-2 w-2 rounded-full bg-lime-deep" />
                Digital forensics for startups &amp; SMEs in Cambodia
              </span>

              <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
                Recover what was lost.
                <br />
                <span className="rounded-xl bg-lime px-2">Investigate</span> what happened.
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                Affordable digital forensics &amp; cybersecurity for startups and SMEs in Cambodia —
                file recovery, corruption repair, malware analysis, awareness training and incident response.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-forest"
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
                <div className="rounded-3xl bg-white p-6">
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

              <div className="absolute -bottom-6 -left-6 w-40 rounded-2xl bg-lime p-4 shadow-soft">
                <div className="font-display text-2xl font-extrabold text-ink">2,048</div>
                <div className="text-xs font-medium text-forest">files restored</div>
              </div>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="mx-auto max-w-6xl px-6 pb-8">
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {STATS.map((s) => (
              <div key={s[1]} className="rounded-3xl border border-ink/5 bg-cream p-6 text-center">
                <div className="font-display text-3xl font-extrabold text-ink md:text-4xl">{s[0]}</div>
                <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">{s[1]}</div>
              </div>
            ))}
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20">
          <SectionHead
            eyebrow="Services"
            title="Five specialist service lines"
            sub="Each delivered with documented, repeatable forensic methodology and a clear chain-of-custody."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {SERVICES.map((s) => {
              const Icon = s.icon
              return (
                <article
                  key={s.num}
                  className="group rounded-3xl border border-ink/5 bg-white p-7 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft"
                >
                  <div className="flex items-center gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-lime text-lg text-ink transition group-hover:bg-ink group-hover:text-lime">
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
              )
            })}
          </div>
        </section>

        {/* PRICING */}
        <section id="pricing" className="scroll-mt-24 bg-cream py-20">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHead
              eyebrow="Pricing"
              title="Affordable, pay-as-you-go rates"
              sub="Transparent pricing designed for startups and SMEs — no retainers required."
            />

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {PRICING.map((p) => {
                const Icon = p.icon
                return (
                  <div key={p.title} className="flex flex-col rounded-3xl border border-ink/5 bg-white p-6 shadow-card">
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-lime-soft text-forest">
                        <Icon />
                      </span>
                      <h3 className="font-display font-bold text-ink">{p.title}</h3>
                    </div>

                    <div className="mt-5 flex-1 space-y-3">
                      {p.rows.map((r) => (
                        <div
                          key={r[0]}
                          className="flex items-start justify-between gap-3 border-b border-ink/5 pb-3 text-sm last:border-0"
                        >
                          <span className="text-muted">{r[0]}</span>
                          <span className="whitespace-nowrap font-semibold text-ink">{r[1]}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 rounded-xl bg-forest px-4 py-2.5 text-center text-xs font-semibold text-lime">
                      {p.setup}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20">
          <SectionHead
            eyebrow="About"
            title="One-stop digital forensics for Cambodia"
            sub="Built for startups and technology-based SMEs that run on digital systems but may not have in-house cybersecurity expertise."
          />

          <div className="mb-14 grid items-start gap-10 lg:grid-cols-2">
            <div className="space-y-4 leading-relaxed text-muted">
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
            </div>

            <div className="rounded-3xl bg-forest p-8 text-white shadow-soft">
              <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-lime">Mission</div>
              <p className="mt-4 font-display text-2xl font-bold leading-snug">
                "We leave <span className="text-lime">no evidence</span> behind — and neither should you."
              </p>
              <div className="mt-5 text-sm text-white/60">ZeroLoss Digital Forensics Division</div>
            </div>
          </div>

          <h3 className="mb-5 font-display text-xl font-bold text-ink">Core values</h3>
          <div className="mb-14 grid gap-4 md:grid-cols-3">
            {VALUES.map((v) => (
              <div
                key={v[0]}
                className="rounded-3xl border border-ink/5 bg-white p-5 shadow-card transition hover:-translate-y-1 hover:shadow-soft"
              >
                <div className="mb-2 flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-lime text-forest">
                    <FaCheck className="text-[10px]" />
                  </span>
                  <h4 className="font-display font-bold text-ink">{v[0]}</h4>
                </div>
                <p className="text-sm leading-relaxed text-muted">{v[1]}</p>
              </div>
            ))}
          </div>

          <h3 className="mb-5 font-display text-xl font-bold text-ink">Toolkit</h3>
          <div className="grid gap-4 md:grid-cols-3">
            {TOOLS.map((t, i) => (
              <div key={t[0]} className="rounded-3xl border border-ink/5 bg-white p-6 shadow-card">
                <h4 className="mb-4 flex items-center gap-2.5 font-display font-bold text-ink">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-lime-soft text-forest">
                    {i === 0 ? <FaSearch /> : i === 1 ? <FaTools /> : <FaBug />}
                  </span>
                  {t[0]}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {t[1].map((tool) => (
                    <span key={tool} className="rounded-full bg-cream px-3 py-1 text-xs font-medium text-forest">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="scroll-mt-24 bg-cream py-20">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHead
              eyebrow="Contact"
              title="Start a confidential consultation"
              sub="Tell us what happened. A consultant responds within 2 hours — protected under NDA."
            />

            <div className="grid gap-10 lg:grid-cols-2">
              <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl border border-ink/5 bg-white p-7 shadow-card">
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
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-lime px-6 py-3.5 text-sm font-bold text-ink transition hover:bg-lime-deep disabled:opacity-50 sm:w-auto"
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

              <div className="space-y-4">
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
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-lime-deep"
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
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-6xl px-6 py-20">
          <div className="relative overflow-hidden rounded-4xl bg-forest px-8 py-14 text-center text-white shadow-soft md:px-16 md:py-20">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-lime/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-lime/15 blur-3xl" />
            <div className="relative">
              <h2 className="mx-auto max-w-2xl font-display text-3xl font-extrabold tracking-tight md:text-5xl">
                Ready to recover what was lost?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-white/70">
                Report your case and get a clear, evidence-based recovery plan from our team.
              </p>
              <a
                href="#contact"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-lime px-7 py-3.5 text-sm font-bold text-ink transition hover:bg-lime-deep"
              >
                Request a consultation <FaArrowRight className="text-xs" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-forest text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 md:flex-row">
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
