import { motion, AnimatePresence } from 'framer-motion'

export default function LoadingScreen({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-bg"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex flex-col items-center gap-4">
            <span className="font-mono text-2xl text-accent">
              &lt;/&gt;
            </span>
            <div className="font-mono text-sm text-text/60">
              carregando<span className="animate-blink">_</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
