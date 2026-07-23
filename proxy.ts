import { type NextRequest, NextResponse } from "next/server";

const LEGACY_HOST = "human-required-blog.ninomiya.run";
const CANONICAL_HOST = "human-required-blog.2-38.com";

export function proxy(request: NextRequest) {
  if (request.nextUrl.hostname.toLowerCase() !== LEGACY_HOST) return NextResponse.next();

  const destination = request.nextUrl.clone();
  destination.protocol = "https:";
  destination.host = CANONICAL_HOST;
  return NextResponse.redirect(destination, 308);
}