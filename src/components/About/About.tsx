import styles from "./About.module.css";

export default function About() {
  return (
    <section id="about" className={`section ${styles.about}`}>
      <div className={`container ${styles.container}`}>
        <div className={styles.imageContainer}>
          {/* Placeholder for team image */}
          <div className={styles.image} />
        </div>

        <div className={styles.content}>
          <span className={styles.label}>Who We Are</span>
          <h2 className={styles.title}>
            We are a team of creators, thinkers, and explorers.
          </h2>
          <p className={styles.description}>
            Founded in 2023, Lumina has quickly established itself as a leader in digital innovation. We believe that great design is not just about how things look, but how they work. Our team is passionate about pushing the boundaries of what is possible on the web.
          </p>
          <p className={styles.description}>
            We work closely with our clients to understand their unique challenges and goals, delivering tailored solutions that drive real results.
          </p>

          <div className={styles.stats}>
            <div>
              <span className={styles.statNumber}>50+</span>
              <span className={styles.statLabel}>Projects Delivered</span>
            </div>
            <div>
              <span className={styles.statNumber}>20+</span>
              <span className={styles.statLabel}>Happy Clients</span>
            </div>
            <div>
              <span className={styles.statNumber}>5+</span>
              <span className={styles.statLabel}>Years Exp.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
