import { PropsWithChildren, useMemo } from "react";
import Slider, { Settings } from "react-slick";
import { Box, BoxProps } from "@chakra-ui/react";
import { useIsMobile } from "@/libs/hooks";

import { CircleArrows, ArrowType, OutlineArrows } from "./Arrows";
import style from "./Slider.module.scss";
import "slick-carousel/slick/slick.scss";
import "slick-carousel/slick/slick-theme.scss";

type Props = {
  settings: Settings;
  slideGap?: string;
  arrowType?: ArrowType;
  paginationPosition?: "inner" | "outer";
} & BoxProps;

const CommonSlider = ({
  settings,
  children,
  slideGap,
  arrowType = "circle",
  paginationPosition = "outer",
  ...props
}: PropsWithChildren<Props>) => {
  const isMobile = useIsMobile();
  const settingsMemo = useMemo(() => {
    const Arrows = arrowType === "circle" ? CircleArrows() : OutlineArrows();
    return {
      ...settings,
      customPaging: function () {
        return <div className="slick-paging" />;
      },
      ...(!isMobile && {
        prevArrow: <Arrows.PrevArrow />,
        nextArrow: <Arrows.NextArrow />,
      }),
      dotsClass: `slick-dots ${paginationPosition}`,
    };
  }, [settings, isMobile, paginationPosition]);

  const variableStyle: Record<string, string> = {
    "--slide-gap": `${slideGap || "0px"} `,
  };

  return (
    <Box className={style["slider-container"]} style={variableStyle} {...props}>
      <Slider {...settingsMemo}>{children}</Slider>
    </Box>
  );
};

export default CommonSlider;
