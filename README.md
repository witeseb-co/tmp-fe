# ระบบเว็บไซต์โรงเรียนท่ามะกาปุญสิริวิทยา

คู่มือนี้อธิบายวิธี **ติดตั้ง รัน และดูแลระบบด้วยตนเอง** ตั้งแต่ต้นจนถึงการขึ้นใช้งานจริง (production)
เนื้อหาเขียนเพื่อให้ผู้ดูแลระบบของหน่วยงานสามารถทำตามได้ครบทุกขั้นตอน

---

## 1. ภาพรวมระบบ

เว็บไซต์ประชาสัมพันธ์/ให้ข้อมูลของโรงเรียน เป็นโครงการแบบ **Yarn-workspaces monorepo** (`tmp-monorepo`)
ประกอบด้วย 2 แพ็กเกจที่ทำงานร่วมกัน:

| แพ็กเกจ | เทคโนโลยี | หน้าที่ |
| --- | --- | --- |
| `packages/fe` | Next.js 14 (App Router) + Chakra UI | เว็บไซต์ส่วนหน้า (frontend) ที่ผู้ใช้ทั่วไปเห็น |
| `packages/be` | Strapi 5 (TypeScript) | ระบบหลังบ้าน (headless CMS) สำหรับจัดการเนื้อหา + ฐานข้อมูล |

เนื้อหาที่เปลี่ยนแปลงได้ (dynamic) — **ข่าวสาร (news), รูปสไลด์หน้าแรก (hero slider), และป๊อปอัปหน้าแรก (popup)** —
ถูกเก็บไว้ใน Strapi และดึงมาแสดงผลที่ฝั่ง frontend ตอนเปิดหน้าเว็บ
ส่วนรูปภาพ (media) ที่อัปโหลดผ่าน Strapi จะถูกเก็บได้ 2 แบบ คือ **เก็บในเครื่อง (local filesystem)** หรือ **เก็บบน object storage ภายนอก (S3-compatible)**

> เนื้อหาบางส่วนที่ไม่ค่อยเปลี่ยน (เช่น รูปบุคลากร, หน้าข้อมูลโรงเรียน) ยังคงเก็บเป็นไฟล์รูปในโค้ดที่ `packages/fe/public/images/`

---

## 2. สถาปัตยกรรมระบบ

```
                ┌─────────────────────────────────────────────┐
   ผู้ใช้  ──▶  │  Frontend (fe)  Next.js 14                   │
  (Browser)     │  http://localhost:3000                       │
                └───────────────────┬─────────────────────────┘
                                    │  เรียก API (server-side)
                                    ▼
                ┌─────────────────────────────────────────────┐
                │  Backend (be)  Strapi 5                      │
                │  http://localhost:1337  (admin ที่ /admin)   │
                └─────────┬───────────────────────┬───────────┘
                          │                       │
                          ▼                       ▼
                ┌──────────────────┐    ┌──────────────────────┐
                │  ฐานข้อมูล        │    │  ที่เก็บไฟล์สื่อ        │
                │  SQLite / Postgres│    │  Local / S3-compatible│
                └──────────────────┘    └──────────────────────┘
```

ระบบมี **2 จุดที่สลับโหมดได้** ผ่าน environment variable ซึ่งเป็นหัวใจของคู่มือนี้:

1. **ฐานข้อมูล** — `sqlite` (built-in, ไฟล์เดียวในเครื่อง) หรือ `postgres` (ฐานข้อมูลภายนอก)
2. **ที่เก็บไฟล์สื่อ** — local filesystem (built-in) หรือ object storage แบบ S3-compatible

คู่มือนี้จะเริ่มจาก **โหมดง่ายสุด (built-in)** ที่ใช้ของในตัวทั้งหมดก่อน แล้วค่อยอธิบาย **โหมด external** สำหรับใช้งานจริง

---

## 3. ความต้องการของเครื่อง (Prerequisites)

ติดตั้งซอฟต์แวร์เหล่านี้ก่อน:

