export type Lang = 'vi' | 'en';
export const baseUrl = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : import.meta.env.BASE_URL + '/';
/** Đường dẫn theo ngôn ngữ: vi ở gốc, en dưới /en/ */
export const href = (lang: Lang, path = '') => `${baseUrl}${lang === 'en' ? 'en/' : ''}${path}${path ? '/' : ''}`;
export const asset = (p: string) => `${baseUrl}${p}`;

const dict = {
  home: ['Trang chủ', 'Home'],
  pricing: ['Bảng giá', 'Pricing'],
  contact: ['Liên hệ', 'Contact'],
  zaloCta: ['Tư vấn qua Zalo', 'Chat on Zalo'],
  call: ['Gọi', 'Call'],
  tagline: ['Tư vấn đại lý thuế · Kế toán tài chính', 'Tax agent · Financial accounting'],
  skip: ['Bỏ qua điều hướng', 'Skip to content'],
  address: ['Địa chỉ', 'Address'],
  phone: ['Điện thoại', 'Phone'],
  rights: ['Bảo lưu mọi quyền.', 'All rights reserved.'],
  readMore: ['Xem chi tiết', 'Learn more'],
  readPost: ['Đọc bài', 'Read article'],
  gallery: ['Hình ảnh', 'Gallery'],
  feeImg: ['Biểu phí dịch vụ — bấm để phóng to', 'Service fee table — click to enlarge'],
  needAdvice: ['Cần tư vấn?', 'Need advice?'],
  needAdviceText: ['Liên hệ Hồng Đức để được báo phí theo từng trường hợp cụ thể.', 'Contact Hong Duc for a quote tailored to your case.'],
  onThisPage: ['Trong mục này', 'In this section'],
  companyName: ['Công ty TNHH Thương mại Dịch vụ Tư vấn Đại lý Thuế Hồng Đức', 'Hong Duc Tax Agent Consulting Trading Services Co., Ltd.'],
  addressFull: ['P.903, Tầng 9, Tòa nhà Diamond Plaza, 34 Lê Duẩn, Phường Sài Gòn, Thành phố Hồ Chí Minh', 'Room 903, 9th Floor, Diamond Plaza, 34 Le Duan, Sai Gon Ward, Ho Chi Minh City'],
  viOnlyNote: ['', 'Fee tables shown as images are in Vietnamese. Contact us for an English quotation.'],
} as const;
export const t = (lang: Lang, k: keyof typeof dict) => dict[k][lang === 'vi' ? 0 : 1];
