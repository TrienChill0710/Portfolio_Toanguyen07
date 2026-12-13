# Handoff — Portfolio từ template "Blunt"

_Cập nhật: 2026-12-13_

## 1. Bối cảnh

- **Dự án:** `/Users/nguyentoan/Documents/Port/CGMWTJULY2026/blunt-main`, một template Next.js 16 (App Router, Turbopack) của Codegrid tên "Blunt". Template gốc là website cho một studio minh hoạ.
- **Stack:** React 19, GSAP (SplitText, ScrollTrigger), Lenis (cuộn mượt), Matter.js (vật lý ở footer), Three.js, next-transition-router, react-icons.
- **Chạy dự án:** `npm run dev` → http://localhost:3000. Gói phụ thuộc đã cài sẵn. `npm audit` báo 3 lỗ hổng (1 critical, 2 high), chưa xử lý.
- **Trạng thái (2026-12-13):** đã chuyển nội dung Notion lên web, xem mục 8. Các mục 3 đến 7 bên dưới là bản phân tích ban đầu.

## 8. Đã làm (2026-12-13)

- Nguồn Notion: trang "Home" (tagline) + database "All projects" (4 project) + "Get to know me" (giới thiệu, Archive, Skills, Education).
- Dữ liệu: `src/data/projects.js` (4 case study, dạng block) và `src/data/profile.js` (giới thiệu, Experience, Skills, **CONTACT/SOCIAL còn trống**).
- Ảnh: `public/images/work/<slug>/`, chân dung ở `public/images/about/portrait.jpg` (đã resize/nén).
- Route: `/` (giới thiệu), `/work`, `/work/[slug]` (`src/components/ProjectDetail/`). Đã xoá `/about`, `/careers`, `/contact`, `/expertise`, `/sample-project`.
- Trang chủ: Preloader → Hero → About → AboutCopy → Stats → FeaturedWork → Experience (CareersList) → Skills (ExpertiseServices) → ContactCards.
- Footer: giữ nguyên hiệu ứng badge rơi, `OBJECTS` vẫn là keyword cũ (user sẽ thay sau).
- Còn lại: điền CONTACT/SOCIAL, thay mặt trước card contact (`public/images/contact/card_front.png` vẫn in chữ BLUNT), thay keyword badge.

## 2. Mục tiêu của user

Biến template thành **portfolio cá nhân** với 2 trang chính:

1. **Trang giới thiệu bản thân:** vào trang là người đọc hiểu user là ai.
2. **Trang project:** hiển thị các project hiện có, bấm vào thì mở **trang chi tiết riêng** của project đó.

**Ràng buộc:** tạm thời **giữ nguyên mọi effect và motion** của template.

## 3. Kết quả phân tích

### Template hiện có đáp ứng mục tiêu chưa?

| Mục tiêu | Hiện trạng | Đánh giá |
|---|---|---|
| Trang giới thiệu | Đang chia ra 2 trang `/` và `/about`. Nội dung viết cho studio ("We", Team) | ⚠️ Bố cục dùng được, cần viết lại nội dung theo giọng cá nhân và gộp thành 1 trang |
| Danh sách project | `/work`, component `Projects` có 10 project, các hàng giãn rộng khi cuộn | ✅ Chỉ cần thay dữ liệu |
| Chi tiết từng project | Mọi project đều link cứng tới `/sample-project` (`src/components/Projects/Projects.js:27`). Trang này viết thẳng nội dung "Ghost Signal" vào code | ❌ Thiếu route động và nguồn dữ liệu |
| Card project trên Home | `FeaturedWork` không có link. Danh sách `PROJECTS` của nó nằm riêng, tách khỏi danh sách trong `Projects.js` | ❌ Dữ liệu bị lặp, card không bấm được |

### Các trang thừa

- `/careers`: xoá (trang tuyển dụng).
- `/expertise`: xoá trang; có thể chuyển `ExpertiseCards` hoặc `ExpertiseServices` sang trang giới thiệu làm mục Skills.
- `/contact`: xoá trang; chuyển `ContactCards` xuống cuối trang giới thiệu.
- `/sample-project`: chuyển thành template `/work/[slug]`.
- `/` và `/about`: gộp làm một.
- Link điều hướng cần rút còn 2 mục ở 2 chỗ: `src/components/Menu/Menu.js` (`LEFT_LINKS`, `RIGHT_LINKS`, `SOCIAL_LINKS`) và `src/components/Footer/Footer.js` (`NAV`, `SOCIAL`, `OBJECTS` là các nhãn rơi, phần brand và legal).

### Các section trên từng trang hiện tại