| เครื่องมือ | เวอร์ชัน | หมายเหตุ |
| --- | --- | --- |
| **Node.js** | `22.13.1` | ตรงตามไฟล์ `.tool-versions` แนะนำให้ใช้ [nvm](https://github.com/nvm-sh/nvm) หรือ [asdf](https://asdf-vm.com/) เพื่อล็อกเวอร์ชัน (Strapi รองรับ Node `>=20.0.0 <=24.x.x`) |
| **Yarn** | Classic v1 (`1.x`) | ใช้ระบบ workspaces ติดตั้งด้วย `npm install -g yarn` |
| **Git** | ใดก็ได้ | สำหรับ clone โค้ด |

สรุปสิ่งที่ต้องเตรียมเพิ่มตามโหมด:

| โหมด | ต้องการเพิ่มเติม |
| --- | --- |
| **Built-in (ง่ายสุด)** | ไม่ต้องการอะไรเพิ่ม — ใช้ SQLite + เก็บไฟล์ในเครื่อง |
| **External (production)** | ฐานข้อมูล **PostgreSQL** + ที่เก็บไฟล์ **S3-compatible** (DigitalOcean Spaces / AWS S3 / MinIO) |

ตรวจสอบเวอร์ชันหลังติดตั้ง:

```bash
node -v   # ควรเป็น v22.13.1
yarn -v   # ควรเป็น 1.x
```

---

## 4. โครงสร้างโปรเจกต์

```
tmp-monorepo/
├── package.json          # กำหนด workspaces + scripts รวม (dev:fe, dev:be, build:fe, lint:fe)
├── .tool-versions        # ล็อกเวอร์ชัน Node.js
├── packages/
│   ├── fe/               # Frontend (Next.js)
│   │   ├── .env.example  # ตัวอย่าง env ของ frontend
│   │   ├── next.config.mjs
│   │   └── libs/strapi.ts  # client ที่ดึงข้อมูลจาก Strapi
│   └── be/               # Backend (Strapi)
│       ├── .env.example  # ตัวอย่าง env ของ backend
│       ├── config/       # database.ts, plugins.ts, middlewares.ts, server.ts, admin.ts
│       ├── src/api/      # content types: article, hero-banner, popup
│       └── src/seed/     # ข้อมูลตั้งต้น (seed) ที่สร้างอัตโนมัติครั้งแรก
```

`scripts` ที่ root (รันจากโฟลเดอร์บนสุดของ repo):

| คำสั่ง | ทำอะไร |
| --- | --- |
| `yarn dev:fe` | รัน frontend dev server (`http://localhost:3000`) |
| `yarn dev:be` | รัน backend (Strapi) dev server (`http://localhost:1337`) |
| `yarn build:fe` | build frontend สำหรับ production |
| `yarn lint:fe` | ตรวจ lint frontend |

---

## 5. ขั้นตอนที่ 1 — ดาวน์โหลดและติดตั้ง dependency

```bash
git clone <URL-ของ-repo> tmp-monorepo
cd tmp-monorepo

# ติดตั้ง dependency ของทั้งสองแพ็กเกจในครั้งเดียว (Yarn workspaces)
yarn install
```

> รัน `yarn install` ที่ **โฟลเดอร์ root เท่านั้น** ครั้งเดียวพอ ระบบ workspaces จะติดตั้งให้ทั้ง `fe` และ `be`

---

## 6. ขั้นตอนที่ 2 — ตั้งค่า Backend (be) แบบโหมดง่ายสุด (Built-in)

โหมดนี้ใช้ **SQLite** (ฐานข้อมูลเป็นไฟล์เดียวในเครื่อง) และ **เก็บไฟล์รูปในเครื่อง** ไม่ต้องพึ่งบริการภายนอกใด ๆ
เหมาะสำหรับทดลอง พัฒนา หรือรันบนเครื่องเดียว

### 6.1 สร้างไฟล์ `.env`

```bash
cp packages/be/.env.example packages/be/.env
```

### 6.2 แก้ไฟล์ `packages/be/.env` ให้เป็นโหมด built-in

แก้ส่วนฐานข้อมูลให้ใช้ SQLite และ **คอมเมนต์ (ใส่ `#` ข้างหน้า)** บรรทัด Postgres:

```dotenv
HOST=0.0.0.0
PORT=1337

# ===== ฐานข้อมูล: ใช้ SQLite (built-in) =====
DATABASE_CLIENT=sqlite
# DATABASE_URL=...                       # คอมเมนต์ไว้ ไม่ต้องใช้ในโหมด built-in
# DATABASE_SSL=true                      # คอมเมนต์ไว้
# DATABASE_SSL_REJECT_UNAUTHORIZED=false # คอมเมนต์ไว้

# ===== ที่เก็บไฟล์สื่อ: เก็บในเครื่อง (built-in) =====
# ปล่อย SPACE_BUCKET ให้ว่าง/คอมเมนต์ทั้งบล็อก → Strapi จะเก็บไฟล์ลง packages/be/public/uploads
# SPACE_BUCKET=
# SPACE_REGION=sgp1
# SPACE_ENDPOINT=https://sgp1.digitaloceanspaces.com
# SPACE_ACCESS_KEY_ID=
# SPACE_SECRET_ACCESS_KEY=
# SPACE_ROOT_PATH=tmp
# SPACE_ACL=public-read
# SPACE_CDN_URL=
```

> - ถ้าไม่ตั้ง `DATABASE_CLIENT` ระบบจะใช้ `sqlite` เป็นค่า default อยู่แล้ว และสร้างไฟล์ฐานข้อมูลที่ `packages/be/.tmp/data.db` ให้อัตโนมัติ
> - เมื่อ **ไม่ตั้ง** `SPACE_BUCKET` ระบบจะใช้ที่เก็บไฟล์แบบในเครื่อง (`public/uploads`) โดยอัตโนมัติ

### 6.3 สร้างค่าความลับ (secrets) — จำเป็น

Strapi ต้องการค่า secret ต่อไปนี้ (ในไฟล์ตัวอย่างเป็นค่า `tobemodified` ซึ่ง **ต้องเปลี่ยน**):

| ตัวแปร | คำอธิบาย |
| --- | --- |
| `APP_KEYS` | กุญแจเซ็น session/cookie — ต้องมี **อย่างน้อย 2 ค่า คั่นด้วยเครื่องหมายจุลภาค (`,`)** |
| `API_TOKEN_SALT` | salt สำหรับสร้าง API token |
| `ADMIN_JWT_SECRET` | secret สำหรับล็อกอินหน้า admin |
| `TRANSFER_TOKEN_SALT` | salt สำหรับ transfer token |
| `JWT_SECRET` | secret สำหรับ JWT |
| `ENCRYPTION_KEY` | กุญแจเข้ารหัสข้อมูลลับใน admin |

สร้างค่าสุ่มด้วยคำสั่ง (รันหลาย ๆ ครั้งเพื่อให้ได้ค่าต่างกัน):

```bash
openssl rand -base64 16
```

ตัวอย่างค่าในไฟล์ `.env` หลังแก้:

```dotenv
APP_KEYS="<ค่าสุ่มที่ 1>,<ค่าสุ่มที่ 2>"
API_TOKEN_SALT=<ค่าสุ่ม>
ADMIN_JWT_SECRET=<ค่าสุ่ม>
TRANSFER_TOKEN_SALT=<ค่าสุ่ม>
JWT_SECRET=<ค่าสุ่ม>
ENCRYPTION_KEY=<ค่าสุ่ม>
```

> ⚠️ **อย่าใช้ค่า `tobemodified` เดิม** และห้าม commit ไฟล์ `.env` ขึ้น Git (มี `.gitignore` กันไว้แล้ว)

### 6.4 เกิดอะไรขึ้นตอนรันครั้งแรก (อัตโนมัติ)

เมื่อรัน Strapi ครั้งแรกบนฐานข้อมูลว่าง โค้ด bootstrap (`src/index.ts`) จะทำให้อัตโนมัติ:

- **Seed ข้อมูลตั้งต้น** — สร้างข่าว (article) และรูปสไลด์หน้าแรก (hero-banner) จากรูปใน `packages/fe/public/images/` ให้อัตโนมัติ (ทำงานครั้งเดียว ถ้ามีข้อมูลแล้วจะข้าม — idempotent) ส่วน popup จะ **ไม่** ถูก seed (เริ่มต้นว่าง = ไม่แสดง)
- **เปิดสิทธิ์อ่านแบบสาธารณะ (public)** — ให้ frontend ดึงข้อมูลได้โดยไม่ต้องล็อกอิน: `find`/`findOne` ของ article และ hero-banner, และ `find` ของ popup

---

## 7. ขั้นตอนที่ 3 — ตั้งค่า Frontend (fe)

```bash
cp packages/fe/.env.example packages/fe/.env.local
```

แก้ไฟล์ `packages/fe/.env.local` ให้ชี้ไปยัง backend ที่รันในเครื่อง:

```dotenv
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
```

frontend เลือก URL ของ Strapi ตามลำดับนี้ (ตัวแรกที่มีค่าจะถูกใช้):

1. `STRAPI_URL` — ตัวแปร runtime (แนะนำสำหรับ production เพราะไม่ถูกฝังตอน build)
2. `NEXT_PUBLIC_STRAPI_URL` — ใช้ตอนพัฒนา (ถูกฝังตอน build)
3. `http://localhost:1337` — ค่า default ถ้าไม่ตั้งทั้งสองตัว

---

## 8. ขั้นตอนที่ 4 — รันแบบ Development (local)

เปิด **2 เทอร์มินัล** (ต้องรันทั้งสองตัว frontend จึงจะมีเนื้อหาแสดง):

**เทอร์มินัลที่ 1 — Backend:**

```bash
yarn dev:be
```

รอจน Strapi ขึ้น แล้วเปิด `http://localhost:1337/admin` ในเบราว์เซอร์ เพื่อ **สร้างบัญชีผู้ดูแล (admin) คนแรก**
(ครั้งแรกใครก็ตามที่เปิดหน้านี้จะสามารถสร้าง admin ได้ ควรรีบตั้งทันที) เมื่อมีบัญชีแล้ว ครั้งต่อไปจะเป็นหน้าล็อกอินตามภาพ:

![หน้าล็อกอิน Strapi admin](docs/images/strapi-login.png)

> หากลืมรหัสผ่าน admin ของเครื่อง local สามารถรีเซ็ตผ่าน CLI ได้ (ดูหัวข้อ [13. Troubleshooting](#13-troubleshooting-แก้ปัญหาที่พบบ่อย))

**เทอร์มินัลที่ 2 — Frontend:**

```bash
yarn dev:fe
```

เปิดเว็บไซต์ที่ `http://localhost:3000`

> ⚠️ **ห้ามรัน `yarn build:fe` ขณะที่ `yarn dev:fe` กำลังทำงานอยู่**
> เพราะการ build จะเขียนทับโฟลเดอร์ `.next` ของ dev server ทำให้เกิด chunk 404, hydration พัง, ปุ่ม/จุดของสไลด์หายไป
> ถ้าจะ build ให้หยุด dev server ก่อน หรือ build ในอีก worktree หนึ่ง

---

## 9. ขั้นตอนที่ 5 — การจัดการเนื้อหาผ่าน Strapi Admin

ล็อกอินที่ `http://localhost:1337/admin` แล้วจัดการเนื้อหาผ่านเมนู **Content Manager** (ไอคอนปากกาในแถบซ้าย)
เนื้อหาแบ่งเป็น **Collection Types** (มีได้หลายรายการ เช่น ข่าว, รูปสไลด์) และ **Single Types** (มีรายการเดียว เช่น ป๊อปอัป)
ระบบมี content type ดังนี้:

### `article` — ข่าวสาร (collection type)

หน้ารวมรายการข่าว — กดที่แถวเพื่อแก้ไข หรือกด **Create new entry** (มุมขวาบน) เพื่อเพิ่มข่าวใหม่:

![หน้ารวมรายการข่าว (Article list)](docs/images/strapi-article-list.png)

ฟอร์มเพิ่ม/แก้ไขข่าว — กรอกข้อมูลแต่ละฟิลด์แล้วกด **Save** (ปุ่มขวาบน):

![ฟอร์มแก้ไขข่าว (Article edit)](docs/images/strapi-article-edit.png)

| ฟิลด์ | ชนิด | หมายเหตุ |
| --- | --- | --- |
| `title` | string | จำเป็น — หัวข้อข่าว |
| `slug` | string | จำเป็น + ไม่ซ้ำ (unique) — ใช้เป็นส่วนหนึ่งของ URL |
| `category` | enum | จำเป็น — เลือก `event` (ข่าวกิจกรรม) หรือ `press-release` (ข่าวประชาสัมพันธ์) |
| `description` | text | คำอธิบาย/เนื้อหาย่อ |
| `image` | media | รูปประกอบข่าว |
| `order` | integer | ลำดับการแสดง (ค่าเริ่มต้น 0) |

> **แสดงผลที่ไหน:** ข่าวจะไปแสดงในหน้าข่าวของเว็บไซต์ โดยแยกตาม `category` — `event` = หน้าข่าวกิจกรรม, `press-release` = หน้าข่าวประชาสัมพันธ์ และ `slug` ถูกใช้เป็น URL ของข่าวนั้น (ต้องไม่ซ้ำกัน)

### `hero-banner` — รูปสไลด์หน้าแรก (collection type)

หน้าจัดการรูปสไลด์ (carousel) ด้านบนสุดของหน้าแรก — เพิ่มได้หลายรูปและเรียงด้วยฟิลด์ `order`:

![หน้ารวมรูปสไลด์ (Hero banner list)](docs/images/strapi-hero-banner-list.png)

| ฟิลด์ | ชนิด | หมายเหตุ |
| --- | --- | --- |
| `image` | media | **จำเป็น** — รูปสไลด์ |
| `alt` | string | ข้อความ alt (เพื่อ accessibility) |
| `order` | integer | ลำดับการแสดงในสไลด์ |

> **แสดงผลที่ไหน:** รูปทั้งหมดจะถูกนำมาเรียงเป็นสไลด์โชว์อัตโนมัติบนหัวหน้าแรกของเว็บไซต์ ตามค่า `order` จากน้อยไปมาก

### `popup` — ป๊อปอัปหน้าแรก (single type)

เป็น **single type** (มีรายการเดียว ไม่มีหน้า list) ตั้งรูปเพื่อเปิดป๊อปอัป หรือลบรูปเพื่อปิด แล้วกด **Save**:

![หน้าตั้งค่าป๊อปอัป (Popup single type)](docs/images/strapi-popup.png)

| ฟิลด์ | ชนิด | หมายเหตุ |
| --- | --- | --- |
| `image` | media | ถ้าใส่รูป → ป๊อปอัปจะแสดงตอนเข้าหน้าแรก; **ถ้าเว้นว่าง → ไม่แสดงป๊อปอัป** |
| `alt` | string | ข้อความ alt |

> **แสดงผลที่ไหน:** ถ้ามีรูป ป๊อปอัปจะเด้งขึ้นทุกครั้งที่ผู้ใช้เข้าหน้าแรก (ปิดได้ด้วยปุ่ม X / คลิกพื้นหลัง / กด Esc) — ไม่มีตัวเลือก "ไม่แสดงอีก"

### Media Library — คลังไฟล์รูป

รูปทั้งหมดที่อัปโหลด (ทั้งที่ใส่ในข่าว/สไลด์/ป๊อปอัป และที่ระบบ seed มาให้) รวมอยู่ที่เมนู **Media Library** สามารถอัปโหลด/ลบ/ค้นหาไฟล์ได้จากที่นี่:

![คลังไฟล์รูป (Media Library)](docs/images/strapi-media-library.png)

> ไฟล์เหล่านี้ถูกเก็บที่ใด ขึ้นกับโหมดที่ตั้งไว้ — โหมด built-in เก็บที่ `packages/be/public/uploads`, โหมด external เก็บบน object storage (ดูหัวข้อ 10.2)

**สรุปการใช้งานทั่วไป:**
- เพิ่มข่าว → Content Manager → `Article` → Create new entry → กรอกข้อมูล + อัปโหลดรูป → Save
- เปลี่ยนรูปสไลด์หน้าแรก → `Hero Banner` → เพิ่ม/แก้ entry แล้วตั้งค่า `order`
- ตั้ง/ปิดป๊อปอัป → `Popup` (single type) → ใส่รูปเพื่อเปิด หรือลบรูปเพื่อปิด

---

## 10. โหมด External (สำหรับ production หรือใช้งานหลายเครื่อง)

โหมดนี้ใช้เมื่อต้องการรันจริงจัง ต้องการให้ข้อมูลคงอยู่ถาวร แชร์ระหว่างหลายเครื่อง หรือรองรับการ deploy
มี 2 ส่วนที่สลับเป็น external ได้ **อิสระต่อกัน** (จะเปลี่ยนแค่ฐานข้อมูล หรือแค่ที่เก็บไฟล์ ก็ได้)

### 10.1 ฐานข้อมูล PostgreSQL

แก้ `packages/be/.env`:

```dotenv
DATABASE_CLIENT=postgres
DATABASE_URL=postgres://USER:PASSWORD@HOST:PORT/DBNAME?sslmode=require
DATABASE_SSL=true
DATABASE_SSL_REJECT_UNAUTHORIZED=false
```

**คำอธิบายเรื่อง SSL (สำคัญสำหรับ managed PostgreSQL):**
- ผู้ให้บริการ managed PostgreSQL มักส่ง connection string มาพร้อม `?sslmode=require` ระบบจะ **ตัด `?sslmode=` ออกให้อัตโนมัติ** เพราะ driver `pg` รุ่นใหม่ตีความ `require` เป็น `verify-full` แล้วปฏิเสธใบรับรองแบบ self-signed (แต่ **ยังคงเข้ารหัส TLS อยู่** ไม่ได้ลดเป็น plaintext)
- ตั้ง `DATABASE_SSL_REJECT_UNAUTHORIZED=false` เพื่อให้ยอมรับใบรับรอง self-signed ของผู้ให้บริการ

**ทางเลือก:** ถ้าไม่ใช้ `DATABASE_URL` สามารถระบุเป็นรายฟิลด์ได้:

```dotenv
DATABASE_CLIENT=postgres
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=strapi
DATABASE_USERNAME=strapi
DATABASE_PASSWORD=strapi
# (ปรับ pool ได้: DATABASE_POOL_MIN / DATABASE_POOL_MAX)
```

### 10.2 ที่เก็บไฟล์สื่อแบบ S3-compatible

เมื่อ **ตั้งค่า `SPACE_BUCKET`** ระบบจะสลับไปใช้ provider `aws-s3` อัตโนมัติ (รองรับ DigitalOcean Spaces, AWS S3, และ MinIO เพราะทุกตัวพูดโปรโตคอล S3 เหมือนกัน)

```dotenv
SPACE_BUCKET=<ชื่อ bucket>
SPACE_REGION=<region>
SPACE_ENDPOINT=<endpoint URL>
SPACE_ACCESS_KEY_ID=<access key>
SPACE_SECRET_ACCESS_KEY=<secret key>
SPACE_ROOT_PATH=<โฟลเดอร์ย่อยใน bucket เช่น tmp>
SPACE_ACL=public-read
SPACE_CDN_URL=<URL สาธารณะสำหรับ serve ไฟล์>
```

ตารางเทียบค่าตามผู้ให้บริการ:

| ตัวแปร | DigitalOcean Spaces | AWS S3 | MinIO (self-host) |
| --- | --- | --- | --- |
| `SPACE_ENDPOINT` | `https://sgp1.digitaloceanspaces.com` | `https://s3.<region>.amazonaws.com` | `https://minio.your-domain.go.th` |
| `SPACE_REGION` | `sgp1` | เช่น `ap-southeast-1` | `us-east-1` (ค่าใดก็ได้ที่ MinIO ยอมรับ) |
| `SPACE_CDN_URL` | `https://<bucket>.sgp1.cdn.digitaloceanspaces.com` | `https://<bucket>.s3.<region>.amazonaws.com` หรือ CloudFront | `https://minio.your-domain.go.th/<bucket>` |
| `SPACE_ACCESS_KEY_ID` / `SPACE_SECRET_ACCESS_KEY` | สร้างที่ DO console → API → **Spaces Keys** (คนละชุดกับ API token) | IAM access key | MinIO access/secret key |

> ⚠️ **ถ้า host ของไฟล์รูปไม่ใช่ `*.digitaloceanspaces.com`** (เช่นใช้ AWS S3 หรือ MinIO) ต้องเพิ่ม host นั้นใน 2 ที่ มิฉะนั้นรูปจะไม่แสดง:
> 1. **Frontend** — `packages/fe/next.config.mjs` ในรายการ `images.remotePatterns` (หรือกำหนดผ่าน env `NEXT_PUBLIC_STRAPI_IMAGE_HOST`)
> 2. **Backend (CSP)** — `packages/be/config/middlewares.ts` เพิ่ม host ใน `img-src` และ `media-src` เพื่อให้หน้า admin แสดง preview รูปได้

---

## 11. การ Deploy ขึ้น Production

แนวคิด: รัน **2 บริการแยกกัน** (be และ fe) โดย backend ควรใช้โหมด external (PostgreSQL + S3) เพื่อให้ข้อมูลถาวร
ลำดับแนะนำ: ขึ้น **backend ก่อน** แล้วจึงตั้งค่า frontend ให้ชี้ไปหา backend

### 11.1 Backend (Strapi)

```bash
# ตั้ง env ทั้งหมด (Postgres + S3 + secrets) ใน packages/be/.env หรือผ่าน env ของระบบ
yarn workspace be build
NODE_ENV=production yarn workspace be start
```

- เปิด `https://<โดเมน-backend>/admin` เพื่อ **สร้าง admin คนแรกบน production** (ฐานข้อมูล production แยกจาก local จึงยังไม่มีบัญชี admin)
- ป๊อปอัป (popup) จะว่างจนกว่าจะอัปโหลดรูปบน production

### 11.2 Frontend (Next.js)

```bash
yarn workspace fe build
STRAPI_URL=https://<โดเมน-backend> NODE_ENV=production yarn workspace fe start
```

- ตั้ง `STRAPI_URL` เป็นตัวแปร **runtime** (ตอน start) ให้ชี้ไปยัง backend จริง
- ⚠️ **ห้ามตั้ง `NODE_ENV=production` ตอน build (build step)** เพราะจะทำให้ระบบข้าม `devDependencies` แล้ว type-check ของ `next build` ล้มเหลว (หา `@types/*` ไม่เจอ) — ใช้ `NODE_ENV=production` เฉพาะตอน **run/start** เท่านั้น (`next build` ตั้งโหมด production ให้เองอยู่แล้ว)

### 11.3 คำแนะนำการรันจริง

- ใช้ process manager เช่น **pm2** หรือ **systemd** เพื่อให้บริการรันต่อเนื่องและรีสตาร์ตอัตโนมัติ
- วาง **reverse proxy** (เช่น nginx) ไว้หน้าทั้งสองบริการ: frontend ที่พอร์ต `3000`, backend ที่พอร์ต `1337` แล้ว map เข้าโดเมน/พาธที่ต้องการ พร้อมต่อ TLS (HTTPS)
- เก็บ env ทั้งหมดไว้ในที่ปลอดภัย ไม่ commit ขึ้น Git

> **ข้อมูลอ้างอิงสำหรับผู้ดูแลปัจจุบัน:** ระบบเวอร์ชันที่ส่งมอบรันอยู่บน **DigitalOcean App Platform** เป็น 2 apps (`tmp-be` และ `tmp-fe`) ที่ build จาก monorepo เดียวกันและ auto-deploy เมื่อ push ขึ้น branch `main` หากหน่วยงานต้องการย้ายไป host เอง ให้ทำตามขั้นตอนในหัวข้อนี้

---

## 12. ตารางสรุป Environment Variables ทั้งหมด

### Backend (`packages/be/.env`)

| ตัวแปร | จำเป็น | ค่า default | ใช้ในโหมด |
| --- | --- | --- | --- |
| `HOST` | – | `0.0.0.0` | ทุกโหมด |
| `PORT` | – | `1337` | ทุกโหมด |
| `APP_KEYS` | ✅ | – | ทุกโหมด (≥2 ค่า คั่นด้วย `,`) |
| `API_TOKEN_SALT` | ✅ | – | ทุกโหมด |
| `ADMIN_JWT_SECRET` | ✅ | – | ทุกโหมด |
| `TRANSFER_TOKEN_SALT` | ✅ | – | ทุกโหมด |
| `JWT_SECRET` | ✅ | – | ทุกโหมด |
| `ENCRYPTION_KEY` | ✅ | – | ทุกโหมด |
| `DATABASE_CLIENT` | – | `sqlite` | `sqlite` (built-in) / `postgres` (external) |
| `DATABASE_FILENAME` | – | `.tmp/data.db` | SQLite |
| `DATABASE_URL` | ✅ (ถ้า postgres) | – | External (Postgres) |
| `DATABASE_SSL` | – | `false` | External (Postgres) |
| `DATABASE_SSL_REJECT_UNAUTHORIZED` | – | `true` | External (Postgres, managed) → ตั้ง `false` |
| `DATABASE_HOST/PORT/NAME/USERNAME/PASSWORD` | – | `localhost/5432/strapi/strapi/strapi` | External (Postgres, แบบรายฟิลด์) |
| `SPACE_BUCKET` | ✅ (ถ้าใช้ S3) | – (ว่าง = local) | External (storage) |
| `SPACE_REGION` | – | `sgp1` | External (storage) |
| `SPACE_ENDPOINT` | ✅ (ถ้าใช้ S3) | – | External (storage) |
| `SPACE_ACCESS_KEY_ID` / `SPACE_SECRET_ACCESS_KEY` | ✅ (ถ้าใช้ S3) | – | External (storage) |
| `SPACE_ROOT_PATH` | – | – | External (storage) |
| `SPACE_ACL` | – | `public-read` | External (storage) |
| `SPACE_CDN_URL` | – | – | External (storage) |

### Frontend (`packages/fe/.env.local`)

| ตัวแปร | จำเป็น | ค่า default | หมายเหตุ |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_STRAPI_URL` | – | `http://localhost:1337` | URL ของ backend (ใช้ตอน dev/build) |
| `STRAPI_URL` | – | – | URL ของ backend (runtime, แนะนำสำหรับ production) |
| `NEXT_PUBLIC_STRAPI_IMAGE_HOST` | – | – | host ของรูป (กรณีไม่ใช่ digitaloceanspaces.com) |

---

## 13. Troubleshooting (แก้ปัญหาที่พบบ่อย)

| อาการ | สาเหตุ / วิธีแก้ |
| --- | --- |
| เปิด frontend ได้แต่ **ไม่มีเนื้อหา** (ข่าว/สไลด์ว่าง) | backend ไม่ได้รัน หรือ `NEXT_PUBLIC_STRAPI_URL`/`STRAPI_URL` ตั้งผิด — frontend ออกแบบให้ degrade เงียบ ๆ (คืนค่าว่าง) เมื่อต่อ Strapi ไม่ได้ ตรวจว่า `yarn dev:be` รันอยู่และ URL ถูกต้อง |
| **รูปไม่แสดง** (รูปเสีย/ขึ้น error) | host ของรูปไม่อยู่ใน `images.remotePatterns` ของ `packages/fe/next.config.mjs` — เพิ่ม host เข้าไป (ดูหัวข้อ 10.2) |
| **ล็อกอิน admin ไม่ได้บน production** | ฐานข้อมูล production แยกจาก local จึงยังไม่มีบัญชี — เปิด `/admin` เพื่อ register admin คนแรก |
| **ลืมรหัสผ่าน admin / จำบัญชีไม่ได้** | รีเซ็ตผ่าน CLI: `yarn workspace be strapi admin:reset-user-password --email="<email>" --password="<รหัสใหม่>"` (รหัสต้องมีตัวพิมพ์ใหญ่/เล็ก/ตัวเลข อย่างน้อย 8 ตัว) หากจำ email ไม่ได้และใช้ SQLite ดูได้ที่ `sqlite3 packages/be/.tmp/data.db "SELECT email FROM admin_users;"` |
| **PostgreSQL ปฏิเสธการเชื่อมต่อ (cert error)** | ตั้ง `DATABASE_SSL_REJECT_UNAUTHORIZED=false` (และให้ระบบตัด `?sslmode=` ออกตามค่า default) |
| **ปุ่ม/จุดของสไลด์หาย, chunk 404, hydration พัง** | เคยรัน `yarn build:fe` ทับขณะ `yarn dev:fe` รันอยู่ — หยุด dev server, ลบโฟลเดอร์ `.next` แล้วรัน dev ใหม่ |
| `next build` ล้มเรื่อง type / หา `@types/*` ไม่เจอ | ตั้ง `NODE_ENV=production` ตอน build — ให้ตั้งเฉพาะตอน run เท่านั้น (ดูหัวข้อ 11.2) |

---

## 14. คำสั่งอ้างอิงเร็ว (Quick reference)

```bash
# ติดตั้ง dependency (รันที่ root ครั้งเดียว)
yarn install

# Development
yarn dev:be          # Strapi  → http://localhost:1337 (admin ที่ /admin)
yarn dev:fe          # Next.js → http://localhost:3000

# ตรวจ lint
yarn lint:fe

# Production build + start
yarn workspace be build
yarn workspace be start
yarn workspace fe build
yarn workspace fe start
```

| คำสั่ง | คำอธิบาย |
| --- | --- |
| `yarn install` | ติดตั้ง dependency ทั้ง monorepo |
| `yarn dev:be` | รัน Strapi (backend) แบบ dev |
| `yarn dev:fe` | รัน Next.js (frontend) แบบ dev |
| `yarn build:fe` | build frontend |
| `yarn lint:fe` | ตรวจ lint frontend |
| `yarn workspace be build` / `start` | build / รัน backend แบบ production |
| `yarn workspace fe build` / `start` | build / รัน frontend แบบ production |
