"use client";

import Image from "next/image";
import { HeadingUnderline } from "@/components";
import { Flex, Box } from "@chakra-ui/react";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink } from "@chakra-ui/react";
import NextLink from "next/link";
import type { NewsCategory, NewsItem } from "@/libs/strapi";

const NewsDetail = ({
  newsType,
  item,
}: {
  newsType: NewsCategory;
  item: NewsItem;
}) => {
  return (
    <>
      <HeadingUnderline
        as="h2"
        textAlign="center"
        fontWeight="normal"
        marginX="auto"
      >
        {item?.heading}
      </HeadingUnderline>

      <Breadcrumb marginTop={8} color="gray.600" fontSize="small">
        <BreadcrumbItem fontWeight="bold">
          <BreadcrumbLink href="/" as={NextLink} isTruncated>
            หน้าหลัก
          </BreadcrumbLink>
        </BreadcrumbItem>

        <BreadcrumbItem fontWeight="bold">
          <BreadcrumbLink
            href={`/news/${newsType}`}
            as={NextLink}
            isTruncated
          >
            {newsType === "press-release"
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
            {item?.heading}
          </BreadcrumbLink>
        </BreadcrumbItem>
      </Breadcrumb>

      <Flex marginTop={12} alignItems="center" justifyContent="center">
        {item?.image && (
          <Box rounded="md" overflow="hidden" boxShadow="dark-lg">
            <Image
              src={item.image.url}
              width={item.image.width}
              height={item.image.height}
              alt={item?.heading}
              quality={99}
              priority
              style={{ width: "100%", height: "auto" }}
            />
          </Box>
        )}
      </Flex>
    </>
  );
};

export default NewsDetail;
