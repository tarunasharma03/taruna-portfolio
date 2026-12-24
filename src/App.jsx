import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail,
  Menu, X, Smartphone, Code2, BrainCircuit, Layers3, MapPin,
  Download, Sparkles, BriefcaseBusiness, GraduationCap,
  Bot,
  ScanFace,
  Phone,
  ShoppingBasket
} from 'lucide-react'

const skills = [
  { title: 'AI & Emerging Tech', items: ['Machine Learning', 'LLMs', 'NLP', 'RAG', 'Agentic AI'] },
  { title: 'Mobile Development', items: ['Android', 'Kotlin', 'Java', 'React Native', 'MVVM / MVP'] },
  { title: 'Frontend Development', items: ['React', 'JavaScript', 'HTML', 'CSS', 'Responsive UI'] },
  { title: 'Backend & APIs', items: ['Python', 'Flask', 'FastAPI', 'REST APIs', 'SQL'] },
  { title: 'Tools & Practices', items: ['Git', 'Docker', 'Firebase', 'Agile', 'TDD'] },
]

const projects = [
  {
    number: '01',
    category: 'AI/ML',
    title: 'AI Attendance System',
    description: ' AI-powered attendance system using voice and photo analysis to capture classroom attendance, deployed with Streamlit.',
    stack: ['Python', 'FastAPI', 'Streamlit','Supabase'],
    github: 'https://github.com/tarunasharma03/SnapClass',
    demo: 'https://snapclass-landing-page-lake-seven.vercel.app/',
    icon: ScanFace,
  },
  {
    number: '02',
    category: 'AI/ML',
    title: 'AI-Personal-Assistance',
    description: 'I have created a AI Personal Assistance using OpenAI',
    stack: ['Open AI', 'Python', 'HTML','CSS','Flask'],
    github: 'https://github.com/tarunasharma03/AI-Personal-Assistance-with-Flask',
    demo: '',
    icon: Bot,
  },
  {
    number: '03',
    category: 'Mobile',
    title: 'The BodyShop India',
    description: 'Indulge in a seamless shopping experience and enjoy exclusive app-only benefits that make your beauty journey even more rewarding.',
    stack: ['Android', 'Kotlin', 'Razor Pay'],
    github: '',
    demo: 'https://play.google.com/store/apps/details?id=com.bodyshop',
    icon: ShoppingBasket,
  },
]

