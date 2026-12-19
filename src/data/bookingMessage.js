import { useSyncExternalStore } from 'react'

// The WhatsApp message the Book Now pop-up should pre-type, set by the page
// that knows the most about the guest's plans (a villa page sets the villa,
// and the dates, guests and total once picked). null means no page has set
// one, so the pop-up falls back to a generic starter message.
let pageMessage = null
const listeners = new Set()

export function setPageBookingMessage(message) {
  if (message === pageMessage) return
  pageMessage = message
  listeners.forEach((listener) => listener())
}

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

const getPageMessage = () => pageMessage

export function usePageBookingMessage() {
  return useSyncExternalStore(subscribe, getPageMessage, getPageMessage)
}
