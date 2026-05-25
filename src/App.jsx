import React from 'react'

const projects = [
  {
    name: 'Todolist',
    description: "Application de gestion de tâches avec authentification, catégories, rappels et synchronisation en temps réel.",
    tags: ['React', 'Node.js', 'MongoDB'],
    accent: 'from-violet-500 to-fuchsia-500',
  },
  {
    name: 'School Management',
    description: "Plateforme complète de gestion scolaire : élèves, notes, emploi du temps, paiements et tableaux de bord.",
    tags: ['Next.js', 'PostgreSQL', 'Prisma'],
    accent: 'from-sky-500 to-cyan-500',
  },
  {
    name: 'Ecommerce',
    description: "Boutique en ligne moderne avec panier, paiement Stripe, gestion d'inventaire et back-office admin.",
    tags: ['React', 'Express', 'Stripe'],
    accent: 'from-emerald-500 to-teal-500',
  },
]

const skills = [
  { label: 'Web', items: ['React', 'Next.js', 'Tailwind', 'Node.js'] },
  { label: 'Mobile', items: ['React Native', 'Flutter', 'Expo'] },
  { label: 'Logiciel', items: ['Java', 'C#', '.NET', 'Electron'] },
  { label: 'Outils', items: ['Git', 'Docker', 'PostgreSQL', 'MongoDB'] },
]

function Blobs() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -top-32 -left-32 h-[520px] w-[520px] rounded-full bg-violet-600/40 blur-3xl animate-blob mix-blend-screen" />
      <div className="absolute top-1/3 -right-32 h-[460px] w-[460px] rounded-full bg-sky-500/40 blur-3xl animate-blob mix-blend-screen" style={{ animationDelay: '4s' }} />
      <div className="absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full bg-emerald-500/30 blur-3xl animate-blob mix-blend-screen" style={{ animationDelay: '8s' }} />
    </div>
  )
}

function Nav() {
  return (
    <nav className="fixed top-4 left-1/2 z-50 -translate-x-1/2">
      <div className="glass rounded-full px-2 py-2 flex items-center gap-1 text-sm">
        <a href="#home" className="px-4 py-1.5 rounded-full hover:bg-white/10 transition">Accueil</a>
        <a href="#about" className="px-4 py-1.5 rounded-full hover:bg-white/10 transition">À propos</a>
        <a href="#projects" className="px-4 py-1.5 rounded-full hover:bg-white/10 transition">Projets</a>
        <a href="#contact" className="px-4 py-1.5 rounded-full bg-gradient-to-r from-violet-500 to-sky-500 text-white font-medium hover:opacity-90 transition">Contact</a>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center px-6 pt-24">
      <Blobs />
      <div className="relative z-10 max-w-4xl text-center">
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs mb-6 animate-float">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          Disponible pour de nouveaux projets
        </div>
        <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight leading-tight">
          Ramanantsoa<br />
          <span className="gradient-text">Sitraka Ny Aina</span>
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto">
          Développeur <span className="text-white font-semibold">web</span>, <span className="text-white font-semibold">mobile</span> et <span className="text-white font-semibold">logiciel</span>. Je conçois des produits rapides, élégants et bien pensés.
        </p>
        <div className="mt-10 flex flex-wrap gap-3 justify-center">
          <a href="#projects" className="px-6 py-3 rounded-full bg-gradient-to-r from-violet-500 to-sky-500 font-medium hover:opacity-90 transition shadow-lg shadow-violet-500/30">
            Voir mes projets
          </a>
          <a href="#contact" className="px-6 py-3 rounded-full glass-strong font-medium hover:bg-white/10 transition">
            Me contacter
          </a>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="relative py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">
          À <span className="gradient-text">propos</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="glass rounded-2xl p-8">
            <h3 className="text-xl font-semibold mb-3">Qui suis-je ?</h3>
            <p className="text-slate-300 leading-relaxed">
              Passionné par le code et le design produit, je construis des applications web, mobiles et logicielles
              de bout en bout — de la conception à la mise en production.
            </p>
          </div>
          <div className="glass rounded-2xl p-8">
            <h3 className="text-xl font-semibold mb-3">Ce que je fais</h3>
            <p className="text-slate-300 leading-relaxed">
              Sites vitrines, plateformes SaaS, applications mobiles, outils internes. J'aime les UI propres,
              les bases de données solides et les architectures qui ne s'effondrent pas à la première charge.
            </p>
          </div>
        </div>

        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {skills.map((s) => (
            <div key={s.label} className="glass rounded-2xl p-6">
              <div className="text-xs uppercase tracking-wider text-slate-400 mb-3">{s.label}</div>
              <ul className="space-y-1.5">
                {s.items.map((i) => (
                  <li key={i} className="text-sm text-slate-200">{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section id="projects" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold mb-3 text-center">
          Mes <span className="gradient-text">projets</span>
        </h2>
        <p className="text-center text-slate-400 mb-12">Une sélection de réalisations récentes.</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <article key={p.name} className="group relative glass rounded-2xl p-6 overflow-hidden hover:-translate-y-1 transition">
              <div className={`absolute -top-20 -right-20 h-48 w-48 rounded-full bg-gradient-to-br ${p.accent} opacity-30 blur-2xl group-hover:opacity-50 transition`} />
              <div className="relative">
                <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${p.accent} text-white font-bold mb-4`}>
                  {p.name.charAt(0)}
                </div>
                <h3 className="text-xl font-semibold mb-2">{p.name}</h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-4">{p.description}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300">{t}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="relative py-24 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <div className="glass-strong rounded-3xl p-10 sm:p-14 relative overflow-hidden">
          <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-violet-500/40 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-sky-500/40 blur-3xl" />
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Travaillons <span className="gradient-text">ensemble</span>
            </h2>
            <p className="text-slate-300 mb-8">
              Une idée, un projet, une mission ? Écris-moi, je réponds vite.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a
                href="https://github.com/jean-martin1"
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 rounded-full bg-gradient-to-r from-violet-500 to-sky-500 font-medium hover:opacity-90 transition shadow-lg shadow-violet-500/30"
              >
                GitHub →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="py-10 px-6 text-center text-sm text-slate-500">
      © {new Date().getFullYear()} Ramanantsoa Sitraka Ny Aina. Conçu avec React + Tailwind.
    </footer>
  )
}

export default function App() {
  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(99,102,241,0.15),_transparent_60%)]" />
      <Nav />
      <Hero />
      <About />
      <Projects />
      <Contact />
      <Footer />
    </div>
  )
}
