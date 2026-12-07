import styles from './Footer.module.css'

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.meta}>
        <a href="#top" aria-label="페이지 맨 위로 이동">
          <span>맨 위로</span>
        </a>
      </div>
    </footer>
  )
}
