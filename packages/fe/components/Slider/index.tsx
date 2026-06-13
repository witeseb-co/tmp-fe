import {
  Children,
  PropsWithChildren,
  useEffect,
  useMemo,
  useState,
} from "react";
import Slider, { Settings } from "react-slick";
import { Box, Flex, BoxProps, ResponsiveValue } from "@chakra-ui/react";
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
  /**
   * Columns shown per view, used only to render a static first frame before
   * react-slick initializes on the client (prevents the FOUC where every slide
   * briefly renders in one squished row). Should mirror `settings.slidesToShow`.
   */
  placeholderColumns?: ResponsiveValue<number>;
} & BoxProps;

const toWidth = (
  cols: ResponsiveValue<number>
): ResponsiveValue<string> => {
  if (typeof cols === "number") return `${100 / cols}%`;
  const out: Record<string, string> = {};
  for (const key of Object.keys(cols as Record<string, number>)) {
    out[key] = `${100 / (cols as Record<string, number>)[key]}%`;
  }
  return out;
};

const CommonSlider = ({
  settings,
  children,
  slideGap,
  arrowType = "circle",
  paginationPosition = "outer",
  placeholderColumns = 1,
  ...props
}: PropsWithChildren<Props>) => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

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

  // Before react-slick initializes, render a clipped single-row "first frame"
  // at the real per-view column width so slides never flash as a squished row.
  if (!mounted) {
    const w = toWidth(placeholderColumns);
    return (
      <Box className={style["slider-container"]} style={variableStyle} {...props}>
        <Flex overflow="hidden">
          {Children.map(children, (child, i) => (
            <Box key={i} flex="0 0 auto" w={w} px={slideGap}>
              {child}
            </Box>
          ))}
        </Flex>
      </Box>
    );
  }

  return (
    <Box className={style["slider-container"]} style={variableStyle} {...props}>
      <Slider {...settingsMemo}>{children}</Slider>
    </Box>
  );
};

export default CommonSlider;
