# Personal Portfolio — Nguyen Trung Kien (ReactJS)

Trang web cá nhân của **Nguyễn Trung Kiên** (sinh viên Khoa học Máy tính & Vật lý, VNUHCM - University of Science), được chuyển đổi từ phiên bản HTML/CSS/JS thuần sang **React + Vite + Tailwind CSS v4** cho học phần **Phát triển ứng dụng web (`PHY10615`)**. Ứng dụng giữ nguyên phong cách trực quan ban đầu đồng thời bổ sung bộ lọc dự án, tích hợp GitHub REST API, trình phát nhạc 3D hỗ trợ bàn phím, form liên hệ có kiểm tra dữ liệu và chuẩn truy cập **WCAG AA**.

- **Repository GitHub:** https://github.com/NguyenTrungKien-Kos/web-ca-nhan-reactjs
- **Link Production (Vercel):** https://web-ca-nhan-reactjs.vercel.app
- **Tài khoản demo:** Không yêu cầu đăng nhập *(trang portfolio công khai)*

---

## Các phần chính trên trang

- **Giới thiệu (`Hero` + `Header`):** Thanh điều hướng responsive (desktop & menu mobile đóng bằng `Escape`), có skip link `"Skip to main content"`.
- **Dự án (`ProjectsSection`) & `GitHub Repositories`:** Bộ lọc dự án theo công nghệ và danh sách repository tải trực tiếp từ GitHub REST API.
- **Bài viết (`BlogSection`), Trình phát nhạc 3D (`MusicPlayerSection`) & `ContactSection`:** Carousel kéo/cuộn ngang bằng bàn phím, trình phát `.mp3` 4 bài kèm fallback ảnh bìa, và form liên hệ có kiểm tra dữ liệu.

---

## Công nghệ và phiên bản chính

| Thành phần | Phiên bản (`package.json`) | Vai trò |
|---|---|---|
| **React & React DOM** | `^19.3.1` | Xây dựng giao diện theo component, hooks (`useState`, `useEffect`, `useRef`, `useCallback`) |
| **Vite** | `^8.4.0` | Bundler và dev server (`@vitejs/plugin-react` `^6.3.0`) |
| **Tailwind CSS** | `^4.3.5` | Styling responsive utility-first (`@tailwindcss/vite` `^4.3.5`) |
| **Lucide React** | `^1.89.0` | Icon SVG sắc nét, hỗ trợ `aria-hidden` |
| **Oxlint** | `^1.94.0` | Linter kiểm tra lỗi & quy tắc React Hooks |
| **GitHub Actions** | Workflow `CI` | Tự động chạy `npm ci`, `npm run lint`, `npm run build` trên Node.js `22` |

---

## Hướng dẫn chạy ở local

- **Yêu cầu môi trường:** Node.js `22` (theo cấu hình CI trong `.github/workflows/ci.yml`) và `npm`.
- **Biến môi trường & Cơ sở dữ liệu:** Project thuần frontend, **không** sử dụng `.env` hay cơ sở dữ liệu cục bộ.

```bash
# 1. Clone repository
git clone https://github.com/NguyenTrungKien-Kos/web-ca-nhan-reactjs.git
cd web-ca-nhan-reactjs

# 2. Cài đặt dependencies đúng theo package-lock.json
npm ci

# 3. Chạy ứng dụng ở chế độ phát triển
npm run dev

# 4. Build bản production và xem trước cục bộ
npm run build
npm run preview
```

---

## Kiểm thử & Kiểm tra chất lượng

*(Bài thực hành ReactJS tập trung vào lint, production build và kiểm thử thủ công trên trình duyệt/Accessibility; chưa sử dụng Vitest/Playwright).*

```bash
# Kiểm tra quy tắc mã nguồn bằng Oxlint (kỳ vọng: 0 errors, 0 warnings)
npm run lint

# Kiểm tra đóng gói production ra thư mục dist/
npm run build
```

---

## Checklist tính năng (theo yêu cầu PHY10615 – Buổi 5 & Buổi 6)

