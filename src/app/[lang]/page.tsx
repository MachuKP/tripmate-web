import { Landing } from "@/features/landing/Landing";
import { getTranslations } from "@/dictionaries";

export default async function LandingPage() {
  const { locale, dictionary } = await getTranslations();
  return <Landing locale={locale} dictionary={dictionary} />;
}
