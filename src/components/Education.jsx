import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { education } from '../data/content'

export default function Education() {
  return (
    <section id="education" className="py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="section-eyebrow">minha base</span>
          <h2 className="section-title">Formação</h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {education.map((item, i) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass glass-hover rounded-xl p-6 flex gap-4"
            >
              <div className="w-11 h-11 rounded-lg bg-primary/15 flex items-center justify-center shrink-0">
                <GraduationCap size={20} className="text-accent" />
              </div>
              <div>
                <span className="font-mono text-xs text-accent/80">{item.period}</span>
                <h3 className="font-display font-bold text-text mt-1">{item.degree}</h3>
                <p className="text-text/60 text-sm mt-1">{item.institution}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
