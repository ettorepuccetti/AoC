import { parseRanges } from "./main";

const TOY_INPUT = `11-22,95-115,998-1012,1188511880-1188511890,222220-222224,
1698522-1698528,446443-446449,38593856-38593862,565653-565659,
824824821-824824827,2121212118-2121212124`;

describe("02", () => {
  it("parseRanges", () => {
    const ranges = parseRanges(TOY_INPUT);

    expect(ranges).toHaveLength(11);
    expect(ranges[0]).toEqual({ start: 11, end: 22 });
    expect(ranges[10]).toEqual({ start: 2121212118, end: 2121212124 });
  });
});
