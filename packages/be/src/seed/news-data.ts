/**
 * Seed data for the Article collection, mirroring the legacy hardcoded content
 * from the frontend (features/news/constants.ts). Images are referenced by their
 * path under packages/fe/public/images/news/.
 */

export type NewsSeedItem = {
  slug: string;
  title: string;
  category: 'event' | 'press-release';
  order: number;
  imageFile: string; // relative to public/images/news/
};

// Events (ข่าวกิจกรรม) — slugs "1".."34". Only the first 9 had specific titles.
const eventTitles: Record<string, string> = {
  '1': 'กิจกรรมวันภาษาไทย',
  '2': 'งานปรับปรุงภูมิทัศน์',
  '3': 'กิจกรรมแห่เทียนพรรษา',
  '4': 'กิจกรรมเหงือกสะอาด ฟันแข็งแรง',
  '5': 'งานปรับปรุงบ้านพักนักเรียน',
  '6': 'กิจกรรมรับน้องใหม่ ทมป.',
  '7': 'โครงการอบรมการช่วยฟื้นคืนชีพ',
  '8': 'ลูกเสือแห่งชาติ',
  '9': 'กิจกรรมวันวิทยาศาสตร์ คณิตศาสตร์ และงานห้องสมุด',
};

const events: NewsSeedItem[] = Array.from({ length: 34 }, (_, i) => {
  const slug = String(i + 1);
  return {
    slug,
    title: eventTitles[slug] ?? 'ข่าวกิจกรรม',
    category: 'event',
    order: i,
    imageFile: `event/${slug}.jpg`,
  };
});

// Press releases (ข่าวประชาสัมพันธ์) — displayed in this exact order (9 first).
const pressOrder = ['9', '1', '2', '3', '4', '5', '6', '7', '8'];
const pressTitles: Record<string, string> = {
  '9': 'ประกาศประชุมผู้ปกครอง',
  '1': 'บริจาคตู้กดน้ำเย็นแบบ 2 หัว',
  '2': 'บริจาคตู้กดน้ำเย็นแบบ 2 หัว',
  '3': 'สนับสนุนน้ำดื่ม น้ำแข็ง และมอบเงินสนับสนุน',
  '4': 'มอบเงินสนับสนุน',
  '5': 'ปรับปรุง Projector',
  '6': 'มอบเงินสนับสนุน',
  '7': 'มอบเงินสนับสนุน',
  '8': 'มอบพัดลม',
};

const pressReleases: NewsSeedItem[] = pressOrder.map((n, i) => ({
  slug: `press-release-${n}`,
  title: pressTitles[n],
  category: 'press-release',
  order: i,
  imageFile: `press-release/${n}.jpg`,
}));

export const newsSeed: NewsSeedItem[] = [...events, ...pressReleases];
