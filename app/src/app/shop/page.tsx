import { getLocale, getMessages } from "@/lib/i18n";
import ShopGeneratedRoom from "./shop-generated-room";

export default async function ShopPage() {
  const t = getMessages(await getLocale());
  return <ShopGeneratedRoom strings={t.shop} />;
}
