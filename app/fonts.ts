import { Kanit } from "next/font/google";

const kanit = Kanit({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600"],

  variable: "--font-kanit",
});

export const fonts = {
  kanit,
};
