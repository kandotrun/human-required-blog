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

  it("uses forwarded host information behind the Cloudflare Tunnel", () => {
    const request = new NextRequest("http://127.0.0.1:3000/posts/machines-write-humans-read?source=tunnel", {
      headers: {
        host: "127.0.0.1:3000",
        "x-forwarded-host": "human-required-blog.ninomiya.run",
        "x-forwarded-proto": "https",
      },
    });

    const response = proxy(request);

    expect(response.status).toBe(308);
    expect(response.headers.get("location")).toBe(
      "https://human-required-blog.2-38.com/posts/machines-write-humans-read?source=tunnel",
    );
  });

  it("does not redirect the canonical hostname", () => {
    const request = new NextRequest("https://human-required-blog.2-38.com/");

    const response = proxy(request);

    expect(response.status).toBe(200);
    expect(response.headers.get("location")).toBeNull();
  });
});