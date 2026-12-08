import type { Category } from "@/types";

export async function analyzeItemDescription(description: string) {
  await new Promise((resolve) => setTimeout(resolve, 650));
  const text = description.toLowerCase();
  const category: Category = /cat|dog|pet|bird/.test(text)
    ? "Pets"
    : /card|id|passport|document/.test(text)
      ? "Documents"
      : /phone|earbud|laptop|camera|charger/.test(text)
        ? "Electronics"
        : /key|wallet|bag|watch|jewelry/.test(text)
          ? "Accessories"
          : "Other";
  return {
    category,
    keywords: text.split(/\s+/).filter((word) => word.length > 4).slice(0, 4),
    confidence: category === "Other" ? 64 : 91,
  };
}

export async function analyzeImageSimulation(fileName: string) {
  await new Promise((resolve) => setTimeout(resolve, 850));
  const text = fileName.toLowerCase();
  const category: Category = /pet|cat|dog/.test(text)
    ? "Pets"
    : /id|card|paper/.test(text)
      ? "Documents"
      : /phone|earbud|device/.test(text)
        ? "Electronics"
        : "Accessories";
  return {
    category,
    color: /blue/.test(text) ? "Blue" : /black/.test(text) ? "Black" : /silver/.test(text) ? "Silver" : "Neutral",
    confidence: 88,
    note: "Image processing is simulated in this demo. No image is uploaded to a server.",
  };
}
