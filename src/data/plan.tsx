export type Status = 'done' | 'current' | 'upcoming'
export type Stage = {
  title: string
  books: string
  testament: 'Old Testament' | 'New Testament'
  duration: string
  status: Status
  progress?: number
}

export const stages: Stage[] = [
  { title: 'Meet Jesus', books: 'Gospel of John', testament: 'New Testament', duration: '3 weeks', status: 'done' },
  { title: 'The beginning', books: 'Genesis', testament: 'Old Testament', duration: '4 weeks', status: 'done' },
  { title: 'Rescue and law', books: 'Exodus, Leviticus', testament: 'Old Testament', duration: '5 weeks', status: 'current', progress: 40 },
  { title: 'Wisdom and worship', books: 'Psalms, Proverbs', testament: 'Old Testament', duration: '6 weeks', status: 'upcoming' },
  { title: 'The prophets speak', books: 'Isaiah, Jeremiah', testament: 'Old Testament', duration: '6 weeks', status: 'upcoming' },
  { title: 'The early church', books: 'Acts, Romans', testament: 'New Testament', duration: '5 weeks', status: 'upcoming' },
  { title: 'Letters to the churches', books: 'Corinthians to Jude', testament: 'New Testament', duration: '6 weeks', status: 'upcoming' },
  { title: 'The ending', books: 'Revelation', testament: 'New Testament', duration: '2 weeks', status: 'upcoming' },
]