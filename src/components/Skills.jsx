import { motion } from 'framer-motion'
import { skills } from '../data/content'

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-6 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="section-eyebrow">o que eu uso</span>
          <h2 className="section-title">Habilidades</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((group, i) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass glass-hover rounded-xl p-6"
            >
              <h3 className="font-mono text-accent font-semibold mb-4">{group.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="text-xs font-mono px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-text/80"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
