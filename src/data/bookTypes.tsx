export type Testament = 'Old Testament' | 'New Testament'
export type Category = {
  name: string
  testament: Testament
  summary: string
  meaning: string
  books: string[]
}

export const categories: Category[] = [
  { name: 'Law', testament: 'Old Testament', summary: 'The five books of Moses, also called the Torah or Pentateuch.', meaning: 'They lay the foundation for everything else: creation, the fall, God’s covenant with Abraham, Israel’s rescue from Egypt, and the law given at Sinai.', books: ['Genesis', 'Exodus', 'Leviticus', 'Numbers', 'Deuteronomy'] },
  { name: 'History', testament: 'Old Testament', summary: 'The story of Israel from entering the land to the exile and return.', meaning: 'They show how God keeps his promises even when his people fail: conquest, judges, kings, exile, and rebuilding.', books: ['Joshua', 'Judges', 'Ruth', '1–2 Samuel', '1–2 Kings', '1–2 Chronicles', 'Ezra', 'Nehemiah', 'Esther'] },
  { name: 'Wisdom and poetry', testament: 'Old Testament', summary: 'Songs, proverbs, and reflections on life.', meaning: 'They teach how to live well before God, how to worship, and how to face suffering, doubt, and love.', books: ['Job', 'Psalms', 'Proverbs', 'Ecclesiastes', 'Song of Solomon'] },
  { name: 'Major prophets', testament: 'Old Testament', summary: 'The longer prophetic books.', meaning: 'Prophets called Israel back to faithfulness, warned of judgment, and promised hope and restoration.', books: ['Isaiah', 'Jeremiah', 'Lamentations', 'Ezekiel', 'Daniel'] },
  { name: 'Minor prophets', testament: 'Old Testament', summary: 'Twelve shorter prophetic books.', meaning: '“Minor” refers to length, not importance. Each addresses a specific time and people with the same call to justice and faithfulness.', books: ['Hosea', 'Joel', 'Amos', 'Obadiah', 'Jonah', 'Micah', 'Nahum', 'Habakkuk', 'Zephaniah', 'Haggai', 'Zechariah', 'Malachi'] },
  { name: 'Gospels', testament: 'New Testament', summary: 'Four accounts of the life of Jesus.', meaning: 'They tell who Jesus is, what he taught, and how he died and rose again. Each writer emphasizes different parts of the story.', books: ['Matthew', 'Mark', 'Luke', 'John'] },
  { name: 'Acts', testament: 'New Testament', summary: 'The history of the early church.', meaning: 'It follows the spread of the message about Jesus from Jerusalem to the wider Roman world.', books: ['Acts'] },
  { name: 'Paul’s letters', testament: 'New Testament', summary: 'Letters written by the apostle Paul to churches and individuals.', meaning: 'They explain what the gospel means and how communities and individuals should live in light of it.', books: ['Romans', '1–2 Corinthians', 'Galatians', 'Ephesians', 'Philippians', 'Colossians', '1–2 Thessalonians', '1–2 Timothy', 'Titus', 'Philemon'] },
  { name: 'General letters', testament: 'New Testament', summary: 'Letters by other apostles and leaders.', meaning: 'They encourage believers to stay faithful under pressure and to put their faith into practice.', books: ['Hebrews', 'James', '1–2 Peter', '1–3 John', 'Jude'] },
  { name: 'Apocalyptic', testament: 'New Testament', summary: 'A vision written in symbolic language.', meaning: 'It gives hope to suffering believers: evil does not have the last word, and God makes all things new.', books: ['Revelation'] },
]