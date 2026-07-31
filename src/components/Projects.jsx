import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'
import { projects } from '../data/content'

function ProjectCard({ project, index }) {
  const ref = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: py * -8, y: px * 8 })
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{
        transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: 'transform 0.15s ease-out',
      }}
      className="glass rounded-2xl overflow-hidden group"
    >
      <div className="h-40 bg-gradient-to-br from-primary/30 to-accent/10 flex items-center justify-center border-b border-white/10">
        <span className="font-mono text-4xl text-accent/40 group-hover:text-accent/70 transition-colors">
          &lt;/&gt;
        </span>
      </div>

      <div className="p-6">
        <h3 className="font-display font-bold text-lg text-text">{project.title}</h3>
        <p className="text-text/60 text-sm mt-3 leading-relaxed">{project.description}</p>

        <div className="flex flex-wrap gap-2 mt-4">
          {project.technologies.map((tech) => (
            <span key={tech} className="text-[10px] font-mono px-2 py-1 rounded bg-white/5 text-text/60">
              {tech}
            </span>
          ))}
        </div>

        <div className="flex gap-4 mt-6">
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" className="btn-secondary !px-4 !py-2 text-sm">
              <ExternalLink size={16} /> Ver Projeto
            </a>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" className="btn-secondary !px-4 !py-2 text-sm">
              <Github size={16} /> GitHub
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="section-eyebrow">meus trabalhos</span>
          <h2 className="section-title">Projetos</h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
