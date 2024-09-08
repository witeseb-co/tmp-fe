import { Box, Grid, Link } from "@chakra-ui/react";
import { Slider } from "@/components";
import Image from "next/image";
import Banner1 from "@/public/images/home/banner-1.jpg";
import Poster from "@/public/images/home/poster-1.jpg";
import SecondWelcome1 from "@/public/images/home/second-banner/welcome-1.jpg";
import SecondWelcome2 from "@/public/images/home/second-banner/welcome-2.jpg";

export const FirstBanner = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 8000,
  };
  return (
    <Grid templateColumns="minmax(0, 3fr) minmax(0, 1fr)" gap={8}>
      <Box width="100%" position={"relative"}>
        <Slider
          width="100%"
          settings={settings}
          arrowType="outline"
          paginationPosition="inner"
        >
          <Image src={Banner1} alt="hero banner" />
          <Image src={Banner1} alt="hero banner" />
          <Image src={Banner1} alt="hero banner" />
          <Image src={Banner1} alt="hero banner" />
          <Image src={Banner1} alt="hero banner" />
          <Image src={Banner1} alt="hero banner" />
        </Slider>
      </Box>

      <Link
        href="https://info.go.th/feedback/qr/94e5688a-55a2-49ec-add7-dc0a4e91003e"
        isExternal
        marginBottom={"16px"}
      >
        <Image
          src={Poster}
          alt="poster"
          style={{ objectFit: "cover", height: "100%" }}
        />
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
        <Image src={SecondWelcome1} alt="welcome banner" />
        <Image src={SecondWelcome2} alt="welcome banner" />
      </Slider>
    </Box>
  );
};
