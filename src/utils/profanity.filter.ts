/**
 * Profanity filter dengan regex patterns
 * Mencakup kata kasar Indonesia dan universal SE Asia
 */

// Regex patterns untuk kata kasar
const PROFANITY_PATTERNS = [
  // Indonesian profanities
  /\banjing\b/gi, // anjing (dog)
  /\bbabi\b/gi, // babi (pig)
  /\bkontol\b/gi, // kontol (explicit)
  /\bmamak\b/gi, // Malaysia
  /\bpuki\b/gi, // puki (explicit)
  /\bkonek\b/gi, // konek (explicit)
  /\bsinterkop\b/gi, // sinter kop
  /\bibu\s+jari\b/gi, // ibu jari metaphor

  // Thai/Malaysian universal
  /\bkunyai\b/gi, // kunyai
  /\bmochai\b/gi, // mochai

  // Philippine Tagalog
  /\bputangina\b/gi, // putangina
  /\bsilab\b/gi, // silab
  /\bgago\b/gi, // gago
  /\bbuwisit\b/gi, // buwisit
  /\bpiste\b/gi, // piste
  /\btolang\b/gi, // tolang
] as const;

export interface ProfanityCheckResult {
  hasProfanity: boolean;
  foundWords: string[];
  censoredText: string;
}

/**
 * Periksa apakah teks mengandung kata kasar
 */
export function checkProfanity(text: string): ProfanityCheckResult {
  const foundWords: string[] = [];
  let censoredText = text;

  PROFANITY_PATTERNS.forEach((pattern) => {
    const matches = text.match(pattern);
    if (matches) {
      foundWords.push(...matches.map((word) => word.toLowerCase()));
      // Sensor dengan asterisk
      censoredText = censoredText.replace(
        pattern,
        (match) => "*".repeat(match.length)
      );
    }
  });

  const uniqueWords = Array.from(new Set(foundWords));

  return {
    hasProfanity: uniqueWords.length > 0,
    foundWords: uniqueWords,
    censoredText,
  };
}

/**
 * Generate pesan warning untuk kata kasar yang ditemukan
 */
export function getProfanityWarningMessage(
  foundWords: string[]
): string | null {
  if (foundWords.length === 0) return null;

  const wordList = foundWords.slice(0, 3).join(", ");
  const moreCount = foundWords.length - 3;

  if (moreCount > 0) {
    return `⚠️ Ditemukan kata yang tidak sesuai: ${wordList} +${moreCount} lainnya`;
  }

  return `⚠️ Ditemukan kata yang tidak sesuai: ${wordList}`;
}
