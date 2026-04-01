export function wordsToNumberConverter(words: string): number {
  const tokens = new Map<string, number>([
    // Tens
    ['ninety', 90],
    ['eighty', 80],
    ['seventy', 70],
    ['sixty', 60],
    ['fifty', 50],
    ['forty', 40],
    ['thirty', 30],
    ['twenty', 20],
    // Teens
    ['nineteen', 19],
    ['eighteen', 18],
    ['seventeen', 17],
    ['sixteen', 16],
    ['fifteen', 15],
    ['fourteen', 14],
    ['thirteen', 13],
    ['twelve', 12],
    ['eleven', 11],
    ['ten', 10],
    // Units
    ['nine', 9],
    ['eight', 8],
    ['seven', 7],
    ['six', 6],
    ['five', 5],
    ['four', 4],
    ['three', 3],
    ['two', 2],
    ['one', 1],
    // Multipliers
    ['hundred', 100],
    ['thousand', 1000],
    ['million', 1000000],
    ['billion', 1000000000],
  ])

  const multipliers = new Set(['hundred', 'thousand', 'million', 'billion'])

  if (!words || !words.trim()) {
    throw new Error('Input cannot be empty')
  }

  const cleanedWords = words.toLowerCase().trim().replace(/\s+/g, '')
  let previousValue = 0
  let currentValue = 0

  const processToken = (token: string): number => {
    if (!tokens.has(token)) {
      return 0
    }

    const tokenValue = tokens.get(token) ?? 0

    if (multipliers.has(token)) {
      currentValue = (currentValue || previousValue) * tokenValue
      if (multipliers.has(token) && (token === 'thousand' || token === 'million' || token === 'billion')) {
        previousValue += currentValue
        currentValue = 0
      }
    } else {
      currentValue += tokenValue
    }

    return currentValue
  }

  // Extract tokens from cleaned words
  let remaining = cleanedWords
  while (remaining.length > 0) {
    let found = false

    // Try to match tokens from longest to shortest
    const sortedTokens = Array.from(tokens.keys()).sort((a, b) => b.length - a.length)

    for (const token of sortedTokens) {
      if (remaining.startsWith(token)) {
        processToken(token)
        remaining = remaining.slice(token.length)
        found = true
        break
      }
    }

    if (!found) {
      throw new Error(`Unable to parse: ${remaining}`);
    }
  }

  return previousValue + currentValue
}
