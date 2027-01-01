// Facts about books that the library doesn't store, used by Wrapped: where and
// when a book is set, its Goodreads average, and a spine colour from its cover.
// Keyed by factKey(title). Every field is optional, and a book with no entry
// still appears everywhere that doesn't need one.
//
// This repo is public: facts about books only. Ratings, reviews and highlights
// are read from the signed-in account at run time and must never be added here.
//
//   short  spine label, when the title is too long
//   brief  an even shorter name, for a chart label
//   spine  [cover colour, text colour]
//   when   [sort year, label]   where  place the story happens (real places only)
//   gr     Goodreads average, looked up December 2026
//   quote  matches the sentence of the review worth showing

export function factKey(title) {
  return String(title || '').split(/[:(]/)[0].toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().replace(/^(the|a|an) /, '')
}

export const BOOK_FACTS = {
  'dtv': { spine: ['#57534E', '#FFFFFF'] },
  'as long as the lemon trees grow': { brief: 'Lemon Trees', spine: ['#214678', '#FFFFFF'], when: [2012, '2010s'], where: 'Homs, Syria', gr: 4.42, quote: /rubble/i },
  'devil in the white city': { spine: ['#2A2218', '#E8DDD0'], when: [1893, '1893'], where: 'Chicago', gr: 4.0, quote: /skyscrapers/i },
  'all systems red': { spine: ['#C7BEAC', '#1C1917'], gr: 4.1 },
  'lions of al rassan': { spine: ['#C12A26', '#FFFFFF'], when: [1000, '1000s'], where: 'Moorish Spain, reimagined', gr: 4.3, quote: /\bprose\b/i },
  'yumi and the nightmare painter': { brief: 'Yumi', spine: ['#B92C68', '#FFFFFF'], gr: 4.41 },
  'small things like these': { spine: ['#01703A', '#FFFFFF'], when: [1985, '1985'], where: 'New Ross, Ireland', gr: 4.05 },
  'light bringer': { spine: ['#12100F', '#E0BE74'], gr: 4.78, quote: /writes action/i },
  'knight of the seven kingdoms': { spine: ['#6E1F1E', '#F0D084'], gr: 4.28 },
  'american kingpin': { spine: ['#A82622', '#FFFFFF'], when: [2013, '2013'], where: 'San Francisco', gr: 4.41 },
  'excellent advice for living': { spine: ['#85349B', '#FFFFFF'], gr: 4.21 },
  'gentleman in moscow': { spine: ['#1B2740', '#FFFFFF'], when: [1922, '1922'], where: 'Moscow', gr: 4.31, quote: /construction/i },
  'art of spending money': { spine: ['#EBF3EE', '#0B5A33'], gr: 4.1 },
  'tuesdays with morrie': { spine: ['#EBD8B2', '#8A2F22'], gr: 4.22 },
  'another way': { spine: ['#EFEBEA', '#26331F'], gr: 4.19 },
  'trade of blood': { spine: ['#571130', '#F0D084'], gr: 4.51 },
  'mistborn': { spine: ['#7A4636', '#FFFFFF'], gr: 4.48, quote: /for a while/i },
  'setting the table': { spine: ['#0F72A8', '#FFFFFF'], gr: 4.03 },
  'lost city of z': { spine: ['#2F3A22', '#FFFFFF'], when: [1925, '1925'], where: 'The Amazon', gr: 3.9 },
  'red notice': { spine: ['#DAD6D7', '#9A1418'], when: [1996, '1996'], where: 'Moscow', gr: 4.44 },
  'hitchhiker s guide to the galaxy': { brief: 'Hitchhiker’s Guide', short: 'Hitchhiker\'s Guide to the Galaxy', spine: ['#C9330F', '#FFFFFF'], gr: 4.22 },
  'letters from a self made merchant to his son': { brief: 'Self-Made Merchant', short: 'Letters from a Self-Made Merchant', spine: ['#9BB01F', '#1C1917'], when: [1902, '1902'], where: 'Chicago', gr: 4.07 },
  'sword of kaigen': { spine: ['#334C60', '#FFFFFF'], gr: 4.41 },
  'this is where the serpent lives': { brief: 'Where the Serpent Lives', spine: ['#6F5D46', '#FFFFFF'], when: [1955, '1955'], where: 'Rawalpindi', gr: 3.84 },
}

// Hand-picked angles for one year. A slide is skipped when the library doesn't
// hold the text it needs.
export const YEAR_PICKS = {
  2026: {
    word: 'ambition',
    wordQuote: /greatness/i,
    line: { book: 'gentleman in moscow', highlight: /master.{0,20}circumstances/i, review: /mastery/i },
  },
}
