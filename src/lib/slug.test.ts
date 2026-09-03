import { describe, expect, it } from "vitest";
import { slugify, uniqueSlug } from "@/lib/slug";

describe("slugify", () => {
  it("makes a url slug", () => {
    expect(slugify("New Hotel Room")).toBe("new-hotel-room");
  });

  it("avoids collisions", () => {
    expect(uniqueSlug("Stay", ["stay"])).toBe("stay-2");
  });
});
