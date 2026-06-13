"use client";

import {
  Container,
  Box,
  useBreakpointValue,
  Button,
  Icon,
  Link,
  Grid,
} from "@chakra-ui/react";
import { Card, HeadingUnderline } from "@/components";
import { Slider } from "@/components";
import { FaArrowRight } from "react-icons/fa6";
import NextLink from "next/link";
import { useIsLessThanTablet } from "@/libs/hooks";
import type { NewsItem } from "@/libs/strapi";

export const PressReleaseNews = ({ items }: { items: NewsItem[] }) => {
  const slidesToShow = useBreakpointValue(
    { base: 1, md: 2, lg: 4 },
    { ssr: true }
  ) as number;
  const isLessThanTablet = useIsLessThanTablet();
  const settings = {
    dots: true,
    infinite: (items?.length || 0) > slidesToShow,
    speed: 500,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 8000,
  };

  return (
    <Container
      maxWidth="container.xl"
      paddingY={{ base: 10, lg: 20 }}
      paddingX={{ base: 4, md: 6 }}
    >
      <Grid templateColumns="1fr auto 1fr">
        <HeadingUnderline
          as="h2"
          textAlign="center"
          fontWeight="normal"
          marginX="auto"
          gridColumn={2}
          width="max-content"
        >
          ข่าวประชาสัมพันธ์
        </HeadingUnderline>
        <Button
          as={Link}
          href="/news/press-release"
          variant="link"
          fontWeight="normal"
          alignItems="flex-end"
          alignSelf="flex-end"
          marginLeft="auto"
          color="brand.primary"
          textDecoration="underline"
          rightIcon={
            <Icon alignItems="flex-end" as={FaArrowRight} boxSize={4} />
          }
        >
          {!isLessThanTablet && "ดูเพิ่มเติม"}
        </Button>
      </Grid>

      <Slider
        settings={settings}
        slideGap={"8px"}
        marginTop={8}
        placeholderColumns={{ base: 1, md: 2, lg: 4 }}
      >
        {items?.map((news) => {
          return (
            <Link
              href={`/news/press-release/${news?.slug}`}
              key={news.slug}
              as={NextLink}
              alignSelf="center"
            >
              <Card
                py={6}
                image={news?.image?.url ?? ""}
                heading={news?.heading}
                description={news?.description ?? undefined}
                _hover={{ boxShadow: "lg" }}
                transition="all 300ms ease"
                ratio={1748 / 1240}
                alt={`news ${news.slug}`}
              />
            </Link>
          );
        })}
      </Slider>
    </Container>
  );
};

export const EventNews = ({ items }: { items: NewsItem[] }) => {
  const isLessThanTablet = useIsLessThanTablet();
  const slidesToShow = useBreakpointValue(
    { base: 1, md: 2, lg: 4 },
    { ssr: true }
  ) as number;

  const settings = {
    dots: true,
    infinite: (items?.length || 0) > slidesToShow,
    speed: 500,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 8000,
  };

  return (
    <Box>
      <Container
        maxWidth="container.xl"
        paddingY={{ base: 10, lg: 20 }}
        paddingX={{ base: 4, md: 6 }}
      >
        <Grid templateColumns="1fr auto 1fr">
          <HeadingUnderline
            as="h2"
            textAlign="center"
            fontWeight="normal"
            marginX="auto"
            gridColumn={2}
            width="max-content"
          >
            {"ข่าวกิจกรรมโรงเรียน"}
          </HeadingUnderline>
          <Button
            as={Link}
            href="/news/event"
            variant="link"
            fontWeight="normal"
            alignItems="flex-end"
            alignSelf="flex-end"
            marginLeft="auto"
            color="brand.primary"
            textDecoration="underline"
            rightIcon={
              <Icon alignItems="flex-end" as={FaArrowRight} boxSize={4} />
            }
          >
            {!isLessThanTablet && "ดูเพิ่มเติม"}
          </Button>
        </Grid>

        <Slider
          settings={settings}
          slideGap={"8px"}
          marginTop={8}
          placeholderColumns={{ base: 1, md: 2, lg: 4 }}
        >
          {items?.map((news) => {
            return (
              <Link
                href={`/news/event/${news?.slug}`}
                key={news.slug}
                as={NextLink}
                alignSelf="center"
              >
                <Card
                  py={6}
                  image={news?.image?.url ?? ""}
                  heading={news?.heading}
                  description={news?.description ?? undefined}
                  _hover={{ boxShadow: "lg" }}
                  transition="all 300ms ease"
                  ratio={1076 / 1522}
                  alt={`news ${news.slug}`}
                />
              </Link>
            );
          })}
        </Slider>
      </Container>
    </Box>
  );
};
