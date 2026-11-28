import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";
import { portfolioData } from "@/lib/portfolio-data";

export const dynamic = "force-dynamic";

/**
 * Checks whether the configured resume PDF exists under `public/`
 * without triggering a 404 network error in the browser console.
 */
export async function GET() {
  const relativePath = portfolioData.resume.filePath.replace(/^\/+/, "");
  const fullPath = path.join(process.cwd(), "public", relativePath);
  const available = fs.existsSync(fullPath);

  return NextResponse.json({ available });
}
