import { messageLink, site } from "@/config/site";
import s from "./Footer.module.css";

export function Footer() {
  return (
    <footer id="contact" className={s.footer}>
      <div className="wrap">
        <div className={s.grid}>
          <p className={s.brand}>{site.name}</p>
          <address className={s.block}>
            <strong>Call or text</strong>
            <a href={site.phoneHref}>{site.phoneDisplay}</a>
          </address>
          <address className={s.block}>
            <strong>WhatsApp</strong>
            <a href={messageLink(`Hi ${site.name}, I have a question about your trucks.`)} target="_blank" rel="noreferrer">
              {site.whatsappDisplay}
            </a>
          </address>
        </div>
        <p className={s.legal}>
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span>Availability can change; our team confirms every inquiry.</span>
        </p>
      </div>
    </footer>
  );
}