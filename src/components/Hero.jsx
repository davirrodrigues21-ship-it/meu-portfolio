import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, MessageCircle, Download, FolderGit2 } from 'lucide-react'
import { profile } from '../data/content'

function useTypingEffect(texts, speed = 70, pause = 1400) {
  const [display, setDisplay] = useState('')
  const [textIndex, setTextIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = texts[textIndex]
    let timeout

    if (!deleting && display.length < current.length) {
      timeout = setTimeout(() => setDisplay(current.slice(0, display.length + 1)), speed)
    } else if (!deleting && display.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && display.length > 0) {
      timeout = setTimeout(() => setDisplay(current.slice(0, display.length - 1)), speed / 2)
    } else if (deleting && display.length === 0) {
      setDeleting(false)
      setTextIndex((textIndex + 1) % texts.length)
    }

    return () => clearTimeout(timeout)
  }, [display, deleting, textIndex, texts, speed, pause])

  return display
}

export default function Hero() {
  const typed = useTypingEffect(profile.typingTexts)

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-grid bg-radial-glow"
    >
      {/* ambient floating orbs */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />

      <div className="relative max-w-6xl mx-auto px-6 py-32 grid md:grid-cols-2 gap-16 items-center">
        {/* left: intro */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-eyebrow">desenvolvedor full stack // Estudante de CiberSecurity</span>

          <h1 className="font-display text-4xl md:text-6xl font-extrabold mt-4 leading-tight">
            {profile.name}
          </h1>

          <p className="font-mono text-accent text-lg md:text-xl mt-4 h-8">
            {typed}
            <span className="animate-blink">|</span>
          </p>

          <p className="text-text/70 mt-6 max-w-lg leading-relaxed">
            {profile.summary.split('.')[0]}.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <button onClick={() => scrollTo('projects')} className="btn-primary">
              <FolderGit2 size={18} /> Ver Projetos
            </button>
          </div>

          <div className="flex items-center gap-5 mt-10">
            <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-text/60 hover:text-accent transition-colors">
              <Github size={22} />
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-text/60 hover:text-accent transition-colors">
              <Linkedin size={22} />
            </a>
            <a href={`mailto:${profile.links.email}`} aria-label="Email" className="text-text/60 hover:text-accent transition-colors">
              <Mail size={22} />
            </a>
            <a href={profile.links.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="text-text/60 hover:text-accent transition-colors">
              <MessageCircle size={22} />
            </a>
          </div>
        </motion.div>

        {/* right: signature element — editor window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="glass rounded-xl shadow-2xl overflow-hidden animate-float"
        >
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-secondary/60">
            <span className="w-3 h-3 rounded-full bg-red-400/80" />
            <span className="w-3 h-3 rounded-full bg-yellow-400/80" />
            <span className="w-3 h-3 rounded-full bg-green-400/80" />

            <span className="ml-3 font-mono text-xs text-text/40">davi.dev — perfil.js</span>
          </div>
          <pre className="font-mono text-sm leading-7 p-6 overflow-x-auto">
            <code>
              <span className="text-text/40">1</span>{'  '}
              <span className="text-purple-400">const</span> <span className="text-accent">dev</span> = {'{'}
              {'\n'}
              <span className="text-text/40">2</span>{'    '}
              nome: <span className="text-green-400">'Davi Lima Rodrigues'</span>,
              {'\n'}
              <span className="text-text/40">3</span>{'    '}
              stack: [<span className="text-green-400">'React'</span>, <span className="text-green-400">'Node.js'</span>, <span className="text-green-400">'Javascript'</span>, <span className="text-green-400">'SQL'</span>],
              {'\n'}
              <span className="text-text/40">4</span>{'    '}
              foco: <span className="text-green-400">'cibersegurança'</span>, <span className="text-green-400">'Desenvolvedor Full-Stack'</span>,
              {'\n'}
              <span className="text-text/40">5</span>{'    '}
              disponivel: <span className="text-orange-400">true</span>,
              {'\n'}
              <span className="text-text/40">6</span>{'  '}
              {'};'}
            </code>
          </pre>
        </motion.div>
      </div>
    </section>
  )
}