- [x] **HTML5 ngữ nghĩa:** Sử dụng đúng `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>` xuyên suốt các component.
- [x] **Responsive & WCAG AA:** Tương thích Mobile (`375px`), Tablet (`768px`), Desktop (`1280px`); lớp phủ tối giữ độ tương phản chữ `#f9f9f9`; có skip link và `:focus-visible`.
- [x] **JSX, Component, `props`, `state`, danh sách + `key`:** Tách 9 component rõ ràng; render danh sách bằng `.map()` với `id` duy nhất làm `key`.
- [x] **Controlled Form có validation (`ContactSection`):** Kiểm tra `name` (>= 2 ký tự), `email` (đúng định dạng), `message` (>= 10 ký tự), báo lỗi bằng `aria-invalid` & `role="alert"`.
- [x] **`useEffect` và hàm cleanup:** Dùng trong `Header` (`keydown` Escape), `NeonClickEffect` (`removeEventListener`, `clearTimeout`), `MusicPlayerSection` (`ended`, `audio.pause()`), `useGithubRepos` (`AbortController`).
- [x] **Custom Hook & API 4 trạng thái:** `useGithubRepos` + `GithubReposSection` xử lý đủ `loading`, `error` (có nút **Thử lại**), `empty`, `success`.
- [x] **Tailwind CSS v4:** Cấu hình qua `@tailwindcss/vite` và `@import "tailwindcss"`.
- [x] **Truy cập bằng bàn phím:** Điều hướng `Tab`/`Shift+Tab` toàn trang, `Enter`/`Space` kích hoạt nút lọc, `ArrowLeft`/`ArrowRight` điều khiển Blog và Music Player.
- [x] **Quy trình Git & CI:** Nhánh `feature/react-migration`, Pull Request #1 với CI xanh (`oxlint` + `vite build`) đã merge vào `main`.
- [x] **Nhật ký sử dụng AI:** Có tệp [AI_LOG.md](./AI_LOG.md) khai báo trung thực theo Mức 3.
- [x] **Deploy công khai lên Vercel:** Đã triển khai từ nhánh `main` (Preset: `Vite`, Output: `dist`) và kiểm tra hoạt động ở cửa sổ ẩn danh.

---

## Quyết định kỹ thuật & Giới hạn đã biết

### Quyết định kỹ thuật
1. **Dùng `useRef` cho trạng thái không cần render lại:** Trong `BlogSection` (tọa độ kéo chuột) và `MusicPlayerSection` (phần tử `<audio>`), sử dụng `useRef` giúp tránh re-render liên tục mỗi khung hình khi người dùng kéo chuột hoặc đồng bộ trình phát nhạc.
2. **Tách Custom Hook `useGithubRepos` kèm `AbortController`:** Tách logic gọi GitHub API ra khỏi UI để component chỉ tập trung hiển thị 4 trạng thái, đồng thời hủy request cũ khi người dùng bấm **Thử lại** liên tiếp hoặc rời trang.
3. **Tôn trọng tùy chọn `prefers-reduced-motion`:** Cả CSS (`src/index.css`) lẫn JS (`NeonClickEffect.jsx`, `BlogSection.jsx`) đều kiểm tra `prefers-reduced-motion: reduce` để tắt hiệu ứng hạt neon và cuộn mượt cho người dùng nhạy cảm với chuyển động.

### Giới hạn đã biết
1. **Giới hạn GitHub REST API (Rate Limit):** Gọi API công khai phía client không dùng token bị giới hạn khoảng `60 request/giờ` theo IP; ứng dụng xử lý HTTP `403` bằng thông báo lỗi tiếng Việt kèm nút **Thử lại**.
2. **Form liên hệ (`ContactSection`):** Hiện thực kiểm tra dữ liệu và mô phỏng gửi thành công ở frontend (chưa kết nối backend gửi email thật như EmailJS/Resend/API riêng).
3. **Liên kết bài viết Blog (`portfolioData.js`):** 5 bài viết mẫu hiện sử dụng `link: '#'` nên hiển thị dạng thẻ tĩnh (không tạo link `#` chết gây rối thứ tự phím `Tab`).

---

## Nhật ký sử dụng AI

Chi tiết quá trình sử dụng AI theo **Mức 3 (AI cộng tác)** xem tại: [AI_LOG.md](./AI_LOG.md).