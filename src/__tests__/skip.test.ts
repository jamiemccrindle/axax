import { of, skip, toArray } from "../index";

test("skip drops exactly the requested number of values", async () => {
  expect(await toArray(skip(1)(of(1, 2, 3)))).toEqual([2, 3]);
});

test("skip keeps every value when the count is zero", async () => {
  expect(await toArray(skip(0)(of(1, 2, 3)))).toEqual([1, 2, 3]);
});

test("skip yields nothing when the count reaches the source length", async () => {
  expect(await toArray(skip(3)(of(1, 2, 3)))).toEqual([]);
});
