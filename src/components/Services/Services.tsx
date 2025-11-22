import styles from "./Services.module.css";

const services = [
  {
    title: "High-End Design",
    description: "We craft immersive, award-winning user interfaces that blend aesthetics with intuitive functionality.",
    icon: "🎨",
  },
  {
    title: "Enterprise Engineering",
    description: "Scalable, secure, and high-performance applications built for complex business needs using modern tech stacks.",
    icon: "💻",
  },
  {
    title: "Cloud Infrastructure",
    description: "Robust AWS/Cloud architectures designed for speed, security, and handling massive datasets efficiently.",
    icon: "☁️",
  },
];

export default function Services() {
  return (
    <section id="services" className={`section ${styles.services}`}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>Our Expertise</h2>
          <p className={styles.subtitle}>Comprehensive solutions for your digital growth.</p>
        </div>

        <div className={styles.grid}>
          {services.map((service, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.icon}>{service.icon}</div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDescription}>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
