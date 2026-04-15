/**
 * Insert thin spaces (U+2009) between CJK and Latin/Tibetan script boundaries.
 *
 * Buddhist scriptures frequently mix Chinese with inline Sanskrit/Pali
 * transliteration (e.g., Vimalamitra, prajñāpāramitā) and Tibetan script.
 * Standard Chinese typesetting calls for a small gap at these boundaries.
 *
 * CSS `text-autospace` handles this natively in Chrome/Edge 120+, but this
 * function provides a JS fallback for other browsers.
 *
 * Ranges:
 *   CJK Ideographs: \u3000-\u9FFF, \uF900-\uFAFF
 *   CJK punctuation that should NOT trigger spacing: （）「」『』《》〈〉【】
 *   Tibetan: \u0F00-\u0FFF
 *   Latin + extended Latin + digits: A-Za-z0-9, \u00C0-\u024F
 */

// CJK ideograph character class (excludes CJK punctuation)
const CJK = '\\u4E00-\\u9FFF\\uF900-\\uFAFF\\u3400-\\u4DBF';
// Latin letters and digits (including extended Latin for diacritics like ā, ñ, ś)
const LATIN = 'A-Za-z0-9\\u00C0-\\u024F\\u1E00-\\u1EFF';
// Tibetan script
const TIBETAN = '\\u0F00-\\u0FFF';

const CJK_THEN_LATIN = new RegExp(`([${CJK}])([${LATIN}])`, 'g');
const LATIN_THEN_CJK = new RegExp(`([${LATIN}])([${CJK}])`, 'g');
const CJK_THEN_TIBETAN = new RegExp(`([${CJK}])([${TIBETAN}])`, 'g');
const TIBETAN_THEN_CJK = new RegExp(`([${TIBETAN}])([${CJK}])`, 'g');

const THIN_SPACE = '\u2009';

export function addInterScriptSpacing(text: string): string {
  return text
    .replace(CJK_THEN_LATIN, `$1${THIN_SPACE}$2`)
    .replace(LATIN_THEN_CJK, `$1${THIN_SPACE}$2`)
    .replace(CJK_THEN_TIBETAN, `$1${THIN_SPACE}$2`)
    .replace(TIBETAN_THEN_CJK, `$1${THIN_SPACE}$2`);
}

/**
 * Apply inter-script spacing to HTML content that may contain tags.
 * Only processes text nodes (content outside of < > brackets).
 * Safe for simple HTML with inline tags like <sup>, <span>, etc.
 */
export function addInterScriptSpacingToHtml(html: string): string {
  // Split on HTML tags, process only text parts
  return html.replace(/([^<>]+)(?=<|$)/g, (match) => {
    return addInterScriptSpacing(match);
  });
}
