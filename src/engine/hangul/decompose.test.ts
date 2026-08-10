import { expect, test } from "vitest";
import { decompose } from "./decompose";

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
    expect (decompose("a")).toBeNull;
});
