import { extendTheme, Theme, ThemeOverride } from "@chakra-ui/react";

import { fonts } from "./fonts";

console.log("inn", fonts.kanit);
const theme: ThemeOverride = {
  styles: {
    global: {
      "html, body": {
        maxWidth: "100vw",
        overflowX: "hidden",
      },
    },
  },
  fonts: {
    heading: `${fonts.kanit.style.fontFamily}, sans-serif`,
    body: `${fonts.kanit.style.fontFamily}, sans-serif`,
  },
  colors: {
    brand: {
      primary: "#083151",
      secondary: "#13486e",
      background: "#F4F4F9",
    },
  },
};

export type ThemeShape = Theme & typeof theme;

export default extendTheme(theme);
