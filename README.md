# Kho tranh online · Bé Tô Màu

App Bé Tô Màu đọc file `catalog.json` trong repo này mỗi khi có mạng. Tranh có trong `catalog.json` sẽ hiện trong app, bé chạm vào là tải về và tô được cả khi không có mạng. Thêm tranh ở đây không cần ra bản app mới. Repo phải để **công khai (public)**.

## Thêm một tranh

1. **Chuẩn bị ảnh:** ảnh nét đen trên nền trắng hoặc nền trong suốt, nét viền liền và đậm, không có bóng xám. Nên dùng ảnh vuông 1024×1024, dưới 3 MB. Đặt tên file bằng chữ thường không dấu, nối bằng dấu gạch ngang, ví dụ `ong-gia-noel.png`.
2. **Tải ảnh lên:** mở thư mục `pictures`, bấm **Add file → Upload files**, kéo ảnh vào rồi bấm **Commit changes**. Nếu tranh có tiếng kêu, tải kèm file `.mp3` cùng tên, ví dụ `ong-gia-noel.mp3`.
3. **Khai báo tranh:** mở `catalog.json`, bấm biểu tượng bút chì để sửa, rồi thêm một khối vào trong `"pictures": [ ... ]`:

   ```json
   {
     "id": "ong-gia-noel",
     "file": "pictures/ong-gia-noel.png",
     "sound": "pictures/ong-gia-noel.mp3",
     "category": "noel",
     "names": {
       "vi": "Ông già Noel",
       "en": "Santa Claus",
       "zh": "圣诞老人",
       "ja": "サンタさん",
       "ko": "산타 할아버지",
       "th": "ซานตาคลอส"
     }
   }
   ```

   - Giữa hai khối tranh phải có dấu phẩy `,`. Sau khối cuối cùng thì không có dấu phẩy.
   - Không có tiếng kêu thì xóa dòng `"sound"`. App vẫn đọc tên tranh bằng giọng của máy.
   - `category` là mục trong app: `animals` (Con vật), `food` (Đồ ăn), `vehicles` (Xe cộ), `nature` (Thiên nhiên), `tet` (Tết), `noel` (Noel). Ghi tên khác thì tranh nằm trong mục "Mới".
   - `id` không được trùng với tranh khác.
4. Bấm **Commit changes**. Vào tab **Actions**: dấu tích xanh là `catalog.json` hợp lệ, dấu X đỏ thì bấm vào để xem dòng báo lỗi (ví dụ thiếu dấu phẩy, sai tên file).

App thấy tranh mới khi bé mở app, hoặc khi quay lại app sau lúc thu nhỏ. GitHub có thể giữ bản `catalog.json` cũ tối đa khoảng 5 phút.

## Sửa tranh đã đăng

Tải ảnh mới đè lên ảnh cũ, rồi trong `catalog.json` thêm hoặc đổi `"v": "2"` ở khối của tranh đó, để app tải lại ảnh thay vì dùng bản cũ. Máy đã tải tranh từ trước vẫn giữ bản cũ.

## Thêm mục mới

Muốn có mục ngoài 6 mục sẵn có, khai báo trong `"categories"`:

```json
"categories": [
  { "id": "bien", "emoji": "🌊", "names": { "vi": "Biển", "en": "Sea", "zh": "大海", "ja": "うみ", "ko": "바다", "th": "ทะเล" } }
]
```

Rồi ghi `"category": "bien"` cho các tranh thuộc mục đó. Mục chỉ hiện khi có ít nhất một tranh.

## Xóa tranh

Xóa khối của tranh trong `catalog.json`. Máy đã tải tranh vẫn giữ để bé tô tiếp.

## Chính sách quyền riêng tư

`privacy.html` là bản công khai của chính sách quyền riêng tư để khai báo với Google Play. Khi bật GitHub Pages cho repo, địa chỉ là `https://<tên-tài-khoản>.github.io/kids-coloring-content/privacy.html`.
