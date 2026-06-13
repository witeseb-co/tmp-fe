"use client";

import { Link, SimpleGrid } from "@chakra-ui/react";
import NextLink from "next/link";
import { Card, HeadingUnderline } from "@/components";
import { navbarLinks } from "@/components/Layout/constants";
import { usePathname } from "next/navigation";
import type { NewsCategory, NewsItem } from "@/libs/strapi";

const NewsList = ({
  newsType,
  items,
}: {
  newsType: NewsCategory;
  items: NewsItem[];
}) => {
  const pathname = usePathname();
  const currentSubMenuInfo = navbarLinks
    ?.find((menu) => menu.slug === "news")
    ?.subMenus?.find((item) => item?.link === pathname);

  return (
    <>
      <HeadingUnderline
        as="h2"
        textAlign="center"
        fontWeight="normal"
        marginX="auto"
        marginBottom={12}
      >
        {currentSubMenuInfo?.label}
      </HeadingUnderline>
      <SimpleGrid
        columns={{ base: 1, md: 2, lg: 3 }}
        gap={8}
        alignItems={"center"}
        justifyContent="center"
      >
        {items?.map((news) => {
          return (
            <Link
              href={`/news/${newsType}/${news?.slug}`}
              key={news.slug}
              as={NextLink}
            >
              <Card
                py={6}
                image={news?.image?.url ?? ""}
                heading={news?.heading}
                description={news?.description ?? undefined}
                _hover={{ boxShadow: "lg" }}
                transition="all 300ms ease"
                ratio={newsType === "event" ? 1076 / 1522 : 1748 / 1240}
                alt={`news ${news.slug}`}
              />
            </Link>
          );
        })}
      </SimpleGrid>
    </>
  );
};

export default NewsList;
