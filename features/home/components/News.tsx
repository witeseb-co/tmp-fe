import {
  Container,
  Box,
  SimpleGrid,
  useBreakpointValue,
  Button,
  Icon,
  Link,
  Grid,
} from "@chakra-ui/react";
import { Card, HeadingUnderline } from "@/components";
import { pressReleases, events } from "@/features/news/constants";
import { Slider } from "@/components";
import { FaArrowRight } from "react-icons/fa6";
import NextLink from "next/link";
import { useIsLessThanTablet } from "@/libs/hooks";

export const PressReleaseNews = () => {
  const slidesToShow = useBreakpointValue(
    { base: 1, md: 2, lg: 4 },
    { ssr: true }
  ) as number;
  const isLessThanTablet = useIsLessThanTablet();
  const settings = {
    dots: true,
    infinite: (pressReleases?.length || 0) > slidesToShow,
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

      <Slider settings={settings} slideGap={"8px"} marginTop={8}>
        {pressReleases?.map((pressReleases) => {
          return (
            <Link
              href={`/news/press-release/${pressReleases?.slug}`}
              key={pressReleases.description}
              as={NextLink}
              alignSelf="center"
            >
              <Card
                py={6}
                image={pressReleases?.image}
                heading={pressReleases?.heading as unknown as string}
                description={pressReleases?.description as unknown as string}
                _hover={{ boxShadow: "lg" }}
                transition="all 300ms ease"
                ratio={1748 / 1240}
                alt={`news ${pressReleases.description}`}
              />
            </Link>
          );
        })}
      </Slider>
    </Container>
  );
};

export const EventNews = () => {
  const isLessThanTablet = useIsLessThanTablet();
  const slidesToShow = useBreakpointValue(
    { base: 1, md: 2, lg: 4 },
    { ssr: true }
  ) as number;

  const settings = {
    dots: true,
    infinite: (pressReleases?.length || 0) > slidesToShow,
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

        <Slider settings={settings} slideGap={"8px"} marginTop={8}>
          {events?.map((pressReleases) => {
            return (
              <Link
                href={`/news/press-release/${pressReleases?.slug}`}
                key={pressReleases.description}
                as={NextLink}
                alignSelf="center"
              >
                <Card
                  py={6}
                  image={pressReleases?.image}
                  heading={pressReleases?.heading as unknown as string}
                  description={pressReleases?.description as unknown as string}
                  _hover={{ boxShadow: "lg" }}
                  transition="all 300ms ease"
                  ratio={1076 / 1522}
                  alt={`news ${pressReleases.description}`}
                />
              </Link>
            );
          })}
        </Slider>
      </Container>
    </Box>
  );
};