const navItems = ['About', 'Experience', 'Skills', 'Projects']

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="min-h-screen overflow-hidden bg-ink text-slate-100">
      <div className="pointer-events-none fixed inset-0 -z-0 overflow-hidden" aria-hidden="true">
        <div className="orb orb-one" />
        <div className="orb orb-two" />
        <div className="grid-overlay" />
      </div>

      <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-ink/75 backdrop-blur-xl">
        <nav className="container-shell flex h-[76px] items-center justify-between">
          <a href="#home" className="font-display text-lg font-bold tracking-tight" onClick={closeMenu}>
            Taruna<span className="text-violet">.</span>
          </a>
          <div className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="nav-link">{item}</a>
            ))}
            <a href="#contact" className="button-outline !px-5 !py-2.5">Let's talk <ArrowUpRight size={15} /></a>
          </div>
          <button className="rounded-lg border border-white/10 p-2 md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </nav>
        {menuOpen && (
          <div className="border-t border-white/10 bg-panel px-6 py-5 md:hidden">
            {navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu} className="block py-3 text-sm text-slate-300">{item}</a>)}
            <a href="#contact" onClick={closeMenu} className="mt-3 inline-flex items-center gap-2 text-sm text-violet">Let's talk <ArrowUpRight size={15} /></a>
          </div>
        )}
      </header>

      <main className="relative z-10">
        <section id="home" className="container-shell grid min-h-[calc(100vh-76px)] items-center gap-14 py-20 lg:grid-cols-[1.12fr_.88fr] lg:py-24">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet/20 bg-violet/[0.08] px-4 py-2 text-xs font-medium tracking-wide text-violet">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />
              OPEN TO REMOTE OPPORTUNITIES
            </div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[.25em] text-slate-400">Hello, I'm Taruna Sharma</p>
            <h1 className="max-w-3xl font-display text-5xl font-semibold leading-[1.08] tracking-[-.045em] sm:text-6xl xl:text-7xl">
              I build digital products<span className="text-gradient"> that make an impact.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
              Senior Software Developer with 11+ years of experience creating mobile and web applications — now exploring the possibilities of AI-powered products.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#projects" className="button-primary">Explore my work <ArrowUpRight size={17} /></a>
              <a href="#contact" className="button-outline">Get in touch <Mail size={16} /></a>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-slate-500">
              <span className="inline-flex items-center gap-2"><MapPin size={15} />France</span>
              <a className="social-link" href="https://github.com/tarunasharma03" target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
              <a className="social-link" href="https://www.linkedin.com/in/taruna-s-b51b2a54/" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>
            </div>
          </motion.div>

          <motion.div className="relative mx-auto w-full max-w-[470px]" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, delay: .15 }}>
            <div className="absolute -inset-8 rounded-full bg-violet/10 blur-3xl" />
            <div className="relative rounded-[28px] border border-white/10 bg-[#111522]/90 p-5 shadow-glow">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <div className="flex gap-2"><span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" /><span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" /></div>
                <span className="font-mono text-[10px] tracking-wider text-slate-500">DEVELOPER_PROFILE.JS</span>
                <Code2 size={15} className="text-slate-500" />
              </div>
              <div className="space-y-4 py-7 font-mono text-xs leading-6 sm:text-sm">
                <p className="text-slate-500">// A little about what I do</p>
                <p><span className="text-violet">const</span> <span className="text-cyan">developer</span> = {'{'}</p>
                <p className="pl-5"><span className="text-emerald-300">experience</span>: <span className="text-amber-200">'11+ years'</span>,</p>
                <p className="pl-5"><span className="text-emerald-300">focus</span>: [</p>
                <p className="pl-10 text-amber-200">'Mobile Engineering',</p>
                <p className="pl-10 text-amber-200">'Frontend Development',</p>
                <p className="pl-10 text-amber-200">'AI & Generative AI'</p>
                <p className="pl-5">],</p>
                <p className="pl-5"><span className="text-emerald-300">mindset</span>: <span className="text-amber-200">'Build. Learn. Improve.'</span></p>
                <p>{'}'};</p>
                <div className="mt-7 flex items-center gap-2 border-t border-white/[0.08] pt-5 text-slate-500">
                  <Sparkles size={14} className="text-violet" /> Turning ideas into useful products
                </div>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-7 hidden rounded-2xl border border-white/10 bg-panel px-5 py-3 shadow-xl sm:block">
              <p className="font-display text-2xl font-bold text-white">11<span className="text-violet">+</span></p>
              <p className="text-[11px] text-slate-500">Years of experience</p>
            </div>
            <div className="absolute -right-5 top-14 hidden rounded-2xl border border-white/10 bg-panel px-4 py-3 shadow-xl sm:block">
              <BrainCircuit size={20} className="mb-1 text-cyan" />
              <p className="text-xs font-semibold">Always learning</p>
              <p className="text-[10px] text-slate-500">AI · Cloud · Architecture</p>
            </div>
          </motion.div>
          <a href="#about" className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[10px] uppercase tracking-[.2em] text-slate-600 lg:flex">Scroll to explore <ArrowDown size={13} /></a>
        </section>

        <section id="about" className="section-wrap">
          <div className="container-shell grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
            <div><p className="eyebrow">01 / ABOUT</p><h2 className="section-title">Engineering with <span className="text-gradient">purpose.</span></h2></div>
            <div className="max-w-3xl">
              <p className="text-lg leading-8 text-slate-300">I'm a software developer with a strong foundation in mobile application engineering and team leadership. Over the years, I've worked across product domains including e-commerce, health and fitness, payments, navigation and social applications.</p>
              <p className="mt-5 leading-8 text-slate-400">My experience spans the full development lifecycle — from understanding requirements and designing architecture to building, testing and delivering reliable applications. I'm also expanding my skills in Python, AI/ML, LLMs and agentic systems to create the next generation of intelligent products.</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[['11+', 'Years in software'], ['Team Lead', 'Professional experience'], ['End-to-end', 'Product development']].map(([value, label]) => <div key={label} className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5"><p className="font-display text-xl font-bold text-white">{value}</p><p className="mt-1 text-xs text-slate-500">{label}</p></div>)}
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="section-wrap">
          <div className="container-shell">
            <p className="eyebrow">02 / EXPERIENCE</p>
            <h2 className="section-title">Where I've <span className="text-gradient">made a difference.</span></h2>
            <div className="mt-12 max-w-4xl border-l border-violet/30 pl-7">
              <div className="relative">
                <span className="absolute -left-[34px] top-1 h-3 w-3 rounded-full border-2 border-violet bg-ink" />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div><h3 className="font-display text-xl font-semibold">Team Lead – Mobile Development</h3><p className="mt-1 text-violet">Appinventiv Technologies</p></div>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400">Aug 2016 – Feb 2025</span>
                </div>
                <p className="mt-5 max-w-3xl leading-7 text-slate-400">Led mobile application development, collaborated with cross-functional teams and contributed to architecture and delivery across multiple product domains.</p>
                <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-400">
                  <li>• Guided mobile development activities and supported team collaboration.</li>
                  <li>• Worked with Android, Kotlin, Java and React Native technologies.</li>
                  <li>• Applied Agile practices, SDLC, TDD and architectural patterns.</li>
                </ul>
                {/* <p className="mt-5 text-xs text-slate-600">Please confirm dates, team size and measurable achievements before publishing.</p> */}
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section-wrap">
          <div className="container-shell">
            <p className="eyebrow">03 / SKILLS</p>
            <h2 className="section-title">Tools of my <span className="text-gradient">trade.</span></h2>
            <p className="mt-4 max-w-2xl leading-7 text-slate-400">A blend of established engineering experience and continuously evolving skills.</p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {skills.map((group, i) => <motion.div key={group.title} whileHover={{ y: -4 }} className="rounded-2xl border border-white/[0.08] bg-panel/70 p-6 transition-colors hover:border-violet/30">
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-violet/10 text-violet"><Code2 size={19} /></div>
                <h3 className="font-display text-lg font-semibold">{group.title}</h3>
                <div className="mt-5 flex flex-wrap gap-2">{group.items.map((skill) => <span key={skill} className="skill-chip">{skill}</span>)}</div>
              </motion.div>)}
            </div>
          </div>
        </section>

