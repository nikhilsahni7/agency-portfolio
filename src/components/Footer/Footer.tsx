import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.content}>
          <div className={styles.brand}>
            <Link href="/" className={styles.logo}>Lumina.</Link>
            <p className={styles.tagline}>
              Crafting digital experiences that inspire and engage. Based in San Francisco, working globally.
            </p>
          </div>

          <div className={styles.links}>
            <div className={styles.column}>
              <span className={styles.columnTitle}>Sitemap</span>
              <Link href="#services" className={styles.link}>Services</Link>
              <Link href="#portfolio" className={styles.link}>Work</Link>
              <Link href="#about" className={styles.link}>About</Link>
              <Link href="#contact" className={styles.link}>Contact</Link>
            </div>

            <div className={styles.column}>
              <span className={styles.columnTitle}>Socials</span>
              <Link href="#" className={styles.link}>Twitter</Link>
              <Link href="#" className={styles.link}>Instagram</Link>
              <Link href="#" className={styles.link}>LinkedIn</Link>
              <Link href="#" className={styles.link}>Dribbble</Link>
            </div>

            <div className={styles.column}>
              <span className={styles.columnTitle}>Legal</span>
              <Link href="#" className={styles.link}>Privacy Policy</Link>
              <Link href="#" className={styles.link}>Terms of Service</Link>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>&copy; {new Date().getFullYear()} Lumina Agency. All rights reserved.</p>
          <p>Designed & Built with Next.js</p>
        </div>
      </div>
    </footer>
  );
}
