import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { proxy } from "@/proxy";

describe("canonical domain redirect", () => {
  it("permanently redirects the legacy hostname and preserves the URL", () => {
    const request = new NextRequest(
      "https://human-required-blog.ninomiya.run/posts/machines-write-humans-read?source=legacy",
    );

    const response = proxy(request);

    expect(response.status).toBe(308);
    expect(response.headers.get("location")).toBe(
      "https://human-required-blog.2-38.com/posts/machines-write-humans-read?source=legacy",
    );
  });

  it("does not redirect the canonical hostname", () => {
    const request = new NextRequest("https://human-required-blog.2-38.com/");

    const response = proxy(request);

    expect(response.status).toBe(200);
    expect(response.headers.get("location")).toBeNull();
  });
});