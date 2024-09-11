export enum MENU_SLUG {
  "home" = "home",
  "school-info" = "school-info",
  "personnel-info" = "personnel-info",
  "news" = "news",
  "contact-us" = "contact-us",
}

export enum SUB_MENU_SLUG {
  "school-info_history" = "school-info_history",
  "school-info_layout" = "school-info_layout",
  "school-info_model" = "school-info_model",
  "school-info_executive-generation" = "school-info_executive-generation",
  "school-info_executive-management" = "school-info_executive-management",

  "personnel-info_subject-group" = "personnel-info_subject-group",
  "personnel-info_officer" = "personnel-info_officer",
  "personnel-info_employee" = "personnel-info_employee",

  "news_press-release" = "news_press-release",
  "news_event" = "news_event",
}
export enum SUB_SUB_MENU_SLUG {
  "subject-group_science" = "subject-group_science",
  "subject-group_technology" = "subject-group_technology",
  "subject-group_mathematics" = "subject-group_mathematics",
  "subject-group_thai-language" = "subject-group_thai-language",
  "subject-group_foreign-language" = "subject-group_foreign-language",
  "subject-group_social" = "subject-group_social",
  "subject-group_vocational" = "subject-group_vocational",
  "subject-group_art" = "subject-group_art",
  "subject-group_physical" = "subject-group_physical",
  "subject-group_guidance" = "subject-group_guidance",
}

export type LinkItemProps = {
  label: string;
  slug: keyof typeof MENU_SLUG;
  link?: string;
  subMenus?: {
    label: string;
    link: string;
    slug: keyof typeof SUB_MENU_SLUG;
    subSubMenus?: {
      label: string;
      link: string;
      slug: keyof typeof SUB_SUB_MENU_SLUG;
    }[];
  }[];
};

export const navbarLinks: Array<LinkItemProps> = [
  {
    label: "หน้าหลัก",
    link: "/",
    slug: MENU_SLUG.home,
  },
  {
    label: "ข้อมูลทั่วไป",
    link: "/school-info/history",
    slug: MENU_SLUG["school-info"],
    subMenus: [
      {
        label: "ประวัติโรงเรียน",
        link: "/school-info/history",
        slug: SUB_MENU_SLUG["school-info_history"],
      },
      {
        label: "แผนผังโรงเรียน",
        link: "/school-info/layout",
        slug: SUB_MENU_SLUG["school-info_layout"],
      },
      {
        label: "การบริหารงาน",
        link: "/school-info/model",
        slug: SUB_MENU_SLUG["school-info_model"],
      },
      {
        label: "ทำเนียบผู้บริหาร",
        link: "/school-info/executive-generation",
        slug: SUB_MENU_SLUG["school-info_executive-generation"],
      },
      {
        label: "ฝ่ายบริหาร",
        link: "/school-info/executive-management",
        slug: SUB_MENU_SLUG["school-info_executive-management"],
      },
    ],
  },
  {
    label: "ข้อมูลบุคลากร",
    link: "/personnel-info/subject-group",
    slug: MENU_SLUG["personnel-info"],
    subMenus: [
      {
        label: "กลุ่มสาระการเรียนรู้",
        link: "/personnel-info/subject-group",
        slug: SUB_MENU_SLUG["personnel-info_subject-group"],
        subSubMenus: [
          {
            label: "วิทยาศาสตร์",
            link: "/personnel-info/subject-group/science",
            slug: SUB_SUB_MENU_SLUG["subject-group_science"],
          },
          {
            label: "เทคโนโลยี",
            link: "/personnel-info/subject-group/technology",
            slug: SUB_SUB_MENU_SLUG["subject-group_technology"],
          },
          {
            label: "คณิตศาสตร์",
            link: "/personnel-info/subject-group/mathematics",
            slug: SUB_SUB_MENU_SLUG["subject-group_mathematics"],
          },
          {
            label: "ภาษาไทย",
            link: "/personnel-info/subject-group/thai-language",
            slug: SUB_SUB_MENU_SLUG["subject-group_thai-language"],
          },
          {
            label: "ภาษาต่างประเทศ",
            link: "/personnel-info/subject-group/foreign-language",
            slug: SUB_SUB_MENU_SLUG["subject-group_foreign-language"],
          },
          {
            label: "สังคมศึกษา ศาสนา และวัฒนธรรม",
            link: "/personnel-info/subject-group/social",
            slug: SUB_SUB_MENU_SLUG["subject-group_social"],
          },
          {
            label: "การงานอาชีพ",
            link: "/personnel-info/subject-group/vocational",
            slug: SUB_SUB_MENU_SLUG["subject-group_vocational"],
          },
          {
            label: "ศิลปะ",
            link: "/personnel-info/subject-group/art",
            slug: SUB_SUB_MENU_SLUG["subject-group_art"],
          },
          {
            label: "สุขศึกษา พละศึกษา",
            link: "/personnel-info/subject-group/physical",
            slug: SUB_SUB_MENU_SLUG["subject-group_physical"],
          },
          {
            label: "แนะแนว",
            link: "/personnel-info/subject-group/guidance",
            slug: SUB_SUB_MENU_SLUG["subject-group_guidance"],
          },
        ],
      },
      {
        label: "เจ้าหน้าที่สำนักงาน",
        link: "/personnel-info/officer",
        slug: SUB_MENU_SLUG["personnel-info_officer"],
      },
      {
        label: "นักการภารโรง ลูกจ้างประจำ",
        link: "/personnel-info/employee",
        slug: SUB_MENU_SLUG["personnel-info_employee"],
      },
    ],
  },
  {
    label: "ข่าวทั้งหมด",
    link: "/news/press-release",
    slug: MENU_SLUG["news"],
    subMenus: [
      {
        label: "ข่าวประชาสัมพันธ์",
        link: "/news/press-release",
        slug: SUB_MENU_SLUG["news_press-release"],
      },
      {
        label: "ข่าวกิจกรรม",
        link: "/news/event",
        slug: SUB_MENU_SLUG["news_event"],
      },
    ],
  },
  {
    label: "ติดต่อเรา",
    link: "/contact-us",
    slug: MENU_SLUG["contact-us"],
  },
];
