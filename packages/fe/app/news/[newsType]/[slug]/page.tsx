import NewsDetail from "@/features/news/pages/Detail";
import { getArticle, type NewsCategory } from "@/libs/strapi";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "โรงเรียนท่ามะกาปุญสิริวิทยา",
};

const Page = async ({
  params,
}: {
  params: { newsType: NewsCategory; slug: string };
}) => {
  const item = await getArticle(params.newsType, params.slug);
  if (!item) notFound();
  return <NewsDetail newsType={params.newsType} item={item} />;
};

export default Page;
