import leoProfanity from 'leo-profanity'
import customAbuseWords from './custom_abuse_words.js'
import { fileAbuseWords } from './abuse_file_words.js'

leoProfanity.loadDictionary()

const SHORT_ABUSE_WORDS = new Set(['bc', 'mc', 'mf', 'fc'])

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

const CHAR_MAP: Record<string, string[]> = {
  a: ['a', '@', '4'],
  b: ['b', '8'],
  c: ['c', '('],
  d: ['d'],
  e: ['e', '3'],
  f: ['f', 'ph'],
  g: ['g', '9'],
  h: ['h', '#', '|-|'],
  i: ['i', '1', '!', 'l'],
  k: ['k', 'x'],
  l: ['l', '1', '|'],
  n: ['n'],
  o: ['o', '0'],
  s: ['s', '5', '$'],
  t: ['t', '7'],
  u: ['u', 'v'],
  v: ['v', 'u'],
  w: ['w', 'vv'],
  x: ['x'],
  y: ['y'],
  z: ['z', '2'],
}

const HINDI_CHAR_MAP: Record<string, string[]> = {
  क: ['क', 'क़'],
  ख: ['ख', 'ख़'],
  ग: ['ग', 'ग़'],
  ज: ['ज', 'ज़'],
  फ: ['फ', 'फ़'],
  ड: ['ड', 'ड़'],
  ढ: ['ढ', 'ढ़'],
  च: ['च', 'छ'],
}

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\u0900-\u097F]/g, '')
    .replace(/(.)\1{2,}/g, '$1$1')
}

function createFlexiblePattern(word: string): RegExp {
  const isHindi = /[\u0900-\u097F]/.test(word)

  if (isHindi) {
    const pattern = word
      .split('')
      .map((char) => {
        const vars = HINDI_CHAR_MAP[char] || [char]
        const escaped = vars.map(escapeRegex).join('')
        return `[${escaped}]+[\\s\\W]*`
      })
      .join('')

    return new RegExp(pattern, 'u')
  }

  const pattern = word
    .toLowerCase()
    .split('')
    .map((char) => {
      const vars = CHAR_MAP[char] || [char]
      const escaped = vars.map(escapeRegex).join('|')
      return `(?:${escaped})+[\\s\\W]*`
    })
    .join('')

  return new RegExp(pattern, 'i')
}

export function containsAbuse(text: string): boolean {
  if (!text || text.trim().length === 0) return false

  const lowerText = text.toLowerCase()

  if (leoProfanity.check(lowerText)) return true

  const allWords = [...new Set([...customAbuseWords, ...fileAbuseWords])]

  for (const abuseWord of allWords) {
    if (!abuseWord) continue

    const normalizedAbuse = normalizeText(abuseWord)
    const isShortAllowed = SHORT_ABUSE_WORDS.has(normalizedAbuse)

    if (normalizedAbuse.length < 3 && !isShortAllowed) continue

    if (/[\u0900-\u097F]/.test(abuseWord)) {
      if (text.includes(abuseWord)) return true
      continue
    }

    const pattern = createFlexiblePattern(abuseWord)
    if (pattern.test(lowerText)) return true
  }

  return false
}

export function getAbuseMatches(text: string): string[] {
  const matches: string[] = []
  const lowerText = text.toLowerCase()
  const allWords = [...new Set([...customAbuseWords, ...fileAbuseWords])]

  for (const abuseWord of allWords) {
    if (!abuseWord) continue

    const normalizedAbuse = normalizeText(abuseWord)
    const isShortAllowed = SHORT_ABUSE_WORDS.has(normalizedAbuse)

    if (normalizedAbuse.length < 3 && !isShortAllowed) continue

    const pattern = createFlexiblePattern(abuseWord)
    if (pattern.test(lowerText)) {
      matches.push(abuseWord)
    }
  }

  return matches
}

export function maskAbuse(text: string, maskChar = '*'): string {
  let result = text
  const allWords = [...new Set([...customAbuseWords, ...fileAbuseWords])]

  for (const abuseWord of allWords) {
    if (!abuseWord) continue

    const normalizedAbuse = normalizeText(abuseWord)
    const isShortAllowed = SHORT_ABUSE_WORDS.has(normalizedAbuse)

    if (normalizedAbuse.length < 3 && !isShortAllowed) continue

    const pattern = createFlexiblePattern(abuseWord)
    result = result.replace(pattern, (m) =>
      maskChar.repeat(Math.max(3, m.replace(/[^a-zA-Z\u0900-\u097F]/g, '').length))
    )
  }

  return result
}
