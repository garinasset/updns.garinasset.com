import { permanentRedirect } from "next/navigation";
import { getLocale } from "@/lib/i18n";

export default async function Product({ params }: { params: Promise<{ locale: string }> }) {
  const locale = getLocale((await params).locale);
  permanentRedirect(`/${locale}#capabilities`);
}
