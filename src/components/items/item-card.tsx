import Link from "next/link";
import { MapPin } from "lucide-react";
import type { ItemReport } from "@/types";
import { ItemSymbol } from "@/components/items/item-symbol";
import { formatDate } from "@/lib/utils";

export function ItemCard({ item }: { item: ItemReport }) {
  return (
    <Link href={`/items/${item.id}`} className="report-card block no-underline">
      <div className={`report-visual ${item.color}`}>
        <span className="report-visual-icon"><ItemSymbol name={item.icon} size={29} /></span>
        <span className={`report-status ${item.kind}`}>{item.kind}</span>
      </div>
      <div className="report-card-body">
        <h3>{item.title}</h3>
        <p className="report-location"><MapPin size={12} />{item.location}</p>
        <div className="report-card-meta">
          <span>{item.category}</span><span>{formatDate(item.reportedAt)}</span>
        </div>
      </div>
    </Link>
  );
}
