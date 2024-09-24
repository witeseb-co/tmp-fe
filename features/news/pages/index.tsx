"use client";

import { Link, SimpleGrid } from "@chakra-ui/react";
import Image from "next/image";
import { newsInfo } from "../constants";
import NextLink from "next/link";
import { Card, HeadingUnderline } from "@/components";
import { navbarLinks } from "@/components/Layout/constants";
import { usePathname } from "next/navigation";

const Page = ({
  params,
}: {
  params: { newsType: "press-release" | "event" };
}) => {
  const pathname = usePathname();
  const currentSubMenuInfo = navbarLinks
    ?.find((menu) => menu.slug === "news")
    ?.subMenus?.find((item) => item?.link === pathname);
  const newsList = newsInfo[params.newsType];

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
        {newsList?.map((news) => {
          return (
            <Link
              href={`/news/${params.newsType}/${news?.slug}`}
              key={news.description}
              as={NextLink}
            >
              <Card
                key={news.description}
                py={6}
                image={news?.image}
                heading={news?.heading as unknown as string}
                description={news?.description as unknown as string}
                _hover={{ boxShadow: "lg" }}
                transition="all 300ms ease"
                ratio={params.newsType === "event" ? 1076 / 1522 : 1748 / 1240}
                alt={`news ${news.description}`}
              />
            </Link>
          );
        })}
      </SimpleGrid>
    </>
  );
};

export default Page;