<section id="projects" className="section-wrap">
  <div className="container-shell">
    <div className="flex flex-wrap items-end justify-between gap-5">
      <div>
        <p className="eyebrow">04 / SELECTED WORK</p>
        <h2 className="section-title">
          Projects I'm <span className="text-gradient">proud of.</span>
        </h2>
        <p className="mt-4 max-w-xl leading-7 text-slate-400">
          A handpicked selection of work showcasing the challenges,
          solutions and technologies behind each project.
        </p>
      </div>

      <a
        href="https://github.com/tarunasharma03"
        target="_blank"
        rel="noopener noreferrer"
        className="social-link mb-1"
      >
        More on GitHub <ArrowUpRight size={15} />
      </a>
    </div>

    <div className="mt-10 grid gap-5 lg:grid-cols-3">
      {projects.map((project) => {
        const Icon = project.icon

        return (
          <article
            key={project.number}
            className="project-card group cursor-pointer transition-all duration-300 hover:-translate-y-2"
            role="link"
            tabIndex={0}
            onClick={() =>
              window.open(
                project.demo || project.github,
                '_blank',
                'noopener,noreferrer'
              )
            }
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                window.open(
                  project.demo || project.github,
                  '_blank',
                  'noopener,noreferrer'
                )
              }
            }}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-slate-600">
                {project.number} / {project.category}
              </span>
              <Icon className="text-violet" size={21} />
            </div>

            <div className="project-art">
              <div className="project-art-glow" />
              <Icon
                size={54}
                strokeWidth={1}
                className="relative z-10 text-violet/80"
              />
            </div>

            <h3 className="font-display text-xl font-semibold">
              {project.title}
            </h3>

            <p className="mt-3 min-h-[76px] text-sm leading-6 text-slate-400">
              {project.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span className="skill-chip" key={item}>
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-7 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-5 text-sm">
              {project.demo && (
  <span className="flex items-center gap-2 text-violet">
    View Live Demo <ArrowUpRight size={16} />
  </span>
)}

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="social-link"
              >
                <Github size={16} />
                GitHub
              </a>
            </div>
          </article>
        )
      })}
    </div>
  </div>
</section>

        <section className="section-wrap">
          <div className="container-shell grid gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-white/[0.08] bg-panel/70 p-7 sm:p-9">
              <GraduationCap className="mb-5 text-violet" size={25} /><p className="eyebrow">EDUCATION</p><h3 className="font-display text-xl font-semibold">B.Tech – Computer Science & Engineering</h3><p className="mt-2 text-sm text-slate-400">Uttar Pradesh Technical University (UPTU), Greater Noida</p>
            </div>
            <div className="rounded-3xl border border-white/[0.08] bg-panel/70 p-7 sm:p-9">
              <BriefcaseBusiness className="mb-5 text-cyan" size={25} /><p className="eyebrow">WHAT'S NEXT</p><h3 className="font-display text-xl font-semibold">Building what's next</h3><p className="mt-2 text-sm leading-6 text-slate-400">Interested in remote software engineering opportunities, collaborative teams and meaningful products across mobile, frontend and AI.</p>
            </div>
          </div>
        </section>

        <section id="contact" className="section-wrap pb-28">
          <div className="container-shell">
            <div className="relative overflow-hidden rounded-[30px] border border-violet/20 bg-gradient-to-br from-[#1a1730] via-[#111522] to-[#101a28] px-7 py-14 text-center sm:px-14">
              <div className="absolute left-1/2 top-0 h-40 w-2/3 -translate-x-1/2 rounded-full bg-violet/10 blur-3xl" />
              <div className="relative">
                <p className="eyebrow justify-center">LET'S CONNECT</p>
                <h2 className="mx-auto mt-4 max-w-2xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">Have a good idea? <span className="text-gradient">Let's build it.</span></h2>
                <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-400">I'm open to discussing software engineering roles, freelance projects and opportunities to build useful products.</p>
                <a href="mailto:tarunasharma.sharma07@gmail.com" className="button-primary mt-8">Say hello <Mail size={16} /></a>
                <div className="mt-8 flex justify-center gap-6 text-slate-400">
                  <a className="hover:text-white" href="https://github.com/tarunasharma03" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={20} /></a>
                  <a className="hover:text-white" href="https://www.linkedin.com/in/taruna-s-b51b2a54/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/[0.07] py-7">
        <div className="container-shell flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
          <span>© {new Date().getFullYear()} Taruna Sharma. All rights reserved.</span>
          <span>Designed & built with React.</span>
        </div>
      </footer>
    </div>
  )
}

export default App
