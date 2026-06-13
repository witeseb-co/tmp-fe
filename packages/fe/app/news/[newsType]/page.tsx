import NewsList from "@/features/news/pages";
import { getArticles, type NewsCategory } from "@/libs/strapi";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "โรงเรียนท่ามะกาปุญสิริวิทยา",
};

const Page = async ({
  params,
}: {
  params: { newsType: NewsCategory };
}) => {
  const items = await getArticles(params.newsType);
  return <NewsList newsType={params.newsType} items={items} />;
};

export default Page;
