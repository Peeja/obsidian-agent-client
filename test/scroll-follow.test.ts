import { describe, expect, it } from "vitest";
import { shouldFollow } from "../src/utils/scroll-follow";

const at = (top: number, height = 2000, client = 500) => ({
	top,
	height,
	client,
});

describe("shouldFollow", () => {
	it("starts following near the bottom", () => {
		expect(shouldFollow(false, null, at(1500), false)).toBe(true);
		expect(shouldFollow(false, at(1400), at(1480), false)).toBe(true);
	});

	it("stops following when the scrollbar is dragged up, even a few pixels from the bottom", () => {
		expect(shouldFollow(true, at(1500), at(1496), true)).toBe(false);
	});

	it("keeps following when the position falls without the user (the input box shrank, an item re-measured)", () => {
		// The view grew by 60px after a send, so the browser lowered scrollTop.
		expect(shouldFollow(true, at(1500), at(1440, 2000, 560), false)).toBe(
			true,
		);
		// An item above shrank while the reply below grew.
		expect(shouldFollow(true, at(1500), at(1400, 2100), false)).toBe(true);
	});

	it("doesn't start following far from the bottom, and picks up again on scrolling back down", () => {
		expect(shouldFollow(false, at(800), at(900), false)).toBe(false);
		expect(shouldFollow(false, at(1450), at(1490), false)).toBe(true);
	});
});
