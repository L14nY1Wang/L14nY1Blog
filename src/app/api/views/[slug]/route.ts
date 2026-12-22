import { NextResponse } from "next/server";
import { getAllSlugs } from "@/lib/content/posts";
import { getPostViews, incrementPostViews } from "@/lib/redis";

const SLUG_PATTERN = /^[a-z0-9][a-z0-9-_]{0,120}$/i;

interface RouteContext {
  params: Promise<{ slug: string }>;
}

function jsonResponse(body: unknown, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function GET(_req: Request, context: RouteContext) {
  const { slug } = await context.params;
  if (!SLUG_PATTERN.test(slug)) {
    return jsonResponse({ error: "Invalid slug" }, 400);
  }
  return jsonResponse(await getPostViews(slug));
}

export async function POST(_req: Request, context: RouteContext) {
  const { slug } = await context.params;
  if (!SLUG_PATTERN.test(slug)) {
    return jsonResponse({ error: "Invalid slug" }, 400);
  }
  if (!getAllSlugs().includes(slug)) {
    return jsonResponse({ error: "Not found" }, 404);
  }
  return jsonResponse(await incrementPostViews(slug));
}
