import { CONTACT, COUPLES, EVENTS, VENUE } from '../data/invitation'
import { formatNumerals } from '../utils/numerals'
import type { Lang } from './translations'

function pick(lang: Lang, en: string, ur: string) {
  const text = lang === 'ur' ? ur : en
  return formatNumerals(text, lang)
}

export function getCoupleDisplay(couple: (typeof COUPLES)[number], lang: Lang) {
  return {
    short: pick(lang, couple.short, couple.shortUrdu),
    groom: pick(lang, couple.groom, couple.groomUrdu),
    groomNote: pick(lang, couple.groomNote, couple.groomNoteUrdu),
    bride: pick(lang, couple.bride, couple.brideUrdu),
    brideNote: pick(lang, couple.brideNote, couple.brideNoteUrdu),
  }
}

export function getEventDisplay(event: (typeof EVENTS)[number], lang: Lang) {
  return {
    date: pick(lang, event.displayDate, event.displayDateUrdu),
    label: pick(lang, event.label, event.labelUrdu),
    time: pick(lang, event.time, event.timeUrdu),
    location: pick(lang, event.location, event.locationUrdu),
    locationDetail: pick(lang, event.locationDetail, event.locationDetailUrdu),
    extra:
      'extra' in event && event.extra
        ? pick(lang, event.extra, event.extraUrdu)
        : null,
  }
}

export function getVenueDisplay(lang: Lang) {
  return {
    name: pick(lang, VENUE.name, VENUE.nameUrdu),
    address: pick(lang, VENUE.fullAddress, VENUE.fullAddressUrdu),
  }
}

export function getContactDisplay(lang: Lang) {
  return {
    host: pick(lang, CONTACT.host, CONTACT.hostUrdu),
    address: pick(lang, CONTACT.address, CONTACT.addressUrdu),
  }
}

/** @deprecated use getCoupleDisplay */
export function getCoupleShort(couple: (typeof COUPLES)[number], lang: Lang) {
  return getCoupleDisplay(couple, lang).short
}
