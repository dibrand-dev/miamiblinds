import Image from "next/image";
import { WHATSAPP_LABEL, WHATSAPP_URL } from "@/config/site";
import styles from "./WhatsAppFloat.module.css";

export function WhatsAppFloat() {
  return (
    <div className={styles.wrap}>
      <span role="tooltip" id="wa-tip" className={styles.tip}>
        Chat with us
      </span>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener"
        aria-label={`${WHATSAPP_LABEL} (opens in a new tab)`}
        aria-describedby="wa-tip"
        className={styles.btn}
      >
        <span aria-hidden="true" className={styles.pulse} />
        <Image src="/brand/whatsapp.svg" alt="" width={32} height={32} unoptimized className={styles.icon} />
      </a>
    </div>
  );
}
