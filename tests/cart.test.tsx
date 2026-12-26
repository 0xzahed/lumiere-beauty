import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { products } from "@/data/products";
import { StoreProvider, useStore } from "@/lib/store";

const [first, second] = products;
const setup = () => renderHook(() => useStore(), { wrapper: StoreProvider });

beforeEach(() => localStorage.clear());
afterEach(cleanup);

describe("cart", () => {
  it("adds up quantities and the subtotal", () => {
    const { result } = setup();
    act(() => result.current.addToCart(first));
    act(() => result.current.addToCart(first, 2));
    act(() => result.current.addToCart(second));
    expect(result.current.cart).toHaveLength(2);
    expect(result.current.cartCount).toBe(4);
    expect(result.current.subtotal).toBe(first.price * 3 + second.price);
  });

  it("removes a product when its quantity reaches zero", () => {
    const { result } = setup();
    act(() => result.current.addToCart(first));
    act(() => result.current.updateQty(first.id, 0));
    expect(result.current.cart).toEqual([]);
  });

  it("restores the cart from storage and skips unknown products", () => {
    localStorage.setItem("lumiere-cart", JSON.stringify([{ id: first.id, qty: 2 }, { id: "gone", qty: 5 }]));
    const { result } = setup();
    expect(result.current.cartCount).toBe(2);
  });

  it("toggles the wishlist", () => {
    const { result } = setup();
    const before = result.current.wishlist.includes(first.id);
    act(() => result.current.toggleWishlist(first.id));
    expect(result.current.wishlist.includes(first.id)).toBe(!before);
  });
});
