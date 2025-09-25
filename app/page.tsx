"use client";
import { useState } from "react";
import type { SearchResponse, Recipe } from "@/types/shared";

export default function Home() {
  const [ingredients, setIngredients] = useState("");
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [state, setState] = useState<"idle" | "loading" | "error" | "ready">("idle");

  const searchRecipes = async () => {
    setState("loading");
    try {
      const res = await fetch("/api/recipes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ingredients: ingredients.split(",").map(i => i.trim()) }),
      });
      const data: SearchResponse = await res.json();
      setRecipes(data.recipes);
      setState("ready");
    } catch (err) {
      console.error(err);
      setState("error");
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">AI Recipe Generator</h1>

      <input
        type="text"
        placeholder="Skriv ingredienser, separera med komma"
        value={ingredients}
        onChange={(e) => setIngredients(e.target.value)}
        className="border p-2 rounded w-full mb-4"
      />

      <button onClick={searchRecipes} className="bg-blue-500 text-white px-4 py-2 rounded">
        Hämta recept
      </button>

      {state === "loading" && <p>Laddar...</p>}
      {state === "error" && <p>Ett fel uppstod.</p>}

      {state === "ready" && (
        <ul className="mt-4 space-y-4">
          {recipes.map((r) => (
            <li key={r.id} className="border p-4 rounded">
              <h2 className="font-semibold">{r.title}</h2>
              <p>Tid: {r.totalTime} min</p>
              <ol className="list-decimal ml-5">
                {r.steps.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ol>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
