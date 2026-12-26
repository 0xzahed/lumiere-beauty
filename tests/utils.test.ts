import { describe, expect, it } from "vitest";
import { cx, discountPct, slugify, taka } from "@/lib/utils";

describe("utils", () => {
  it("formats prices in taka with South Asian grouping", () => {
    expect(taka(950)).toBe("৳950");
    expect(taka(125000)).toBe("৳1,25,000");
  });

  it("only reports a discount when the old price is higher", () => {
    expect(discountPct(750, 1000)).toBe(25);
    expect(discountPct(1000, 1000)).toBe(0);
    expect(discountPct(1000, 900)).toBe(0);
    expect(discountPct(1000)).toBe(0);
  });

  it("makes clean slugs", () => {
    expect(slugify("  Rose & Honey Serum! ")).toBe("rose-honey-serum");
  });

  it("joins only the class names that are set", () => {
    expect(cx("a", false, null, undefined, "b")).toBe("a b");
  });
});
