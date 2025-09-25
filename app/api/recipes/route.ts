import { NextResponse } from "next/server";
import { generateRecipe } from "@/lib/geminiClient";

export async function POST(req: Request) {
  try {
    const { ingredients } = await req.json();

    if (!ingredients || ingredients.length === 0) {
      return NextResponse.json({ error: "Inga ingredienser angivna." }, { status: 400 });
    }

    // Anropa Gemini AI
    const recipes = await generateRecipe(ingredients);

    return NextResponse.json({ recipes });
  } catch (err) {
    console.error("AI-anrop misslyckades:", err);
    return NextResponse.json({ error: "AI-anrop misslyckades" }, { status: 500 });
  }
}
