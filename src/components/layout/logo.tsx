import Link from "next/link";
import { MapPin } from "lucide-react";

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="brand" aria-label="FindIt home">
      <span className="brand-mark"><MapPin aria-hidden="true" /></span>
      <span>FindIt<span className="brand-dot">.</span></span>
    </Link>
  );
}
