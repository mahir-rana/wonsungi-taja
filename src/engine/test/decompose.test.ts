import { expect, test } from "vitest";
import { decompose } from "../hangul/decompose";

test("가", () => {
    expect (decompose("가")).toEqual({ cho: 0, jung: 0, jong: 0});
});

test("한", () => {
    expect (decompose("한")).toEqual({ cho: 18, jung: 0, jong: 4});
});

test("값", () => {
    expect (decompose("값")).toEqual({ cho: 0, jung: 0, jong: 18});
});

test("왜", () => {
    expect (decompose("왜")).toEqual({ cho: 11, jung: 10, jong: 0});
});

test("힣", () => {
    expect (decompose("힣")).toEqual({ cho: 18, jung: 20, jong: 27});
});

test("a", () => {
    expect (decompose("a")).toBeNull();
});

test("decomposes every hangul syllable" , () => {
    for (let codepoint = 0xAC00; codepoint <= 0xD7A3; codepoint++) {
        const syllable = String.fromCodePoint(codepoint);
        const result = decompose(syllable);
        
        expect(result).not.toBeNull();

        expect(result!.cho).toBeGreaterThanOrEqual(0);
        expect(result!.cho).toBeLessThanOrEqual(18);

        expect(result!.jung).toBeGreaterThanOrEqual(0);
        expect(result!.jung).toBeLessThanOrEqual(20);

        expect(result!.jong).toBeGreaterThanOrEqual(0);
        expect(result!.jong).toBeLessThanOrEqual(27);
    }
});