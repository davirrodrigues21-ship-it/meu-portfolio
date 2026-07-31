import { useState } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { Phone, MessageCircle, Mail, Github, Linkedin, Send } from 'lucide-react'
import { profile } from '../data/content'

const contactCards = [
  { icon: Phone, label: 'Telefone', value: '+55 81 9310-1547', href: 'tel:+558193101547' },
  { icon: MessageCircle, label: 'WhatsApp', value: 'Conversar agora', href: profile.links.whatsapp },
  { icon: Mail, label: 'Email', value: profile.links.email, href: `mailto:${profile.links.email}` },
  { icon: Github, label: 'GitHub', value: '@davirrodrigues21', href: profile.links.github },
  { icon: Linkedin, label: 'LinkedIn', value: 'Davi Lima Rodrigues', href: profile.links.linkedin },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      // Configure suas chaves do EmailJS em variáveis de ambiente (.env):
      // VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject,
          message: form.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      setStatus('sent')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="py-28 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <span className="section-eyebrow">vamos conversar</span>
        <h2 className="section-title">Contato</h2>
        <p className="text-text/60 mt-4 max-w-xl mx-auto">
          Aberto a oportunidades como desenvolvedor full stack júnior ou suporte de TI. Entre em contato por qualquer um dos canais abaixo.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-12">
          {contactCards.map((card, i) => (
            <motion.a
              key={card.label}
              href={card.href}
              target={card.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="glass glass-hover rounded-xl p-5 flex flex-col items-center gap-2"
            >
              <card.icon size={20} className="text-accent" />
              <span className="text-xs text-text/50">{card.label}</span>
              <span className="text-xs font-mono text-text/80 break-all">{card.value}</span>
            </motion.a>
          ))}
        </div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass rounded-2xl p-8 mt-12 text-left"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <input
              name="name" required placeholder="Nome" value={form.name} onChange={handleChange}
              className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-accent/60"
            />
            <input
              name="email" type="email" required placeholder="Email" value={form.email} onChange={handleChange}
              className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-accent/60"
            />
          </div>
          <input
            name="subject" required placeholder="Assunto" value={form.subject} onChange={handleChange}
            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm mt-5 focus:outline-none focus:border-accent/60"
          />
          <textarea
            name="message" required placeholder="Mensagem" rows={5} value={form.message} onChange={handleChange}
            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm mt-5 focus:outline-none focus:border-accent/60"
          />

          <button type="submit" disabled={status === 'sending'} className="btn-primary mt-6 w-full sm:w-auto justify-center">
            <Send size={18} />
            {status === 'sending' ? 'Enviando...' : 'Enviar Mensagem'}
          </button>

          {status === 'sent' && <p className="text-green-400 text-sm mt-3">Mensagem enviada com sucesso!</p>}
          {status === 'error' && <p className="text-red-400 text-sm mt-3">Erro ao enviar. Configure suas chaves do EmailJS em .env.</p>}
        </motion.form>
      </div>
    </section>
  )
}
