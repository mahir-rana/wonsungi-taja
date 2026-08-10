import { test, expect } from "vitest"
import { compose } from "../hangul/compose";


test("가", () => {
    expect (compose(0, 0, 0)).toEqual("가");
}); 

test("값", () => {
    expect (compose(0, 0, 18)).toEqual("값");
}); 

test("invalid numbers", () => {
    expect (compose(42, 23, -28)).toBeNull();
});