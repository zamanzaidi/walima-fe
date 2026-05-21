import { motion } from "framer-motion";
import { VENUE } from "../data/invitation";
import { useLanguage } from "../context/LanguageContext";
import { getVenueDisplay } from "../i18n/content";
import { ScrollReveal } from "./ScrollReveal";

const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(VENUE.mapsQuery)}&output=embed`;

export function Venue() {
  const { t, lang } = useLanguage();
  const venue = getVenueDisplay(lang);
  // const contact = getContactDisplay(lang);

  return (
    <section className="section venue" id="venue">
      <ScrollReveal>
        <h2 className="section__title script">{t.venue.title}</h2>
        <p className="venue__name">{venue.name}</p>
        <p className="venue__address">{venue.address}</p>
      </ScrollReveal>
      <ScrollReveal delay={0.2}>
        <motion.div
          className="venue__map-wrap"
          whileHover={{ scale: 1.01 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          <iframe
            title={t.venue.mapTitle}
            src={MAP_EMBED}
            className="venue__map"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </motion.div>
      </ScrollReveal>
      {/* <ScrollReveal delay={0.3}>
        <div className="venue__contact card card--framed">
          <p>
            <strong>{t.venue.from}</strong> {contact.host}
          </p>
          <p>{contact.address}</p>
          <p className="venue__phones">
            {CONTACT.phones.map((phone) => (
              <a key={phone} href={`tel:${phone}`} className="venue__phone">
                {phone}
              </a>
            ))}
          </p>
          <p className="venue__rsvp-label">
            <strong>{t.venue.rsvp}</strong> {contact.host}
            {lang === 'ur' ? '، ' : ', '}
            {contact.address}
          </p>
        </div>
      </ScrollReveal> */}
    </section>
  );
}
