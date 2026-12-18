export const testaments = {
  old: ['Genesis', 'Exodus', 'Psalms', 'Proverbs', 'Isaiah'],
  new: ['Matthew', 'John', 'Acts', 'Romans', 'Revelation'],
}
export type Testament = keyof typeof testaments

export type Verse = { n: number; text: string }
export type Chapter = { book: string; number: number; totalChapters: number; verses: Verse[] }

export const chapter: Chapter = {
  book: 'John',
  number: 3,
  totalChapters: 21,
  verses: [
    { n: 1, text: 'There was a man of the Pharisees, named Nicodemus, a ruler of the Jews:' },
    { n: 14, text: 'And as Moses lifted up the serpent in the wilderness, even so must the Son of man be lifted up:' },
    { n: 15, text: 'That whosoever believeth in him should not perish, but have eternal life.' },
    { n: 16, text: 'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.' },
    { n: 17, text: 'For God sent not his Son into the world to condemn the world; but that the world through him might be saved.' },
    { n: 18, text: 'He that believeth on him is not condemned: but he that believeth not is condemned already, because he hath not believed in the name of the only begotten Son of God.' },
  ],
}

export const askSuggestions = ['Context of this verse', 'Explain key words', 'Related verses']