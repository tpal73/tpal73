import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import styles from './SectionPanel.module.css'

export default function SectionPanel({ items }) {
  const [openId, setOpenId] = useState(null)

  const toggle = (id) => {
    setOpenId(prev => prev === id ? null : id)
    // scroll to panel after open
    if (openId !== id) {
      setTimeout(() => {
        const el = document.getElementById('panel-' + id)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
      }, 80)
    }
  }

  return (
    <div>
      <div className={styles.grid}>
        {items.map(item => (
          <button
            key={item.id}
            className={`${styles.sbtn} ${openId === item.id ? styles.open : ''}`}
            onClick={() => toggle(item.id)}
          >
            {item.tag && <span>{item.tag}</span>}
            {item.label}
          </button>
        ))}
      </div>

      <AnimatePresence>
        {items.map(item =>
          openId === item.id ? (
            <motion.div
              key={item.id}
              id={'panel-' + item.id}
              className={styles.panel}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <div className={styles.panelInner}>
                <button className={styles.close} onClick={() => setOpenId(null)}>
                  ✕ Close
                </button>
                {item.content}
              </div>
            </motion.div>
          ) : null
        )}
      </AnimatePresence>
    </div>
  )
}
