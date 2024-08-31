import { useBreakpointValue } from "@chakra-ui/react";

export const useMedia = () => {
  return useBreakpointValue<"mobile" | "tablet" | "laptop">(
    { base: "mobile", md: "tablet", lg: "laptop" },
    { ssr: true }
  );
};

export const useIsMobile = () => {
  return useMedia() === "mobile";
};

export const useIsLessThanTablet = () => {
  const media = useMedia();
  return media === "mobile" || media === "tablet";
};
