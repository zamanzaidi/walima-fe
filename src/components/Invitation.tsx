import { useLanguage } from "../context/LanguageContext";
import { ScrollReveal } from "./ScrollReveal";

export function Invitation() {
  const { t } = useLanguage();

  return (
    <section className="section invitation" id="invitation">
      <ScrollReveal>
        <div className="card card--framed">
          <p className="invitation__hosts-label">{t.invitation.hostsLabel}</p>
          <h2 className="invitation__hosts">{t.invitation.hosts}</h2>
          <div className="ornament" aria-hidden="true" />
          <p className="invitation__request">
            {t.invitation.requestBefore}{" "}
            <strong>{t.invitation.requestHighlight}</strong>{" "}
            {t.invitation.requestAfter}
          </p>
          {/* <p className="invitation__compliments">
            <strong>{t.invitation.compliments}</strong>
          </p> */}
        </div>
      </ScrollReveal>
    </section>
  );
}
