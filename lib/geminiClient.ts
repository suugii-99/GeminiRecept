export async function generateRecipe(ingredients: string[]) {
  const prompt = `Skapa 5 recept med dessa ingredienser: ${ingredients.join(", ")}. Inkludera titel, steg och total tid.`;

  const response = await fetch("https://generativ-ai.googleapis.com/v1beta2/models/text-bison-001:generate", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.GEMINI_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ prompt }),
  });

  if (!response.ok) throw new Error(`Gemini AI fel: ${response.status}`);

  const data = await response.json();

  return data.recipes.map((r: any, i: number) => ({
    id: String(i + 1),
    title: r.title,
    steps: r.steps,
    totalTime: r.totalTime,
  }));
}
