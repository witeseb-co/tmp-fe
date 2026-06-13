import HomePage from "@/features/home/pages";
import { getArticles } from "@/libs/strapi";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "โรงเรียนท่ามะกาปุญสิริวิทยา",
};

// Render at request time so the production build never depends on the Strapi
// backend being reachable during the FE build step.
export const dynamic = "force-dynamic";

const Page = async () => {
  const [events, pressReleases] = await Promise.all([
    getArticles("event"),
    getArticles("press-release"),
  ]);
  return <HomePage events={events} pressReleases={pressReleases} />;
};

export default Page;
