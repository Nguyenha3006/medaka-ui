export type Muc = "ro" | "hoi" | "xem";                       // Lỗi rõ | Cần hỏi | Cần xem lại
export type KetQuaXem = "dung_la_loi" | "hoi_doi" | "bao_nham" | "khong_cua_doi";
export type Huong = "dat" | "yeu_cau_bo_sung" | "khong_dat_hoac_qua_han" | "bao_cao_sau_xet_chon";
export type TrangThai = "may_chua_xong" | "chua_xem" | "dang_xem" | "cho_quyet" | "can_quyet_lai" | "dat" | "yeu_cau_bo_sung" | "khong_dat" | "qua_han" | "khong_dat_hoac_qua_han" | "bao_cao_sau_xet_chon";
export type KetQuaHoiDong = "duoc_chon" | "khong_duoc_chon" | "khong_dat" | "qua_han";
export type Khung = [number, number, number, number];         // x0, y0, x1, y1 theo phần của trang, từ 0 tới 1

export interface Nguon { id: string; ho_so: string | null; tep: string | null; trang: number | null; trich: string | null; chu: string; bam: string | null; co_anh: boolean; to_sang: Khung[] }
export interface CanhBao { id: string; loai: string; muc: Muc; ten: string; tom_tat: string; sua: string; hoi: string; vao_thu: boolean; nguon: Nguon[]; chon_so: string[]; danh_gia: { id: string; ket_qua: KetQuaXem; nguoi: string; luc: string; so_sai: string[] } | null }
export interface LoiNguoiThem { id: string; noi_dung: string; tep: string; trang: number; nguoi: string; luc: string; xu_ly: "dung_la_loi" | "hoi_doi" }
export interface QuyetDinh { id: string; huong: Huong; vi_sao: "qua_han" | "khong_dat" | null; nguoi: string; luc: string; ly_do: string; ly_do_cho_qua: string | null; thu_may: string | null; thu_duyet: string | null }
export interface HoSo { ho_so: string; ten: string; phien_ban: number; trang_thai: TrangThai; dau: string; da_xem: number; huong: Huong[]; tep: { ten: string; bam: string; so_trang: number | null }[]; canh_bao: CanhBao[]; nguoi_them: LoiNguoiThem[]; quyet_dinh: QuyetDinh[]; con_loi: string[]; thu: string | null; ai_loi: boolean; bo_sung: { da_dung: number; toi_da: number; so_ngay: number; het: boolean; han: string | null; tre: boolean } }

export interface May { co_khoa: boolean; chuong_trinh: string }
export interface MucDanhSach { ho_so: string; ten: string; phien_ban: number; so_muc: Record<Muc, number>; da_xem: number; trang_thai: TrangThai; so_canh_bao: number; so_nguoi_them: number; bao_cao: boolean }

export type OBuoc = "xong" | "dang" | "chua" | "bo_qua";
export interface DongTong { ho_so: string; ten: string; phien_ban: number; ai: string; viec: string; han: string | null; tre: boolean; xong: boolean; trang: string; tien_do: OBuoc[] }   // tien_do có 10 ô, đúng thứ tự 10 bước

export interface Luat { ten: string; bam: string; trang_thai: "chua_duyet" | "da_duyet" | "da_doi"; so_ho_so: number; duyet: { nguoi: string; luc: string } | null; nhom: { ten: string; dong: { ten: string; gia_tri: string; nguon: string }[] }[]; chua_noi: string[] }
export interface GiamKhao { khoa: string; ten: string; don_vi: string; email: string; chuyen_mon: string; khai_bao: string; du_lieu_thu: boolean; dang_giao: string[] }
export interface BoTaiLieu { phien_ban: number; bam: string; trang_thai: "cho_duyet" | "can_duyet_lai" | "da_duyet"; duyet: { nguoi: string; luc: string } | null }
export interface PhanCong { phien_ban: number; bam: string; toi_thieu: number; trang_thai: "cho_phan_cong" | "can_giao_lai" | "da_phan_cong"; doi: string[]; giam_khao: { khoa: string; ten: string; don_vi: string; hop: string[]; dang_giao: string[]; lien_quan: { chu: string; noi: string; trich: string | null }[]; khai: string; chon: boolean; ly_do: string | null }[]; giao: { id: string; nguoi: string; luc: string; ds: { ten: string; ly_do: string | null }[] } | null }
export interface Diem { id: string; tep: string; nguoi: string; luc: string; du_lieu_thu: boolean; trang_thai: "da_gop" | "can_ban" | "bang_co_loi" | "giao_doi" | "cham_ban_cu"; loi: { noi: string; noi_dung: string }[]; ket_qua: { so_giam_khao: number; tong: number; tong_thap: number; tong_cao: number; chenh_tong: number; can_ban_tong: boolean; tieu_chi: { ten: string; toi_da: number; trung_binh: number; thap: number; cao: number; chenh: number; can_ban: boolean; nhan_xet: string[]; bang_chung: { ten: string; trich: string; noi: string }[] }[] } | null }
export interface Viec { id: string; ho_so: string; noi_dung: string; nguoi_phu_trach: string; han: string; xong: boolean; tre: boolean }
export interface ThongBao { phien_ban: number; can_cu: string; chon_duoc: KetQuaHoiDong[]; chua_quyet_duoc: string | null; hoi_dong: { id: string; ket_qua: KetQuaHoiDong; nguoi: string; luc: string; ly_do: string; con_dung: boolean } | null; thu: { may: string; ai_viet_duoc: boolean; loi: string[]; duyet: { id: string; nguoi: string; luc: string; thu: string } | null } | null; viec: Viec[] }
export interface TheoDoi { ket_qua: { ngay_xet: string; canh_bao: { muc: "can_xu_ly" | "luu_y"; ten: string; noi_dung: string; nguon: { noi: string; trich?: string }[] }[]; cho_quyet: { noi_dung: string }[]; chu: { moc: string; bao_cao: string; ngan_sach: string; da_chuyen: string; da_chi: string } } | null; cac_bao_cao: { ma: string; ky: string; trang_thai: string }[] }
