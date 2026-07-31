import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'
import { Code2 } from 'lucide-react'
import { profile, stats } from '../data/content'

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })

  return (
    <section id="about" className="py-28 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="glass rounded-2xl aspect-square flex items-center justify-center overflow-hidden">
            <Code2 size={96} className="text-accent/50" />
            <img src="public\WhatsApp Image 2026-06-30 at 18.14.03.jpeg" alt="" />
          </div>
          <div className="absolute -bottom-4 -right-4 glass px-4 py-2 rounded-lg font-mono text-xs text-accent">
            {profile.location}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">quem sou eu</span>
          <h2 className="section-title">Sobre Mim</h2>
          <p className="text-text/70 mt-6 leading-relaxed">{profile.summary}</p>

          <div ref={ref} className="grid grid-cols-2 gap-6 mt-10">
            {stats.map((stat) => (
              <div key={stat.label} className="glass rounded-xl p-5">
                <div className="font-display text-3xl font-bold text-accent">
                  {inView && <CountUp end={stat.value} duration={2} />}
                  {stat.suffix}
                </div>
                <div className="text-text/60 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
