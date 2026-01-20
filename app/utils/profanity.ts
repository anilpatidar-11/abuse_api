import leoProfanity from 'leo-profanity'
import customAbuseWords from './custom_abuse_words.js'
import { fileAbuseWords } from './abuse_file_words.js'
leoProfanity.loadDictionary()

//11111111111111

// export function containsAbuse(text: string): boolean {
//   const normalizedText = text.toLowerCase()

//   if (leoProfanity.check(normalizedText)) {
//     return true
//   }

//   const words = normalizedText.split(/\s+/)

//   return words.some((word) => customAbuseWords.includes(word))
// }

//222222222

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[0@]/g, 'a')
    .replace(/[1!|]/g, 'i')
    .replace(/[3]/g, 'e')
    .replace(/[4]/g, 'a')
    .replace(/[5$]/g, 's')
    .replace(/[7]/g, 't')
    .replace(/[^a-z]/g, '')
    .replace(/(.)\1+/g, '$1')
}

const charMap: Record<string, string> = {
  a: 'a@4',
  i: 'i1!',
  o: 'o0',
  e: 'e3',
  s: 's5$',
  t: 't7',
}

function wordToRegex(word: string): RegExp {
  const pattern = word
    .split('')
    .map((char) => {
      const chars = charMap[char] || char
      return `[${chars}][^a-z0-9]*`
    })
    .join('')

  return new RegExp(pattern, 'i')
}

function containsHindiAbuse(text: string, abuseWords: string[]): boolean {
  return abuseWords.some((word) => {
    if (/[\u0900-\u097F]/.test(word)) {
      return text.includes(word)
    }
    return false
  })
}

export function containsAbuse(text: string): boolean {
  const normalized = normalizeText(text)
  const lowerText = text.toLowerCase()

  if (leoProfanity.check(normalized)) {
    return true
  }

  const allWords = [...customAbuseWords, ...fileAbuseWords]

  const englishAbuse = allWords.some((word) => {
    if (/[\u0900-\u097F]/.test(word)) return false

    const regex = wordToRegex(word)
    return regex.test(lowerText)
  })

  if (englishAbuse) return true

  return containsHindiAbuse(text, allWords)
}
