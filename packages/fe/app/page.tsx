import HomePage from "@/features/home/pages";
import { getArticles, getHeroBanners, getPopup } from "@/libs/strapi";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "โรงเรียนท่ามะกาปุญสิริวิทยา",
};

// Render at request time so the production build never depends on the Strapi
// backend being reachable during the FE build step.
export const dynamic = "force-dynamic";

const Page = async () => {
  const [events, pressReleases, heroBanners, popup] = await Promise.all([
    getArticles("event"),
    getArticles("press-release"),
    getHeroBanners(),
    getPopup(),
  ]);
  return (
    <HomePage
      events={events}
      pressReleases={pressReleases}
      heroBanners={heroBanners}
      popup={popup}
    />
  );
};

export default Page;
