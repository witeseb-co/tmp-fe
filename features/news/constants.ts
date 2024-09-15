import NewsPressRelease1 from "@/public/images/news/press-release/new-1.png";
import event1 from "@/public/images/news/event/1.jpg";
import event2 from "@/public/images/news/event/2.jpg";
import event3 from "@/public/images/news/event/3.jpg";
import event4 from "@/public/images/news/event/4.jpg";
import event5 from "@/public/images/news/event/5.jpg";
import event6 from "@/public/images/news/event/6.jpg";
import event7 from "@/public/images/news/event/7.jpg";
import event8 from "@/public/images/news/event/8.jpg";
import event9 from "@/public/images/news/event/9.jpg";

export const events = [
  {
    slug: "1",
    image: event1,
    heading: "กิจกรรมวันภาษาไทย",
    description: null,
  },
  {
    slug: "2",
    image: event2,
    heading: "งานปรับปรุงภูมิทัศน์",
    description: null,
  },
  {
    slug: "3",
    image: event3,
    heading: "กิจกรรมแห่เทียนพรรษา",
    description: null,
  },
  {
    slug: "4",
    image: event4,
    heading: "กิจกรรมเหงือกสะอาด ฟันแข็งแรง",
    description: null,
  },
  {
    slug: "5",
    image: event5,
    heading: "งานปรับปรุงบ้านพักนักเรียน",
    description: null,
  },
  {
    slug: "6",
    image: event6,
    heading: "กิจกรรมรับน้องใหม่ ทมป.",
    description: null,
  },
  {
    slug: "7",
    image: event7,
    heading: "โครงการอบรมการช่วยฟื้นคืนชีพ",
    description: null,
  },
  {
    slug: "8",
    image: event8,
    heading: "ลูกเสือแห่งชาติ",
    description: null,
  },
  {
    slug: "9",
    image: event9,
    heading: "กิจกรรมวันวิทยาศาสตร์ คณิตศาสตร์ และงานห้องสมุด",
    description: null,
  },
];

export const pressReleases = [
  {
    slug: "press-release-1",
    heading: "test data",
    image: NewsPressRelease1,
    description: null,
  },
];

export const newsInfo = {
  event: events,
  "press-release": pressReleases,
};
