import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div>
        <div className={styles.brand}>Taraknath <em>Pal</em></div>
        <div className={styles.sub}>Cryptography Engineer · Researcher · Wanderer</div>
      </div>
      <div className={styles.links}>
        <a href="mailto:tpal0080@gmail.com">Email</a>
        <a href="https://www.linkedin.com/in/taraknath-pal" target="_blank" rel="noreferrer">LinkedIn</a>
        <a href="https://www.instagram.com/hitchhiker.chris" target="_blank" rel="noreferrer">Instagram</a>
        <a href="/resume.pdf" download>Download CV</a>
      </div>
    </footer>
  )
}
