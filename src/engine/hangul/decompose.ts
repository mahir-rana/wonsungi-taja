export function decompose(syllable: string): { cho: number; jung: number; jong: number } | null {
    const codepoint = syllable.codePointAt(0);
    if (codepoint == null || (codepoint < 0xAC00 || codepoint > 0xD7A3)) {
        return null;
    }
    const offset = codepoint - 0xAC00;

    const jong   = offset % 28
    const chojung = Math.floor(offset / 28)
    const jung   = chojung % 21
    const cho   = Math.floor(chojung / 21)

    return { cho, jung, jong }

}