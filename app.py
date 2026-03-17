from flask import Flask, render_template, request, jsonify
from datetime import datetime

app = Flask(__name__)

# Thông tin sân banh
SAN_BANH_INFO = {
    "ten": "Sân Banh Alaska",
    "dia_chi": "558/52 Bình Quới, Phường 28, Bình Thạnh, TP.HCM",
    "dien_thoai": "0901 234 567",
    "email": "alaska.football@gmail.com",
    "gio_mo_cua": "mở cửa 24/24 từ thứ 2 đến CN",
    "facebook": "https://www.facebook.com/san.banh.alaska",
    "mo_ta": "Sân banh Alaska – Địa điểm tổ chức các trận cầu đỉnh cao tại Bình Quới. Cỏ nhân tạo cao cấp, hệ thống đèn LED hiện đại, phòng thay đồ sạch sẽ và không gian thoáng mát."
}

LOAI_SAN = [
    {
        "ten": "Sân 5 Người",
        "so_luong": 4,
        "gia_sang": "300,000",
        "gia_chieu": "300,000",
        "gia_toi": "300,000",
        "mo_ta": "Sân cỏ nhân tạo tiêu chuẩn, phù hợp cho nhóm bạn bè hoặc gia đình.",
        "icon": "⚽"
    },
    {
        "ten": "Sân 7 Người",
        "so_luong": 1,
        "gia_sang": "900,000",
        "gia_chieu": "900,000",
        "gia_toi": "900,000",
        "mo_ta": "Sân rộng lý tưởng cho các giải đấu nhỏ và thi đấu giao hữu.",
        "icon": "🏆"
    },
]

DICH_VU_THE_THAO = [
    {"ten": "Thuê Cầu", "mo_ta": "không cần trình độ chỉ cần hòa đồng vui vẻ", "icon": "⚽"},
    {"ten": "Kiếm Kèo", "mo_ta": "Hỗ trợ kết nối, tìm kiếm đối thủ và đồng đội nhanh chóng, phù hợp trình độ", "icon": "🤝"},
]

DANH_GIA = [
    {
        "ten": "Dũng Nguyễn",
        "sao": 5,
        "noi_dung": "Sân đẹp. Mình đá đây nhiều lần rồi. Bị cái sân nằm ở tuốt trong sâu ở Bình Quới á, nên đường đi có vẻ ghê ghê nhưng đi nhiều thì thích lắm. Sân giá rẻ phải chăng. Có chỗ giữ xe to.",
        "ngay": "2 năm trước",
        "avatar": "DN"
    },
    {
        "ten": "HOÀI DIỆP",
        "sao": 5,
        "noi_dung": "Mình chỉ đi ngang qua nên không biết, nhưng giữa lòng thành phố mà có sân chơi thể thao thì quá tuyệt vời...",
        "ngay": "3 năm trước",
        "avatar": "HD"
    },
    {
        "ten": "Thảo Ngân Phạm",
        "sao": 5,
        "noi_dung": "Sân dễ kím, 3 sân nhỏ 1 sân lớn. Chú dth lắm nha quý dị. Giữ xe 5k/1c.",
        "ngay": "2 năm trước",
        "avatar": "TN"
    },
    {
        "ten": "P H",
        "sao": 5,
        "noi_dung": "Sân bóng mới chỗ ngồi rộng mát mẻ yên tĩnh.. chủ dui dẻ giá cả hợp lý nên trải nghiệm....",
        "ngay": "2 năm trước",
        "avatar": "PH"
    },
]

DICH_VU_KHAC = [
    {"ten": "Thuê Trọng Tài", "gia": "200,000", "don_vi": "trận", "icon": "🚩"}
]

@app.route('/')
def index():
    return render_template('index.html',
                           info=SAN_BANH_INFO,
                           loai_san=LOAI_SAN,
                           dich_vu_the_thao=DICH_VU_THE_THAO,
                           danh_gia=DANH_GIA,
                           dich_vu=DICH_VU_KHAC,
                           year=datetime.now().year)

@app.route('/dat-san', methods=['POST'])
def dat_san():
    data = request.json
    # Trong thực tế sẽ lưu vào database
    return jsonify({
        "success": True,
        "message": f"Đặt sân thành công! Chúng tôi sẽ liên hệ với bạn qua số {data.get('sdt', '')} sớm nhất."
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)
