import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react'
import { profile } from '../data/content'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <p className="text-text/40 text-sm font-mono">
          © {new Date().getFullYear()} {profile.name}. Todos os direitos reservados.
        </p>
        <div className="flex items-center gap-5">
          <a href={profile.links.github} target="_blank" rel="noreferrer" className="text-text/50 hover:text-accent transition-colors" aria-label="GitHub">
            <Github size={18} />
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="text-text/50 hover:text-accent transition-colors" aria-label="LinkedIn">
            <Linkedin size={18} />
          </a>
          <a href={profile.links.whatsapp} target="_blank" rel="noreferrer" className="text-text/50 hover:text-accent transition-colors" aria-label="WhatsApp">
            <MessageCircle size={18} />
          </a>
          <a href={`mailto:${profile.links.email}`} className="text-text/50 hover:text-accent transition-colors" aria-label="Email">
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  )
}
