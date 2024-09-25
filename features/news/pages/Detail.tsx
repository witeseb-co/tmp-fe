"use client";

import Image from "next/image";
import { newsInfo } from "../constants";
import { Card, HeadingUnderline } from "@/components";
import { Flex, Box } from "@chakra-ui/react";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink } from "@chakra-ui/react";
import NextLink from "next/link";

const Page = ({
  params,
}: {
  params: { newsType: "press-release" | "event"; slug: string };
}) => {
  const news = newsInfo[params.newsType]?.find(
    (item) => item?.slug === params?.slug
  );

  return (
    <>
      <HeadingUnderline
        as="h2"
        textAlign="center"
        fontWeight="normal"
        marginX="auto"
      >
        {news?.heading}
      </HeadingUnderline>

      <Breadcrumb marginTop={8} color="gray.600" fontSize="small">
        <BreadcrumbItem fontWeight="bold">
          <BreadcrumbLink href="/" as={NextLink} isTruncated>
            หน้าหลัก
          </BreadcrumbLink>
        </BreadcrumbItem>

        <BreadcrumbItem fontWeight="bold">
          <BreadcrumbLink
            href={`/news/${params.newsType}`}
            as={NextLink}
            isTruncated
          >
            {params.newsType === "press-release"
              ? "ข่าวประชาสัมพันธ์"
              : "ข่าวกิจกรรม"}
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem isCurrentPage>
          <BreadcrumbLink
            href="#"
            isCurrentPage
            maxWidth={"100%"}
            noOfLines={1}
          >
            {news?.heading}
          </BreadcrumbLink>
        </BreadcrumbItem>
      </Breadcrumb>

      <Flex marginTop={12} alignItems="center" justifyContent="center">
        <Box rounded="md" overflow="hidden" boxShadow="dark-lg">
          <Image
            src={news?.image as any}
            alt="แผนผังโรงเรียน"
            quality={99}
            priority
          />
        </Box>
      </Flex>
    </>
  );
};

export default Page;
