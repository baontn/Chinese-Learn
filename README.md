# Sơ đồ từ vựng tiếng Trung

Tra một chữ Hán → xem **10 từ liên quan nhất** dưới dạng sơ đồ tư duy, kèm **âm Hán Việt**, nghĩa tiếng Việt và **thứ tự nét viết** (có hoạt họa và chế độ tập viết).

- Gõ chữ Hán (通), pinyin (tong) hoặc âm Hán Việt (thông).
- Chạm một từ để xem chi tiết; “Mở rộng sơ đồ” để đi tiếp từ từ đó.
- Màu viền theo cấp HSK.

## Chạy

```
npm install      # chỉ cần khi muốn tạo lại dữ liệu
npm start        # http://localhost:8080
```

Web là trang tĩnh trong `web/` (có thể đưa lên GitHub Pages). Dữ liệu đã được tạo sẵn trong `web/data/`; tạo lại bằng `npm run build:data`.

## Nguồn dữ liệu
CC-CEDICT (từ điển), jieba (tần suất để xếp hạng), HSK 3.0, hanviet-pinyin-words + Unihan (Hán Việt), Make Me a Hanzi / Hanzi Writer (nét viết).
Nghĩa tiếng Việt được dịch tự động từ nghĩa tiếng Anh khi có mạng (kết quả được lưu cache); không có mạng vẫn xem được nghĩa tiếng Anh.
