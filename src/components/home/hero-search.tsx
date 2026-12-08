"use client";

import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";

const categories = ["Electronics", "Pets", "Documents", "Accessories"];

export function HeroSearch() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push(`/explore${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ""}`);
  }

  return (
    <>
      <form className="hero-search" onSubmit={submit}>
        <Search aria-hidden="true" size={18} className="text-forest-500" />
        <label className="sr-only" htmlFor="hero-search">Search items and locations</label>
        <input id="hero-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Item, landmark or area" />
        <Button type="submit" className="h-[42px] rounded-lg">Search <span aria-hidden="true">→</span></Button>
      </form>
      <div className="hero-categories" aria-label="Popular categories">
        {categories.map((category) => (
          <Button
            key={category}
            onClick={() => router.push(`/explore?category=${encodeURIComponent(category)}`)}
            variant="secondary"
            size="sm"
            className="rounded-full"
          >
            {category}
          </Button>
        ))}
      </div>
    </>
  );
}
