export function compose( cho: number, jung: number, jong: number ) : string | null {
    if ((cho < 0 || cho > 18) || (jung < 0 || jung > 20) || (jong < 0 || jong >= 28)) {
        return null;
    }
    const codepoint = 0xAC00 + (cho * 21 + jung) * 28 + jong;
    return String.fromCodePoint(codepoint);
}