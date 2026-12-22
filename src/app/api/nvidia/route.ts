import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const prompt = searchParams.get("prompt") || "Explain fintech and digital banking";

  const apiKey = process.env.NVIDIA_API_KEY || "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";

  try {
    const response = await fetch("https://api.nvidia.com/v1/chat/completions", {
      method: "POST",
        headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "nvidia/nemotron",
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 500,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.error || "Failed to get response from Nvidia" },
        { status: response.status }
      );
    }

    return NextResponse.json({ response: data.choices?.[0]?.message?.content });
  } catch (error) {
    console.error("Nvidia API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}