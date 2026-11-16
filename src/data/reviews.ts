export type Review = {
  name: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  source: "Google" | "Facebook" | "Direct";
  date?: string; // e.g. "2026-10"
};

// Real customer reviews only. Paste genuine reviews here (with the customer's
// permission, or use Google's own embed). Never invent or edit reviews.
export const REVIEWS: Review[] = [];
