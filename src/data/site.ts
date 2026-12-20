// Thông tin lấy nguyên văn từ website cũ hongducservice.vn (trang chủ, chân trang, trang Liên hệ)
export const congTy = {
  ten: 'CÔNG TY TNHH THƯƠNG MẠI DỊCH VỤ TƯ VẤN ĐẠI LÝ THUẾ HỒNG ĐỨC',
  diaChi: 'P.903, Tầng 9, Tòa nhà Diamond Plaza, 34 Lê Duẩn, Phường Sài Gòn, Thành phố Hồ Chí Minh',
  hotline: ['0984 791 588', '0979 287 889', '0934 167 639'],
  zalo: ['0979 287 889', '0934 167 639'],
  email: 'dichvuhongduc99@gmail.com',
  website: 'hongducservice.vn',
};
export const tel = (s: string) => 'tel:' + s.replace(/\s/g, '');
export const zaloUrl = (s: string) => 'https://zalo.me/' + s.replace(/\s/g, '');

export const menu = [
  { ten: 'Giới thiệu', path: 'gioi-thieu', con: ['gioi-thieu/tong-quan', 'gioi-thieu/kinh-doanh'] },
  { ten: 'Kế toán tài chính', path: 'ke-toan-tai-chinh', con: [
    'ke-toan-tai-chinh/dich-vu-ke-toan-thue', 'ke-toan-tai-chinh/dich-vu-ke-toan-truong',
    'ke-toan-tai-chinh/dich-vu-tai-chinh-tin-dung-doanh-nghiep', 'ke-toan-tai-chinh/dich-vu-kiem-toan',
    'ke-toan-tai-chinh/dich-vu-tu-van-thue', 'ke-toan-tai-chinh/thiet-lap-he-thong-tai-chinh-doanh-nghiep'] },
  { ten: 'Pháp lý doanh nghiệp', path: 'dich-vu-doanh-nghiep', con: [
    'dich-vu-doanh-nghiep/dich-vu-lien-quan-cong-ty-va-nguoi-dai-dien-nuoc-ngoai',
    'dich-vu-doanh-nghiep/dich-vu-thanh-lap-cong-ty-von-nuoc-ngoai',
    'dich-vu-doanh-nghiep/dich-vu-thanh-lap-cong-ty-von-trong-nuoc'] },
  { ten: 'Đại lý liên kết', path: 'dai-ly-lien-ket', con: [
    'dai-ly-lien-ket/phan-mem-quan-ly-ke-toan-tai-chinh-misa-amis-misa-sme-net',
    'dai-ly-lien-ket/phan-mem-hoa-don-dien-tu-misa-meinvoice',
    'dai-ly-lien-ket/phan-mem-xu-ly-hoa-don-dau-vao-misa-inbot',
    'dai-ly-lien-ket/phan-mem-chu-ky-so-misa-esign',
    'dai-ly-lien-ket/phan-mem-quan-ly-bhxh-amis',
    'dai-ly-lien-ket/phan-mem-quan-ly-thue-thu-nhap-ca-nhan-amis'] },
];
export const baiViet = [
  'thanh-lap-cong-ty-von-nuoc-ngoai-theo-giay-phep-dau-tu-nuoc-ngoai',
  'thanh-lap-cong-ty-von-nuoc-ngoai-chuyen-nhuong-100-tu-von-trong-nuoc',
];
