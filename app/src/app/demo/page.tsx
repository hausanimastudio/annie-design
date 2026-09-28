import { getLocale, getMessages } from "@/lib/i18n";
import ShopGeneratedRoom from "../shop/shop-generated-room";

export default async function DemoPage() {
  const t = getMessages(await getLocale());
  return <ShopGeneratedRoom strings={t.shop} />;
}
