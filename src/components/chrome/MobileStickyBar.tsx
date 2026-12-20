"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PHONE_TEL } from "@/config/site";
import { Icon } from "../Icon";
import styles from "./MobileStickyBar.module.css";

/** Call / Free Consult bar, phones only. On the homepage the form is on the same page. */
export function MobileStickyBar() {
  const home = usePathname() === "/";
  return (
    <div className={styles.bar}>
      <a href={PHONE_TEL} className={styles.call}>
        <Icon name="phone" size={18} />
        Call
      </a>
      <Link href={home ? "#contact" : "/contact/"} className={styles.consult}>
        <Icon name="calendar" size={18} />
        Free Consult
      </Link>
    </div>
  );
}
