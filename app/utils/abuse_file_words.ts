import fs from 'node:fs'
import path from 'node:path'

const filePath = path.join(process.cwd(), 'abuse.txt')

export const fileAbuseWords: string[] = fs
  .readFileSync(filePath, 'utf-8')
  .split('\n')
  .map((word) => word.trim().toLowerCase())
  .filter(Boolean)
