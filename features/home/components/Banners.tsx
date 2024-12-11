import {
  Box,
  Grid,
  Link,
  AspectRatio,
  useBreakpointValue,
} from "@chakra-ui/react";
import { Slider } from "@/components";
import Image from "next/image";
import Banner1 from "@/public/images/home/banner-1.jpg";
import Banner2 from "@/public/images/home/banner-2.jpg";
import Banner3 from "@/public/images/home/banner-3.jpg";
import Banner4 from "@/public/images/home/banner-4.jpg";
import Banner5 from "@/public/images/home/banner-5.jpg";
import Banner6 from "@/public/images/home/banner-6.jpg";
import Director from "@/public/images/personnel-info/subject-group/director/1.jpg";
import SecondWelcome1 from "@/public/images/home/second-banner/welcome-1.jpg";
import SecondWelcome2 from "@/public/images/home/second-banner/welcome-2.jpg";
import SecondWelcome3 from "@/public/images/home/second-banner/welcome-3.jpg";

export const FirstBanner = () => {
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
          <AspectRatio
            ratio={600 / 400}
            height={450}
            borderRadius="md"
            overflow="hidden"
          >
            <Image
              src={Banner1}
              alt="hero banner 1"
              fill
              style={{ objectFit: "cover" }}
              sizes="800px"
              priority
              quality={99}
            />
          </AspectRatio>
          <AspectRatio
            ratio={600 / 400}
            height={450}
            borderRadius="md"
            overflow="hidden"
          >
            <Image
              fill
              style={{ objectFit: "cover" }}
              src={Banner2}
              alt="hero banner 2"
              sizes="800px"
              quality={99}
            />
          </AspectRatio>
          <AspectRatio
            ratio={600 / 400}
            height={450}
            borderRadius="md"
            overflow="hidden"
          >
            <Image
              fill
              style={{ objectFit: "cover" }}
              src={Banner3}
              alt="hero banner 3"
              sizes="800px"
              quality={99}
            />
          </AspectRatio>
          <AspectRatio
            ratio={600 / 400}
            height={450}
            borderRadius="md"
            overflow="hidden"
          >
            <Image
              fill
              style={{ objectFit: "cover" }}
              src={Banner4}
              alt="hero banner 4"
              sizes="800px"
              quality={99}
            />
          </AspectRatio>
          <AspectRatio
            ratio={600 / 400}
            height={450}
            borderRadius="md"
            overflow="hidden"
          >
            <Image
              fill
              style={{ objectFit: "cover" }}
              src={Banner5}
              alt="hero banner 5"
              sizes="800px"
              quality={99}
            />
          </AspectRatio>
          <AspectRatio
            ratio={600 / 400}
            height={450}
            borderRadius="md"
            overflow="hidden"
          >
            <Image
              fill
              style={{ objectFit: "cover" }}
              src={Banner6}
              alt="hero banner 6"
              sizes="800px"
              quality={99}
            />
          </AspectRatio>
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
