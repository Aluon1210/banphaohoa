# DESIGN SYSTEM — BQP SALAGARDEN

Hệ thống thiết kế giao diện thương hiệu cho **CÔNG TY TNHH TỔ CHỨC SỰ KIỆN PHÁO HOA BQP SALAGARDEN**.

---

## 1. Bảng Màu Thương Hiệu (Brand Palette)

Áp dụng bảng màu xanh dương và trắng, thống nhất với giao diện hiện tại:

| Vai trò | Tên màu | Mã HEX | Mô tả & Cách ứng dụng |
| :--- | :--- | :--- | :--- |
| **Primary** | **Xanh dương hoàng gia (Royal Blue)** | `#0038B8` | Màu nhận diện chính cho header, CTA, các khối điểm nhấn và trạng thái tương tác. |
| **Accent** | **Xanh dương nhạt** | `#AFC9F5` | Điểm nhấn chữ, icon và viền trên nền xanh đậm. |
| **Background / Text** | **Trắng** | `#FFFFFF` | Nền các khu vực nội dung, chữ tương phản trên nền xanh. |

### Quy tắc tương phản (Contrast Rules)
- **Trên nền xanh dương (`#0038B8`):**
  - Tiêu đề, icon và văn bản: **Trắng (`#FFFFFF`)** hoặc **Xanh dương nhạt (`#AFC9F5`)**
  - CTA dùng gradient xanh dương, chữ trắng.
- **Trên nền trắng (`#FFFFFF`):**
  - Tiêu đề & nhãn: **Xanh dương hoàng gia (`#0038B8`)**
  - Văn bản nội dung: `#182133` (Ink) hoặc `#4E5867` (Muted Ink)
  - CTA dùng gradient xanh dương, chữ trắng.

---

## 2. Hệ Thống Typography & Font Chữ

- **Font chữ chính:** `Be Vietnam Pro` (tối ưu tiếng Việt với đầy đủ dấu thanh điệu, hiển thị sắc nét trên Retina & Mobile).
- **Scale tỷ lệ kích thước:**
  - `Hero H1`: `clamp(28px, 3.4vw, 44px)` + `em`: `clamp(44px, 4.8vw, 62px)`
  - `Section H2`: `clamp(30px, 3.6vw, 44px)`
  - `Card Title H3`: `18px - 24px`
  - `Body Copy`: `14px - 15px`, line-height `1.75 - 1.8`
  - `Eyebrow / Badge`: `10px - 11px`, font-weight `700`, letter-spacing `0.12em`

---

## 3. Hiệu Ứng 3D Fireworks (Three.js)

- **Công nghệ:** `@react-three/fiber` & `@react-three/drei` trên nền `three.js`.
- **Mô phỏng vật lý:**
  - Bung tỏa hình cầu 3D đồng đều (Archimedes/Fibonacci sphere projection).
  - Trọng lực thực tế ($g \approx 0.42$) kéo tia sáng rơi tự nhiên sau khi bung tỏa.
  - Lực cản không khí ($drag = 0.28$) giảm tốc độ tỏa nở tự nhiên.
  - Hiệu ứng nhấp nháy lấp lánh (sparkle twinkle) theo chu kỳ sóng sin.
  - Hạt sáng xanh dương và trắng (`Sparkles`) trôi nhẹ nhàng trong không gian.
- **Tối ưu Production:** Bắt buộc dynamic import `dynamic(() => import('@/components/Fireworks3D'), { ssr: false })` không làm gián đoạn SSR và hoạt động mượt mà trên môi trường Linux VPS `standalone`.

---

## 4. Tối Ưu Chuyển Đổi (CRO - Conversion Rate Optimization)

- **Sticky Header:** Hotline `0395 952 325` luôn trong tầm với của người dùng ở mọi vị trí cuộn.
- **Thẻ Card Sản Phẩm 2 Hành Động:**
  - *Xem Chi Tiết:* Điều hướng sang trang sản phẩm chuyên sâu (`/san-pham/[slug]`).
  - *Nhận Báo Giá:* Cuộn mượt xuống Form và tự động chọn chính xác sản phẩm đó trong dropdown mà không cần tải lại trang.
- **Hồ Sơ Pháp Lý Minh Bạch:** Hiển thị rõ MST `0402356447`, Giám đốc Bùi Thị Lý, Hội viên YBA Danang và 2 địa chỉ kho bãi thực tế, tạo dựng lòng tin tối đa.
- **Form Đặt Hàng Trực Tuyến:** Tối giản 4 trường thiết yếu, phản hồi tức thì với nút kết nối Hotline & Zalo 24/7.

## 5. Hệ thống đổ bóng và vùng hiển thị

- Dùng `--shadow-card` cho thẻ nội dung thông thường và `--shadow-card-raised` cho trạng thái hover/được chọn; giữ độ phủ bóng rõ ở cả hai cạnh bên, không chỉ phía dưới.
- Dùng `--shadow-panel` cho ảnh lớn, hộp thoại và bảng nội dung; `--shadow-feature` chỉ dành cho khối nổi bật như ảnh hero.
- Các lớp hiệu ứng cuộn không giữ `clip-path` sau khi kết thúc, để bóng của phần tử và nội dung con không bị cắt.
- Giữ lề ngoài mobile đồng nhất 8px; tránh cộng thêm padding ngang lồng nhau ở lưới thẻ. Bóng thẻ được phép lan trong khoảng lề này.
