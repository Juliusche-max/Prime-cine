import Hero from "@/components/home/Hero";
import MovieRow from "@/components/home/MovieRow";
import FilmDivider from "@/components/ui/FilmDivider";
import { getHomeRows, getPublishedTitles, getRecommendedTitles, getCurrentProfile } from "@/lib/supabase/queries";
import type { Title } from "@/lib/types";

export default async function HomePage() {
  const [rows, titles, profile] = await Promise.all([
    getHomeRows(),
    getPublishedTitles(),
    getCurrentProfile(),
  ]);

  const heroTitles = [
    titles.find((t: Title) => t.isOriginal) ?? titles[0],
    ...titles.slice(1, 3),
  ].filter(Boolean) as Title[];

  const finalRows = [...rows];
  if (profile) {
    const recommended = await getRecommendedTitles(undefined, 10);
    if (recommended.length > 0) {
      finalRows.push({
        id: "recommended",
        title: "Recommandé pour vous",
        titles: recommended,
      });
    }
  }

  return (
    <div>
      <div className="mx-4 mb-8 mt-20 flex items-center justify-center gap-3 rounded-full border border-[#29446d] bg-[#071321]/90 px-4 py-3 text-center text-sm font-semibold text-[#9ec9ff] shadow-[0_0_24px_rgba(40,105,180,.12)] md:mx-10 md:mt-24 md:mb-10 md:py-4 md:text-lg">
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#19e83b] shadow-[0_0_14px_#19e83b]" />
        Suivez Prime Ciné sur les réseaux — restez informés
      </div>
      <Hero titles={heroTitles} />
      <FilmDivider />
      <div className="space-y-6 py-8 md:py-10">
        {finalRows.map((row) => (
          <MovieRow key={row.id} row={row} />
        ))}
      </div>
    </div>
  );
}
