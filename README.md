# Cơ thể và thực phẩm

Trang web tương tác với mô hình cơ thể người 3D: chọn một trong 16 bộ phận để xem chất dinh dưỡng, món ăn và mức bằng chứng, hoặc chọn một trong 72 món để xem nó liên quan tới bộ phận nào.

**Xem trang:** https://geminitt.github.io/body-food-3d/

## Chạy trên máy

```bash
python3 -m http.server 8000
```

Mở http://localhost:8000. Mở thẳng `index.html` sẽ không tải được mô hình.

## Các tệp

| Tệp | Nội dung |
| --- | --- |
| `index.html` | Bố cục và kiểu dáng |
| `app.js` | Mô hình 3D (three.js 0.147) và tương tác |
| `data.js` | Bộ phận, chất, món ăn, mức bằng chứng |
| `body.json` | Lưới 3D đã rút gọn |

## Ghi công và giấy phép mô hình

`body.json` được tạo từ BodyParts3D, © The Database Center for Life Science, giấy phép [CC BY-SA 2.1 Japan](https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en). Thay đổi: rút gọn lưới, làm mịn bề mặt da, dựng thêm tuyến giáp và móng. Tệp này dùng cùng giấy phép.

## Lưu ý

Nội dung chỉ để tham khảo, chưa đầy đủ và không thay lời khuyên y tế. Mức bằng chứng do trang tự xếp.
