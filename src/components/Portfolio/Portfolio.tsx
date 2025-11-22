import Image from "next/image";
import Link from "next/link";
import styles from "./Portfolio.module.css";

const projects = [
  {
    title: "Knotorious",
    category: "Enterprise Search Engine",
    description: "500GB+ dataset search engine with sub-second latency on AWS. Designed for high-scale enterprise needs.",
    color: "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)",
    link: "https://www.knotorious.us",
    image: "/knotorious.png",
  },
  {
    title: "Neon Finance",
    category: "Fintech Dashboard",
    description: "Real-time crypto trading platform with advanced analytics and data visualization.",
    color: "linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)",
    link: "#",
    image: null,
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className={`section ${styles.portfolio}`}>
      <div className="container">
        <div className={styles.header}>
          <div>
            <h2 className={styles.title}>Selected Work</h2>
            <p className={styles.subtitle}>A showcase of our best projects.</p>
          </div>
          <Link href="#" className={styles.viewAll}>
            View All Projects &rarr;
          </Link>
        </div>

        <div className={styles.grid}>
          {projects.map((project, index) => (
            <Link href={project.link} key={index} className={styles.project} target={project.link.startsWith("http") ? "_blank" : "_self"}>
              <div className={styles.imageWrapper}>
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className={styles.projectImage}
                  />
                ) : (
                  <div
                    className={styles.imagePlaceholder}
                    style={{ background: project.color }}
                  />
                )}
              </div>
              <div className={styles.content}>
                <div className={styles.projectCategory}>{project.category}</div>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDescription}>{project.description}</p>
                <div className={styles.linkText}>View Project ↗</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
