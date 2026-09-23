import { getLocale, getMessages } from "@/lib/i18n";
import ShopTheRoom from "./shop-the-room";

export default async function DemoPage() {
  const t = getMessages(await getLocale());
  return <ShopTheRoom strings={t.demo} />;
}
