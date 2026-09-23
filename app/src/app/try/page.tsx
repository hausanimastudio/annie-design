import { getLocale, getMessages } from "@/lib/i18n";
import { STYLES } from "@/lib/styles";
import TryForm from "./try-form";

export default async function TryPage() {
  const locale = await getLocale();
  const t = getMessages(locale);
  const styles = STYLES.map((s) => ({ id: s.id, name: t.try.styles[s.id] }));
  return (
    <section className="py-12 max-w-2xl">
      <h1 className="font-display text-3xl font-semibold text-ink mb-8">{t.try.title}</h1>
      <TryForm strings={t.try} styles={styles} />
    </section>
  );
}
