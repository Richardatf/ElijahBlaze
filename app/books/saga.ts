/** Reader-facing series plan. Only verified manuscripts have opening previews. */
export const saga = [
  { number: "01", slug: "beneath-eden", title: "Beneath Eden", theme: "Curiosity", status: "complete", copy: "Elijah Blue begins dreaming of places he has never seen. A room beneath the Arizona desert seems to know his name." },
  { number: "02", slug: "the-guardians-dream", title: "The Guardian’s Dream", theme: "Trust", status: "complete", copy: "A familiar place appears inside an impossible dream. Elijah must decide what it means to trust the mystery he has followed." },
  { number: "03", slug: "the-garden-below", title: "The Garden Below", theme: "Discovery", status: "planned", copy: "A deeper journey into the mysteries of the hidden world." },
  { number: "04", slug: "the-shattered-architecture", title: "The Shattered Architecture", theme: "Identity", status: "planned", copy: "The bond between discovery and identity is tested." },
  { number: "05", slug: "the-seven-echoes", title: "The Seven Echoes", theme: "Sacrifice", status: "planned", copy: "Seven echoes of a forgotten age invite difficult questions." },
  { number: "06", slug: "the-last-kavanah", title: "The Last Kavanah", theme: "Choice", status: "planned", copy: "Intention and choice take center stage." },
  { number: "07", slug: "the-flame-above-eden", title: "The Flame Above Eden", theme: "Restoration", status: "planned", copy: "The planned final volume brings the saga toward restoration." },
] as const;

export const completedBooks = saga.filter(book => book.status === "complete");
