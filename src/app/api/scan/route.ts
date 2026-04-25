import { NextResponse } from "next/server";
import { scanLead } from "@/lib/scanner";

export async function POST(request: Request) {
  try {
    const { url } = await request.json();

    if (!url) {
      return NextResponse.json({ error: "URL is required" }, { status: 400 });
    }

    // Call the scanner logic (currently mocked)
    const result = await scanLead(url);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Scan error:", error);
    return NextResponse.json(
      { error: "Failed to scan the target company" },
      { status: 500 }
    );
  }
}
