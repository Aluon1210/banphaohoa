# BQP SALAGARDEN

Website giới thiệu sản phẩm pháo hoa Z121 chính hãng và dịch vụ tư vấn, trình diễn
pháo hoa sự kiện của BQP SALAGARDEN. Ứng dụng dùng Next.js App Router, TypeScript,
Tailwind CSS và Three.js.

## Phát triển

```bash
npm ci
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000). Trang chi tiết sản phẩm có dạng
`/san-pham/[slug]`; dữ liệu catalog nằm trong `data/salagardenData.ts`.

## Kho ảnh sản phẩm

Ảnh được phân loại theo từng sản phẩm trong `public/media/products/`:

| Sản phẩm | Thư mục |
| --- | --- |
| Dàn VIP 100 | `dan-vip-100/` |
| Dàn VIP 75 | `dan-vip-75/` |
| Dàn VIP 50 | `dan-vip-50/` |
| Giàn phun viên | `gian-phun-vien/` |
| Giàn nhấp nháy | `gian-nhap-nhay/` |
| Giàn phun hoa | `gian-phun-hoa/` |

Mỗi thư mục có `anh-dai-dien.jpg` hoặc `anh-dai-dien.png` dùng trên website,
`hinh-anh-*.jpg` là ảnh bổ sung, `thong-tin-*.jpg` là ảnh thông tin sản phẩm.
Ảnh bổ sung được lưu để quản lý, chưa tự động hiển thị trên trang sản phẩm.
Thêm ảnh vào đúng thư mục; khi đổi tên ảnh đại diện, cập nhật trường `image`
của sản phẩm tương ứng trong `data/salagardenData.ts`.
Ví dụ: `/media/products/dan-vip-100/anh-dai-dien.jpg`.
Tên thư mục dùng chữ không dấu để đường dẫn dễ sử dụng. Ảnh trích xuất từ PDF
trong `public/images/` được giữ lại làm nguồn; ảnh sản phẩm dùng trên website
đã được gom vào kho riêng ở trên.

## Kiểm tra và triển khai

```bash
npm ci
npm run lint
npm run build
npm run start
```

Dự án dùng npm và `package-lock.json`; không dùng pnpm để cài dependency hoặc build.

`npm run build` tạo bản Next.js standalone và sao chép `public/` cùng `.next/static/`
vào `.next/standalone/`. `npm start` chạy máy chủ standalone đó; đặt biến môi trường
`PORT` và `HOSTNAME` theo cấu hình máy chủ VPS khi cần. Máy chủ cần Node.js
`>=20.9.0`; sau khi build, có thể chạy standalone bằng
`node .next/standalone/server.js`.

Trên VPS, cấu hình DNS cho tên miền trỏ về địa chỉ IP máy chủ, sau đó dùng reverse
proxy như Nginx để chuyển HTTPS về cổng Next.js. Cấp chứng chỉ TLS cho cả tên miền
chính và `www` nếu sử dụng cả hai; cấu hình DNS/TLS không được tự động tạo bởi
`next.config.ts`.

Để gửi yêu cầu báo giá qua email, cấu hình các biến môi trường runtime
`SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` và
`QUOTE_EMAIL_TO`. Thông thường SMTP cổng `465` dùng `SMTP_SECURE=true`, còn cổng
`587` dùng `SMTP_SECURE=false`. Không đưa thông tin xác thực email vào mã nguồn
hoặc Git.

Để nhận thông báo yêu cầu báo giá/tư vấn qua Zalo Bot, cấu hình `ZALO_BOT_TOKEN`
và `ZALO_CHAT_ID` trong môi trường runtime hoặc `.env.local` khi phát triển.
Không đưa token vào mã nguồn hoặc Git. Nếu website chạy trên VPS, cần khai báo
hai biến này trên VPS và khởi động lại ứng dụng sau khi đổi cấu hình.

Biểu mẫu gửi email trước, sau đó gửi thông báo Zalo. Nếu Zalo chưa cấu hình hoặc
gửi thất bại, email vẫn được gửi và website sẽ báo rõ tình trạng gửi Zalo để
tránh khách gửi lại yêu cầu chỉ vì thông báo bot lỗi. Tin nhắn được gửi theo API
`sendMessage` của Zalo Bot.
