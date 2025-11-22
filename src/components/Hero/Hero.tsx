import Link from "next/link";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.background}>
        <div className={styles.glow} />
      </div>

      <div className={styles.content}>
        <div className={styles.label}>Award Winning Digital Agency</div>
        <h1 className={styles.title}>
          We Craft Digital <br /> Experiences
        </h1>
        <p className={styles.description}>
          Lumina is a creative agency that builds premium web experiences for forward-thinking brands. We blend aesthetics with performance.
        </p>

        <div className={styles.actions}>
          <Link href="#portfolio" className={styles.primaryBtn}>
            View Our Work
          </Link>
          <Link href="#contact" className={styles.secondaryBtn}>
            Get in Touch
          </Link>
        </div>
      </div>

      <div className={styles.scrollIndicator}>
        <div className={styles.mouse}>
          <div className={styles.wheel} />
        </div>
      </div>
    </section>
  );
}
