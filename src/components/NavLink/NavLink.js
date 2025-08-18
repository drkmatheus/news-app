"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./styles.module.css";

export function NavLink({ children, href }) {
  const path = usePathname();

  const isActive = path.startsWith(href);
  const className = isActive ? `${styles.a} ${styles.active}` : styles.a;

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
