"use client";

import { useState } from "react";
import {
  Box,
  BoxProps,
  Center,
  Heading,
  Text,
  Stack,
  Avatar,
  useColorModeValue,
  AspectRatio,
  Badge,
  BadgeProps,
} from "@chakra-ui/react";

type Props = BoxProps & {
  render: (props: { isHover: boolean }) => React.ReactNode;
};

const MouseHoverHandler = ({ render, ...props }: Props) => {
  const [isHover, setIsHover] = useState(false);

  return (
    <Box
      role="button"
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
      {...props}
    >
      {render({
        isHover,
      })}
    </Box>
  );
};

export default MouseHoverHandler;
