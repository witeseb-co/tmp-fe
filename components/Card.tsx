import Image, { StaticImageData, ImageProps } from "next/image";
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

type Props = {
  image: StaticImageData | string;
  heading?: string;
  description?: string;
  alt: string;
  tag?: string;
  badge?: {
    label?: string;
    options?: BadgeProps;
  };
} & BoxProps;
export default function Card({
  image,
  heading,
  description,
  badge,
  alt,
  ...props
}: Props) {
  return (
    <Box
      w={"full"}
      bg="white"
      boxShadow={"md"}
      rounded={"md"}
      p={6}
      overflow={"hidden"}
      {...props}
    >
      <AspectRatio h={"210px"} ratio={4 / 3} mt={-6} mx={-6} mb={6}>
        <Image
          src={image}
          fill
          alt={alt}
          quality={85}
          style={{ objectFit: "cover" }}
        />
      </AspectRatio>
      <Stack>
        {badge && (
          <Badge width="fit-content" {...badge?.options}>
            {badge?.label}
          </Badge>
        )}

        {heading && (
          <Heading
            color="gray.700"
            fontSize={{ base: "lg", lg: "xl" }}
            fontWeight="normal"
            noOfLines={1}
          >
            {heading}
          </Heading>
        )}
        {description && (
          <Text color={"gray.600"} noOfLines={3}>
            {description}
          </Text>
        )}
      </Stack>
    </Box>
  );
}
