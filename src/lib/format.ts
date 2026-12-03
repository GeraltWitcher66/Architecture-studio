/** Turns ASCII digits into Persian ones, for labels and counters. */
export const faDigits = (s: string) => s.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)])

export const pad2 = (n: number) => faDigits(String(n).padStart(2, '0'))

export const formatNumber = (n: number) => n.toLocaleString('fa-IR', { maximumFractionDigits: 1 })

export const formatDate = (iso: string) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('fa-IR', { day: 'numeric', month: 'long', year: 'numeric' })
