import styles from "./Process.module.css";

const steps = [
  {
    number: "01",
    title: "Discovery",
    description: "We dive deep into your business goals, audience, and competitors to build a solid foundation.",
  },
  {
    number: "02",
    title: "Strategy",
    description: "We craft a tailored roadmap and technical architecture to ensure scalability and success.",
  },
  {
    number: "03",
    title: "Design & Build",
    description: "Our designers and engineers work in tandem to bring the vision to life with pixel-perfect precision.",
  },
  {
    number: "04",
    title: "Launch & Scale",
    description: "We deploy with confidence and provide ongoing support to help your product grow.",
  },
];

export default function Process() {
  return (
    <section className={`section ${styles.process}`}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>How We Work</h2>
          <p className={styles.subtitle}>A proven methodology for delivering excellence.</p>
        </div>

        <div className={styles.steps}>
          {steps.map((step, index) => (
            <div key={index} className={styles.step}>
              <div className={styles.number}>{step.number}</div>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDescription}>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
