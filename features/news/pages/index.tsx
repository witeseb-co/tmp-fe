"use client";

import { Flex, Link, SimpleGrid } from "@chakra-ui/react";
// import { personnels } from "../constants";
import Image from "next/image";
import { newsInfo } from "../constants";
import NextLink from "next/link";
import { Card, HeadingUnderline } from "@/components";

// type PersonnelGroup = keyof typeof personnels;

const Page = ({
  params,
}: {
  params: { newsType: "press-release" | "event" };
}) => {
  const currentNews = newsInfo[params.newsType];

  return (
    <>
      <SimpleGrid
        columns={3}
        gap={8}
        alignItems={"center"}
        justifyContent="center"
      >
        {/* {news[params.newsType]?.map((new) => {
            return (
              <Link
                href={`/news/press-release/${new?.slug}`}
                key={new?.description}
                as={NextLink}
              >
                <Card
                  py={6}
                  {...new}
                  _hover={{ boxShadow: "lg" }}
                  transition="all 300ms ease"
                  alt={`news ${new.description}`}
                />
              </Link>
            );
          })} */}

        {currentNews?.map((news) => {
          return (
            <Link
              href={`/news/${params.newsType}/${news?.slug}`}
              key={news.description}
              as={NextLink}
            >
              <Card
                py={6}
                image={news?.image}
                heading={news?.heading as unknown as string}
                description={news?.description as unknown as string}
                _hover={{ boxShadow: "lg" }}
                transition="all 300ms ease"
                ratio={1076 / 1522}
                alt={`news ${news.description}`}
              />
            </Link>
          );
        })}

        {/* {groupsInfo?.map((info) => {
          return (
            <AspectRatio
              key={info}
              h={"500px"}
              w="400px"
              maxW="100%"
              ratio={1076 / 1522}
              boxShadow="dark-lg"
              rounded="md"
              overflow="hidden"
            >
              <Image
                src={`/images/personnel-info/subject-group/${params?.group}/${info}`}
                alt={`บุคคลากร ${params?.group}`}
                fill
                style={{ objectFit: "cover" }}
              />
            </AspectRatio>
          );
        })} */}
      </SimpleGrid>
    </>
  );
};

export default Page;
