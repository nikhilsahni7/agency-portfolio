"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
      <Link href="/" className={styles.logo}>
        Lumina<span>.</span>
      </Link>

      <div className={styles.navLinks}>
        <Link href="#services" className={styles.link}>Services</Link>
        <Link href="#portfolio" className={styles.link}>Work</Link>
        <Link href="#about" className={styles.link}>About</Link>
        <Link href="#contact" className={styles.link}>Contact</Link>
      </div>

      <Link href="#contact" className={styles.cta}>
        Start a Project
      </Link>
    </nav>
  );
}
