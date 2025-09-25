// types/shared.ts
export type Recipe = {
  id: string;
  title: string;
  steps: string[];
  totalTime: number;
};

export type SearchResponse = {
  recipes: Recipe[];
};
