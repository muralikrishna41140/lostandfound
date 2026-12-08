import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return <main className="grid min-h-screen place-items-center p-6"><div className="text-center"><p className="eyebrow">NOT ON THE BOARD</p><h1 className="text-3xl font-semibold text-forest-900">We couldn’t find that page.</h1><p className="my-3 text-sm text-slate-500">Try browsing current reports or head back home.</p><Button asChild><Link href="/">Back to FindIt</Link></Button></div></main>;
}
