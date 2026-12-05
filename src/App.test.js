import React from "react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";
import { cartReducer, initialState } from "./state/CartProvider";
const h = React.createElement;
const product = {
  _id: "p1",
  description: "Ocean print",
  price: 12.5,
  likes: 10,
  urls: { small: "/small.jpg", regular: "/large.jpg" },
  user: { first_name: "Artist" },
  tags: [{ title: "ocean" }],
};
let submitted;
function response(data, status = 200) {
  return Promise.resolve({
    ok: status >= 200 && status < 300,
    status,
    json: async () => data,
  });
}
function mount(route = "/") {
  return render(h(MemoryRouter, { initialEntries: [route] }, h(App)));
}
beforeEach(() => {
  submitted = null;
  vi.stubGlobal(
    "fetch",
    vi.fn((url, options = {}) => {
      if (url.includes("/products/")) return response(product);
      if (url.includes("/products?")) return response([product]);
      if (options.method === "POST") {
        submitted = JSON.parse(options.body);
        return response({ _id: "o1", ...submitted });
      }
      return response(submitted ? [{ _id: "o1", ...submitted }] : []);
    })
  );
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});
test("quantity update replaces the old quantity and rejects invalid quantities", () => {
  let state = cartReducer(initialState, { type: "ADD_ITEM", payload: product });
  state = cartReducer(state, { type: "ADD_ITEM", payload: product });
  expect(state.itemsById.p1.quantity).toBe(2);
  state = cartReducer(state, {
    type: "UPDATE_ITEM_QUANTITY",
    payload: { id: "p1", quantity: 5 },
  });
  expect(state.itemsById.p1.quantity).toBe(5);
  for (const quantity of [0, -1, 1.5, NaN])
    expect(
      cartReducer(state, {
        type: "UPDATE_ITEM_QUANTITY",
        payload: { id: "p1", quantity },
      })
    ).toBe(state);
  state = cartReducer(state, { type: "REMOVE_ITEM", payload: product });
  expect(state.allItems).toEqual([]);
});
test("fetches products through the API and loads a detail by ID", async () => {
  mount();
  expect(screen.getByRole("status").textContent).toContain("Loading products");
  fireEvent.click(await screen.findByRole("link", { name: /Ocean print/ }));
  expect(
    await screen.findByRole("button", { name: "Add to Cart" })
  ).toBeTruthy();
  expect(fetch.mock.calls.some(([url]) => url.endsWith("/products/p1"))).toBe(
    true
  );
});
test("uses server pagination and resets offset for tag searches", async () => {
  fetch.mockImplementation((url) => {
    const query = new URLSearchParams(url.split("?")[1]);
    const offset = Number(query.get("offset"));
    return response(
      Array.from({ length: offset ? 1 : 11 }, (_, i) => ({
        ...product,
        _id: "p" + (offset + i),
      }))
    );
  });
  mount();
  await screen.findAllByRole("link", { name: /Ocean print/ });
  fireEvent.click(screen.getByRole("button", { name: "Next" }));
  await waitFor(() =>
    expect(fetch.mock.calls.some(([url]) => url.includes("offset=10"))).toBe(
      true
    )
  );
  await waitFor(() =>
    expect(screen.getByRole("button", { name: "Next" }).disabled).toBe(true)
  );
  fireEvent.change(screen.getByRole("searchbox"), {
    target: { value: "OCEAN" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Search" }));
  await waitFor(() =>
    expect(
      fetch.mock.calls.some(
        ([url]) => url.includes("offset=0") && url.includes("tag=ocean")
      )
    ).toBe(true)
  );
});
test("updates header count, quantities and cart total and removes products", async () => {
  mount("/product/p1");
  const add = await screen.findByRole("button", { name: "Add to Cart" });
  fireEvent.click(add);
  fireEvent.click(add);
  fireEvent.click(screen.getByRole("link", { name: "Cart (2)" }));
  expect(screen.getByText("Total: $25.00")).toBeTruthy();
  fireEvent.click(
    screen.getByRole("button", { name: "Increase quantity of p1" })
  );
  expect(screen.getByText("Total: $37.50")).toBeTruthy();
  fireEvent.click(
    screen.getByRole("button", { name: "Decrease quantity of p1" })
  );
  expect(screen.getByText("Total: $25.00")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Remove" }));
  expect(screen.getByText(/Your cart is empty/)).toBeTruthy();
  expect(screen.queryByRole("button", { name: "Purchase" })).toBeNull();
});
test("POSTs all quantities, clears cart only on success and displays the order", async () => {
  mount("/product/p1");
  const add = await screen.findByRole("button", { name: "Add to Cart" });
  fireEvent.click(add);
  fireEvent.click(add);
  fireEvent.click(screen.getByRole("link", { name: "Cart (2)" }));
  fireEvent.change(screen.getByLabelText("Email address"), {
    target: { value: "student@example.com" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Purchase" }));
  expect(await screen.findByText("Order created: o1")).toBeTruthy();
  expect(submitted.products).toEqual(["p1", "p1"]);
  expect(
    await screen.findByRole("cell", { name: "student@example.com" })
  ).toBeTruthy();
  expect(screen.getByRole("link", { name: "Cart (0)" })).toBeTruthy();
});
test("retains cart and displays an error for a failed checkout", async () => {
  const original = fetch.getMockImplementation();
  fetch.mockImplementation((url, options) =>
    options?.method === "POST"
      ? response({ error: "Database unavailable" }, 503)
      : original(url, options)
  );
  mount("/product/p1");
  fireEvent.click(await screen.findByRole("button", { name: "Add to Cart" }));
  fireEvent.click(screen.getByRole("link", { name: "Cart (1)" }));
  fireEvent.change(screen.getByLabelText("Email address"), {
    target: { value: "student@example.com" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Purchase" }));
  expect((await screen.findByRole("alert")).textContent).toContain(
    "Database unavailable"
  );
  expect(screen.getByText("Total: $12.50")).toBeTruthy();
  expect(screen.getByRole("link", { name: "Cart (1)" })).toBeTruthy();
});
test("handles product request errors and retries", async () => {
  fetch.mockResolvedValueOnce({
    ok: false,
    status: 500,
    json: async () => ({ error: "Try again" }),
  });
  mount();
  expect((await screen.findByRole("alert")).textContent).toContain("Try again");
  fireEvent.click(screen.getByRole("button", { name: "Retry" }));
  expect(await screen.findByRole("link", { name: /Ocean print/ })).toBeTruthy();
});
test("shows missing product errors and empty orders", async () => {
  fetch.mockImplementation((url) =>
    url.includes("/products/")
      ? response({ error: "Not Found" }, 404)
      : response([])
  );
  mount("/product/missing");
  expect(
    await screen.findByRole("heading", { name: "Could not load product" })
  ).toBeTruthy();
  cleanup();
  mount("/orders");
  expect(await screen.findByText("No orders yet.")).toBeTruthy();
});
test("renders populated order products and quantities", async () => {
  fetch.mockImplementation(() =>
    response([
      {
        _id: "o1",
        buyerEmail: "buyer@example.com",
        products: [product, product],
        status: "PENDING",
      },
    ])
  );
  mount("/orders");
  expect(
    await screen.findByRole("cell", { name: "Ocean print × 2" })
  ).toBeTruthy();
});
