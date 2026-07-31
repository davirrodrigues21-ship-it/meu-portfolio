import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import { experience } from '../data/content'

export default function Experience() {
  return (
    <section id="experience" className="py-28 px-6 bg-secondary/30">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <span className="section-eyebrow">minha trajetória</span>
          <h2 className="section-title">Experiência</h2>
        </div>

        <div className="relative pl-8 border-l border-white/10">
          {experience.map((item, i) => (
            <motion.div
              key={item.role}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative mb-12 last:mb-0"
            >
              <span className="absolute -left-[42px] top-1 w-6 h-6 rounded-full bg-primary/20 border border-accent/40 flex items-center justify-center">
                <Briefcase size={12} className="text-accent" />
              </span>

              <span className="font-mono text-xs text-accent/80">{item.period}</span>
              <h3 className="font-display font-bold text-lg text-text mt-1">{item.role}</h3>
              <p className="text-text/50 text-sm">{item.company}</p>
              <p className="text-text/70 text-sm mt-2 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