- **Dùng chung (`src/components/ClientLayout.js`):** Menu (ẩn khi cuộn, overlay trên mobile), Footer (nhãn rơi theo vật lý Matter.js), TransitionProvider (hiệu ứng chuyển trang), ReactLenis.
- **`/` (`src/app/page.js`):** Preloader (chỉ chạy lần đầu) → HeroSpotlight (chữ "Drawn/Weird", tagline, showreel phóng to khi cuộn) → About (headline, hover vào chấm thì bung ảnh) → FeaturedWork (4 card xếp chồng khi cuộn) → Testimonials.
- **`/about`:** SmudgeRevealer (kéo chuột để lộ chữ) → Spotlight (ghim khi cuộn, ảnh bay vào) → AboutCopy (headline, câu chuyện, link /work, ảnh) → Stats (lưới card số liệu) → Team (card lật).
- **`/work`:** Intro (tiêu đề và Callout) → Projects (lưới 10 project) → Outro "Coming soon".
- **`/sample-project`:** Hero (ảnh, tên, Client, Services, mô tả) → Summary → ảnh still → Strategy → Campaign Performance (6 số liệu) → ảnh preview full-width → Execution. Chưa có điều hướng "Next project".
- **`/expertise`:** Hero → ExpertiseCards (card xếp chồng) → ExpertiseServices (danh sách ghim khi cuộn).
- **`/careers`:** Hero → CareersList → Testimonials (lặp lại y hệt Home).
- **`/contact`:** Hero → ContactCards (card lật).

Các component dùng nhiều nơi: `Copy` (hiệu ứng chữ hiện ra hoặc xáo chữ), `Callout` (chú thích viết tay), `SectionNav`, `SectionFooter`. Ảnh nằm trong `public/images/<section>/`.

## 4. Cấu trúc đề xuất (user chưa chốt)

```
/              → Giới thiệu bản thân
                 Preloader → Hero (tên + vai trò) → About headline → AboutCopy
                 → Stats → Skills (từ ExpertiseCards) → Featured Work (có link sang trang chi tiết)
                 → Testimonials (tuỳ chọn) → Contact cards
/work          → Danh sách project (Projects)
/work/[slug]   → Chi tiết project (template từ sample-project, thêm Next project / Back)
src/data/projects.js → nguồn dữ liệu chung cho FeaturedWork, Projects, /work/[slug]
```

Không xoá component trong `src/components/` (Spotlight, SmudgeRevealer, Team…) để giữ lại các effect, kể cả khi không còn trang nào dùng.

## 5. Câu hỏi còn chờ user trả lời

1. Trang giới thiệu đặt ở `/`, hay giữ Home làm landing và để giới thiệu ở `/about`? (Đề xuất: đặt ở `/`.)
2. Giữ hay bỏ Testimonials và Team (card lật)?

## 6. Nguồn nội dung: Notion

- **Trang:** https://app.notion.com/p/Get-to-know-me-252ab190914080cd932bd42836369322
- Đọc trang này bằng web fetch không được, vì Notion dựng nội dung bằng JS nên chỉ nhận về chữ "Notion".
- User **đã kết nối Notion connector** trên claude.ai. Tuy vậy phiên cũ không nạp được công cụ Notion, nên cần một phiên mới.
- **Việc đầu tiên ở phiên mới:** dùng công cụ Notion (`notion-search` / `notion-fetch`) đọc trang trên cùng các trang con và database project. Nếu vẫn không có công cụ Notion, nhờ user export trang ra Markdown & CSV vào thư mục `Port/`.

Thông tin cần lấy:
- **Giới thiệu:** tên, vai trò, tagline, câu chuyện, kỹ năng, số liệu nổi bật, kênh liên hệ và mạng xã hội.
- **Mỗi project:** tên, slug, năm, client, vai trò/dịch vụ, mô tả ngắn, Summary, Strategy, kết quả (số liệu), Execution, ảnh (hero, still, preview, thumbnail).

## 7. Các bước tiếp theo

1. Đọc nội dung từ Notion (mục 6).
2. Chốt 2 câu hỏi ở mục 5 với user.
3. Tạo `src/data/projects.js` và route `src/app/work/[slug]/page.jsx` (thêm `generateStaticParams`), chuyển markup từ `sample-project` sang và dùng lại CSS module của nó.
4. Cho `Projects.js` và `FeaturedWork.js` đọc từ file data chung, card nào cũng link tới `/work/${slug}`.
5. Dựng lại trang giới thiệu theo mục 4, gỡ các trang thừa, sửa Menu và Footer.
6. Điền nội dung thật, thay ảnh, đổi `metadata` trong `src/app/layout.js` (hiện là "BLUNT | Codegrid").
7. Chạy `npm run build` để kiểm tra, rồi mở thử từng trang trên localhost.
