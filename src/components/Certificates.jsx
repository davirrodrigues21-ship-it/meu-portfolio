import { motion } from 'framer-motion'
import { Award } from 'lucide-react'
import { certificates } from '../data/content'

export default function Certificates() {
  return (
    <section id="certificates" className="py-28 px-6 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="section-eyebrow">aprendizado contínuo</span>
          <h2 className="section-title">Cursos e Certificados</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certificates.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="glass glass-hover rounded-xl p-6 text-center"
            >
              <Award size={26} className="text-accent mx-auto mb-4" />
              <h3 className="font-mono text-sm font-semibold text-text">{cert.title}</h3>
              <p className="text-text/50 text-xs mt-2">{cert.issuer}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
