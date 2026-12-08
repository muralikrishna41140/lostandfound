import { ItemDetailView } from "@/components/items/item-detail-view";
import { PublicHeader } from "@/components/layout/public-header";
import { SiteFooter } from "@/components/layout/site-footer";

export default async function ItemDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <>
      <PublicHeader />
      <ItemDetailView id={id} />
      <SiteFooter />
    </>
  );
}
