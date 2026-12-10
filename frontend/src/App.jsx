import { useState } from 'react'
import axios from 'axios'
import {
  FaShieldAlt, FaFolderOpen, FaTools, FaBug, FaGraduationCap,
  FaTerminal, FaEnvelope, FaPhone, FaMapMarkerAlt, FaGlobe,
  FaGithub, FaLinkedin, FaDatabase, FaNetworkWired, FaLock, FaSearch,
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

const PARTNERS = [
  ['MPTC', 'Ministry of Post and Telecommunications', 'Regulatory guidance & policy support'],
  ['ACCD', 'Anti Cyber Crime Department', 'Cybersecurity enforcement & expertise'],
  ['IDRI', 'CADT-IDRI', 'Research, technical expertise & training'],
  ['CADT', 'Cambodia Academy of Digital Technology', 'Academic & research collaboration'],
]

const TOOLS = [
  ['Forensics', ['PhotoRec', 'Autopsy', 'Recuva', 'Windows File Recovery']],
  ['File Repair', ['HxD Hex Editor', 'VS Code', 'zip / unzip']],
  ['Malware & DFIR', ['Sysinternals', 'VirusTotal', 'Any.Run', 'Volatility', 'FTK Imager', 'Wireshark']],
]

const STATS = [
  ['5', 'CORE SERVICES'],
  ['24/7', 'INCIDENT RESPONSE'],
  ['100%', 'CHAIN-OF-CUSTODY'],
  ['$10+', 'STARTING PRICE'],
]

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

  return (
    <div className="bg-[#0a0e27] text-[#00ff88] font-mono overflow-x-hidden relative min-h-screen">

      {/* BACKGROUND SCANLINE EFFECT */}
      <div className="fixed inset-0 pointer-events-none opacity-20 z-0 bg-[repeating-linear-gradient(0deg,rgba(0,255,136,0.05)_0px,rgba(0,255,136,0.05)_1px,transparent_1px,transparent_2px)] animate-pulse"></div>

      {/* HEADER */}
      <header className="border-b border-green-500 sticky top-0 bg-black/60 backdrop-blur z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
          <a className="flex items-center gap-2 text-xl font-bold" href="#home">
            <FaShieldAlt /> ZeroLoss
          </a>
          <ul className="hidden md:flex gap-6 text-sm">
            <li><a href="#services">Services</a></li>
            <li><a href="#pricing">Pricing</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <a href="#contact" className="border border-green-500 px-3 py-1 text-xs hover:bg-green-500 hover:text-black transition">
            [ GET_CONSULTATION ]
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="max-w-6xl mx-auto px-6 py-24 border-b border-green-500 relative z-10">
        <p className="text-blue-400 mb-4">&gt; INITIALIZING ZEROLOSS...</p>
        <h1 className="text-3xl md:text-6xl font-bold mb-4 tracking-widest">
          DIGITAL FORENSICS<span className="cursor-blink"></span>
        </h1>
        <p className="text-gray-400 mb-2">&gt; Recover what was lost. Investigate what happened.</p>
        <p className="text-gray-500 text-sm mb-8 max-w-2xl">
          &gt; Affordable digital forensics &amp; cybersecurity for startups and SMEs in Cambodia — file recovery,
          corruption repair, malware analysis, awareness training and incident response.
        </p>

        {/* TERMINAL WINDOW */}
        <div className="border border-green-500 bg-black/50 max-w-2xl mb-8 text-sm">
          <div className="border-b border-green-500 px-4 py-2 text-xs text-gray-400 flex items-center gap-2">
            <FaTerminal /> zeroloss@cadt:~
          </div>
          <div className="p-4 space-y-1 text-gray-300">
            <p><span className="text-blue-400">$</span> ./services --list</p>
            <p>[OK] deleted-file-recovery &nbsp; [OK] file-corruption-repair</p>
            <p>[OK] malware-analysis &nbsp; [OK] awareness-training</p>
            <p>[OK] dfir &nbsp; [OK] evidence chain-of-custody verified</p>
            <p className="text-[#00ff88]">$&gt; status: READY <span className="cursor-blink"></span></p>
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          <a href="#contact" className="border border-green-500 px-4 py-2 hover:bg-green-500 hover:text-black transition">
            REQUEST_CONSULTATION
          </a>
          <a href="#services" className="border border-green-500 px-4 py-2 hover:bg-green-500 hover:text-black transition">
            VIEW_SERVICES
          </a>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-green-500 border border-green-500 mt-12">
          {STATS.map((s, i) => (
            <div key={i} className="bg-[#0a0e27] p-5 text-center">
              <div className="text-2xl font-bold">{s[0]}</div>
              <div className="text-[10px] tracking-widest text-gray-400 mt-1">{s[1]}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="max-w-6xl mx-auto px-6 py-20 border-b border-green-500 relative z-10">
        <h2 className="text-3xl border-b border-green-500 mb-2 pb-2">$ services.sh</h2>
        <p className="text-gray-400 mb-8 text-sm">&gt; five specialist service lines, each with documented forensic methodology.</p>

        <div className="grid md:grid-cols-2 gap-6">
          {SERVICES.map((s) => {
            const Icon = s.icon
            return (
              <div key={s.num} className="border border-green-500 p-6 hover:bg-green-500 hover:text-black transition group">
                <div className="flex items-center gap-3 mb-3">
                  <Icon className="text-2xl" />
                  <div>
                    <div className="text-[10px] tracking-widest text-gray-500 group-hover:text-black/60">{s.num} // {s.tag}</div>
                    <h3 className="font-bold text-lg">{s.title}</h3>
                  </div>
                </div>
                <p className="text-sm mb-4 text-gray-300 group-hover:text-black/80">{s.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {s.caps.map((c) => (
                    <span key={c} className="text-[11px] border border-green-500/60 group-hover:border-black/40 px-2 py-1">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="max-w-6xl mx-auto px-6 py-20 border-b border-green-500 relative z-10">
        <h2 className="text-3xl border-b border-green-500 mb-2 pb-2">$ pricing.txt</h2>
        <p className="text-gray-400 mb-8 text-sm">&gt; affordable, pay-as-you-go rates designed for startups and SMEs.</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRICING.map((p) => {
            const Icon = p.icon
            return (
              <div key={p.title} className="border border-green-500 flex flex-col">
                <div className="border-b border-green-500 px-4 py-3 flex items-center gap-2 font-bold">
                  <Icon /> {p.title}
                </div>
                <div className="p-4 space-y-3 flex-1">
                  {p.rows.map((r) => (
                    <div key={r[0]} className="flex justify-between items-start gap-2 text-sm border-b border-green-500/30 pb-2 last:border-0">
                      <span className="text-gray-300">{r[0]}</span>
                      <span className="text-right whitespace-nowrap">{r[1]}</span>
                    </div>
                  ))}
                </div>
                <div className="px-4 py-2 text-[11px] text-black bg-green-500">{p.setup}</div>
              </div>
            )
          })}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="max-w-6xl mx-auto px-6 py-20 border-b border-green-500 relative z-10">
        <h2 className="text-3xl border-b border-green-500 mb-2 pb-2">$ about_zeroloss.sh</h2>
        <p className="text-gray-400 mb-8 text-sm">&gt; one-stop digital forensics for Cambodia's startups and SMEs.</p>

        <div className="grid md:grid-cols-2 gap-10 mb-12">
          <div className="space-y-4">
            <p><span className="text-blue-400">&gt; </span>ZeroLoss is a digital forensic service built for startups and technology-based SMEs in Cambodia that run on digital systems but may not have the budget or in-house expertise for full-scale cybersecurity.</p>
            <p><span className="text-blue-400">&gt; </span>We provide file recovery (including corrupted and permanently deleted files), malware analysis, cybersecurity awareness training, and Digital Forensics and Incident Response — delivered with affordability, quality, efficiency, accountability and consistency.</p>
            <p><span className="text-blue-400">&gt; </span>Based in Phnom Penh, we help organizations prevent threats, reduce human error, preserve digital evidence, and protect critical data.</p>
          </div>
          <div className="border border-green-500 p-6 self-start">
            <div className="text-[10px] tracking-widest text-gray-500 mb-3">MISSION</div>
            <p className="text-lg mb-4">"We leave <span className="text-blue-400">no evidence</span> behind — and neither should you."</p>
            <div className="text-xs text-gray-400">// ZeroLoss Digital Forensics Division</div>
          </div>
        </div>

        {/* VALUES */}
        <h3 className="text-xl mb-4">&gt; core_values.dat</h3>
        <div className="grid md:grid-cols-3 gap-4 mb-12">
          {VALUES.map((v, i) => (
            <div key={i} className="border border-green-500 p-4 hover:bg-green-500 hover:text-black transition">
              <h4 className="font-bold">{v[0]}</h4>
              <p className="text-sm text-gray-300">{v[1]}</p>
            </div>
          ))}
        </div>

        {/* PARTNERS */}
        <h3 className="text-xl mb-4">&gt; partners.list</h3>
        <div className="grid md:grid-cols-4 gap-4 mb-12">
          {PARTNERS.map((p, i) => (
            <div key={i} className="border border-green-500 p-4 text-center">
              <div className="w-14 h-14 mx-auto border-2 border-green-500 flex items-center justify-center font-bold mb-3">{p[0]}</div>
              <h4 className="text-sm font-bold">{p[1]}</h4>
              <p className="text-xs text-gray-400 mt-1">{p[2]}</p>
            </div>
          ))}
        </div>

        {/* TOOLS */}
        <h3 className="text-xl mb-4">&gt; toolkit.ls</h3>
        <div className="grid md:grid-cols-3 gap-4">
          {TOOLS.map((t, i) => (
            <div key={i} className="border border-green-500 p-4">
              <h4 className="font-bold mb-3 flex items-center gap-2">
                {i === 0 ? <FaSearch /> : i === 1 ? <FaTools /> : <FaBug />} {t[0]}
              </h4>
              <div className="flex flex-wrap gap-2">
                {t[1].map((tool) => (
                  <span key={tool} className="text-[11px] border border-green-500/60 px-2 py-1">{tool}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="max-w-6xl mx-auto px-6 py-20 border-b border-green-500 relative z-10">
        <h2 className="text-3xl border-b border-green-500 mb-2 pb-2">$ connect()</h2>
        <p className="text-gray-400 mb-8 text-sm">&gt; confidential consultation — response within 2 hours.</p>

        <div className="grid md:grid-cols-2 gap-10">
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="text-xs text-gray-500">// all fields marked required — protected under NDA</div>
            <input
              required
              className="w-full p-3 bg-black border border-green-500 placeholder-gray-600 outline-none focus:bg-green-500/10"
              placeholder="Your Name *"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              required
              type="email"
              className="w-full p-3 bg-black border border-green-500 placeholder-gray-600 outline-none focus:bg-green-500/10"
              placeholder="Your Email *"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <select
              required
              className="w-full p-3 bg-black border border-green-500 text-[#00ff88] outline-none focus:bg-green-500/10"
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
              className="w-full p-3 bg-black border border-green-500 placeholder-gray-600 outline-none focus:bg-green-500/10"
              rows="5"
              placeholder="Brief description of the situation... *"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            ></textarea>
            <button
              disabled={status === 'sending'}
              className="border border-green-500 px-4 py-2 hover:bg-green-500 hover:text-black transition disabled:opacity-50"
            >
              {status === 'sending' ? 'TRANSMITTING...' : 'SEND_TRANSMISSION'}
            </button>
            {status === 'sent' && <p className="text-sm text-[#00ff88]">&gt; message received. a consultant will contact you within 2 hours.</p>}
            {status === 'error' && <p className="text-sm text-red-400">&gt; error: could not reach server. is the backend running?</p>}
          </form>

          <div className="space-y-4">
            <p className="flex items-center gap-3"><FaEnvelope /> contact@zeroloss.io</p>
            <p className="flex items-center gap-3"><FaPhone /> +855 81 622 818</p>
            <p className="flex items-center gap-3"><FaMapMarkerAlt /> Phnom Penh, Cambodia</p>
            <p className="flex items-center gap-3"><FaGlobe /> 24/7 emergency line</p>

            <div className="border border-green-500 p-4 mt-6">
              <div className="flex items-center gap-2 text-sm mb-2"><FaLock /> ACTIVE INCIDENT?</div>
              <p className="text-sm text-gray-300 mb-3">If you are experiencing an active breach, ransomware attack, or data loss — call immediately. Time is critical.</p>
              <a href="#contact" className="inline-block border border-green-500 px-4 py-2 text-sm hover:bg-green-500 hover:text-black transition">
                CALL EMERGENCY LINE
              </a>
            </div>

            <div className="flex gap-4 text-2xl mt-4">
              <FaGithub className="hover:text-white cursor-pointer" />
              <FaLinkedin className="hover:text-white cursor-pointer" />
              <FaDatabase className="hover:text-white cursor-pointer" />
              <FaNetworkWired className="hover:text-white cursor-pointer" />
            </div>
            <p className="text-xs text-gray-500 mt-6">&gt; B2B · Phnom Penh, Cambodia · serving startups &amp; SMEs</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center p-6 border-t border-green-500 relative z-10">
        <p className="text-sm">root@zeroloss ~ <span className="text-gray-400">zero loss, full recovery</span></p>
        <p className="text-xs text-gray-500 mt-2">© 2026 ZeroLoss Digital Forensics. All rights reserved.</p>
      </footer>

    </div>
  )
}

export default App
