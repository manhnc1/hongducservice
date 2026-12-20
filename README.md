# Website Hồng Đức (hongducservice.vn) – giao diện mới

Website tĩnh, song ngữ Việt – Anh (bản tiếng Anh ở `/en/`), dựng bằng [Astro](https://astro.build). Nội dung giữ nguyên từ website cũ hongducservice.vn (tải ngày 20/12/2026): toàn bộ 23 trang, giữ nguyên đường dẫn cũ, logo, hình ảnh và các ảnh biểu phí. Thêm trang **Bảng giá 2026–2027** (lấy từ bảng báo phí PDF của Hồng Đức, có công cụ ước tính phí).

## Chạy thử trên máy

```bash
npm install
npm run dev      # mở http://localhost:4321
npm run build    # xuất trang tĩnh ra thư mục dist/
```

Thư mục `dist/` có sẵn trong gói zip; mở bằng bất kỳ web server tĩnh nào (ví dụ `npx serve dist`).

## Đưa lên GitHub Pages

1. Tạo repo (nên để private nếu chưa công khai), đẩy toàn bộ thư mục này lên nhánh `main`.
2. Vào **Settings › Pages › Build and deployment**, chọn **Source: GitHub Actions**.
3. Mỗi lần push, workflow `.github/workflows/deploy.yml` tự build và đăng tại `https://<tài-khoản>.github.io/<tên-repo>/`.

Khi trỏ tên miền riêng hongducservice.vn: xóa dòng `BASE_PATH` trong workflow, đặt `SITE: https://hongducservice.vn`, thêm tên miền trong Settings › Pages.

## Cấu trúc nội dung

| Tệp | Nội dung |
|---|---|
| `src/data/trang.json` | Nội dung 23 trang lấy từ web cũ; trường `x` là tiếng Việt, `xe` là bản dịch tiếng Anh |
| `src/data/site.ts` | Tên công ty, địa chỉ, hotline, Zalo, email, menu |
| `src/data/bang-gia.json` | Bảng giá 2026–2027 (đơn vị: đồng) |
| `public/images/trang-cu/` | Hình ảnh tải từ web cũ |
| `src/components/` | Khuôn trang chủ, trang dịch vụ, bảng giá, liên hệ (dùng chung cho 2 ngôn ngữ) |
| `src/i18n.ts` | Chữ giao diện tiếng Việt/tiếng Anh |

Sửa nội dung: chỉnh `trang.json` hoặc `site.ts`, rồi push lại.

## Lưu ý

- Form liên hệ là trang tĩnh nên nút "Gửi yêu cầu" mở ứng dụng email của khách. Muốn nhận form trực tiếp, cần nối dịch vụ form (Formspree, Google Forms…).
- Hình brochure MISA lấy từ trang Đại lý liên kết của web cũ; nên xác nhận với MISA về việc dùng logo, hình ảnh.
