import {
  Box,
  Grid,
  Link,
  AspectRatio,
  useBreakpointValue,
} from "@chakra-ui/react";
import { Slider } from "@/components";
import Image from "next/image";
import type { HeroBanner } from "@/libs/strapi";
import Director from "@/public/images/personnel-info/subject-group/director/1.jpg";
import SecondWelcome1 from "@/public/images/home/second-banner/welcome-1.jpg";
import SecondWelcome2 from "@/public/images/home/second-banner/welcome-2.jpg";
import SecondWelcome3 from "@/public/images/home/second-banner/welcome-3.jpg";

export const FirstBanner = ({ banners }: { banners: HeroBanner[] }) => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 8000,
    adaptiveHeight: false,
  };

  return (
    <Grid
      templateColumns={{
        base: "minmax(0, 1fr)",
        md: "minmax(0, 3fr) minmax(0, 1fr)",
      }}
      gap={{ base: 0, md: 2, lg: 4 }}
    >
      <Box width="100%" position={"relative"}>
        <Slider
          width="100%"
          settings={settings}
          arrowType="outline"
          paginationPosition="inner"
        >
          {banners.map((banner, i) => (
            <AspectRatio
              key={i}
              ratio={600 / 400}
              height={450}
              borderRadius="md"
              overflow="hidden"
            >
              {banner.image && (
                <Image
                  src={banner.image.url}
                  alt={banner.alt || `hero banner ${i + 1}`}
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="800px"
                  priority={i === 0}
                  quality={99}
                />
              )}
            </AspectRatio>
          ))}
        </Slider>
      </Box>

      <Link
        href="https://info.go.th/feedback/qr/94e5688a-55a2-49ec-add7-dc0a4e91003e"
        isExternal
        marginBottom={"16px"}
      >
        <AspectRatio
          ratio={1076 / 1522}
          height={450}
          borderRadius="md"
          overflow="hidden"
        >
          <Image
            src={Director}
            alt="ผู้อำนวยการ"
            style={{ objectFit: "cover" }}
          />
        </AspectRatio>
      </Link>
    </Grid>
  );
};

export const SecondBanner = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 8000,
  };
  return (
    <Box width="100%" position={"relative"}>
      <Slider
        width="100%"
        settings={settings}
        arrowType="outline"
        paginationPosition="inner"
      >
        <Link
          href="https://sites.google.com/view/pisatmpschool/home"
          isExternal
        >
          <AspectRatio ratio={1232 / 308} borderRadius="md" overflow="hidden">
            <Image
              fill
              style={{ objectFit: "cover" }}
              src={SecondWelcome1}
              alt="welcome banner"
              quality={99}
            />
          </AspectRatio>
        </Link>
        <Link
          href="https://sites.google.com/view/thamakapunsiriwittaya/"
          isExternal
        >
          <AspectRatio ratio={1232 / 308} borderRadius="md" overflow="hidden">
            <Image
              fill
              style={{ objectFit: "cover" }}
              src={SecondWelcome2}
              alt="welcome banner"
              quality={99}
            />
          </AspectRatio>
        </Link>
        <Link
          href="https://sites.google.com/view/tmpita?usp=sharing"
          isExternal
        >
          <AspectRatio ratio={1920 / 491} borderRadius="md" overflow="hidden">
            <Image
              fill
              style={{ objectFit: "cover" }}
              src={SecondWelcome3}
              alt="welcome banner"
              quality={99}
            />
          </AspectRatio>
        </Link>
      </Slider>
    </Box>
  );
};
