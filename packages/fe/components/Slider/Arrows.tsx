import { CustomArrowProps } from "react-slick";
import { Icon, Button } from "@chakra-ui/react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";

export type ArrowType = "circle" | "outline";

export const CircleArrows = () => {
  const buttonProps = {
    type: "button",
    height: "40px",
    width: "40px",
    borderRadius: "full",
    backgroundColor: "white",
    color: "black",
    border: "solid 1px",
    borderColor: "gray.200",
    background: "white",
    position: "absolute",
    zIndex: 2,
    _hover: { backgroundColor: "white", boxShadow: "lg" },
  } as const;

  return {
    PrevArrow: (props: CustomArrowProps) => {
      const { style, className, currentSlide, slideCount, ...otherProps } =
        props;

      if (otherProps?.onClick) {
        return (
          <Button
            className="prev-button circle"
            {...buttonProps}
            {...otherProps}
          >
            <Icon as={FaChevronLeft} boxSize={3} />
          </Button>
        );
      }

      return null;
    },

    NextArrow: (props: CustomArrowProps) => {
      const { style, className, currentSlide, slideCount, ...otherProps } =
        props;

      if (otherProps?.onClick) {
        return (
          <Button
            className="next-button circle"
            {...buttonProps}
            {...otherProps}
          >
            <Icon as={FaChevronRight} boxSize={3} />
          </Button>
        );
      }

      return null;
    },
  };
};

export const OutlineArrows = () => {
  return {
    PrevArrow: (props: CustomArrowProps) => {
      const { style, className, currentSlide, slideCount, ...otherProps } =
        props;

      if (otherProps?.onClick) {
        return (
          <Button
            variant="outline"
            className="prev-button outline"
            {...otherProps}
          >
            <Icon as={FaChevronLeft} boxSize={3} />
          </Button>
        );
      }

      return null;
    },

    NextArrow: (props: CustomArrowProps) => {
      const { style, className, currentSlide, slideCount, ...otherProps } =
        props;

      if (otherProps?.onClick) {
        return (
          <Button
            variant="outline"
            className="next-button outline"
            {...otherProps}
          >
            <Icon as={FaChevronRight} boxSize={3} />
          </Button>
        );
      }

      return null;
    },
  };
};
