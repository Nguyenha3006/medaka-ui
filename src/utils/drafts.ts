import type { Huong } from "../kieu";

const KHOA_TEN_NGUOI = "medaka_ten_nguoi";
const KHOA_BAN_NHAP = "medaka_ban_nhap_v1";
const KHOA_PHIEN = "medaka_phien_v1";

export interface PhienNguoiDung {
  ten: string;
  email: string;
}

export interface BanNhapHoSo {
  huong: Huong;
  vi_sao: "qua_han" | "khong_dat" | null;
  ly_do: string;
  ly_do_cho_qua: string;
  thu_duyet: string;
  thu_da_sua: boolean;
  loi_them_noi_dung: string;
  loi_them_xu_ly: "dung_la_loi" | "hoi_doi";
}

export function banNhapRong(): BanNhapHoSo {
  return {
    huong: "dat",
    vi_sao: null,
    ly_do: "",
    ly_do_cho_qua: "",
    thu_duyet: "",
    thu_da_sua: false,
    loi_them_noi_dung: "",
    loi_them_xu_ly: "hoi_doi",
  };
}

export function docTenNguoi(): string {
  try {
    return window.localStorage.getItem(KHOA_TEN_NGUOI) ?? "";
  } catch {
    return "";
  }
}

export function luuTenNguoi(ten: string): void {
  try {
    window.localStorage.setItem(KHOA_TEN_NGUOI, ten);
  } catch {
    // ignore quota errors
  }
}

export function docTatCaBanNhap(): Record<string, BanNhapHoSo> {
  try {
    const raw = window.localStorage.getItem(KHOA_BAN_NHAP);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, Partial<BanNhapHoSo>>;
    const kq: Record<string, BanNhapHoSo> = {};
    for (const [ma, v] of Object.entries(parsed)) {
      kq[ma] = { ...banNhapRong(), ...v };
    }
    return kq;
  } catch {
    return {};
  }
}

export function luuBanNhapHoSo(ma: string, nhap: BanNhapHoSo): void {
  try {
    const all = docTatCaBanNhap();
    all[ma] = nhap;
    window.localStorage.setItem(KHOA_BAN_NHAP, JSON.stringify(all));
  } catch {
    // ignore quota errors
  }
}

export function docPhien(): PhienNguoiDung | null {
  try {
    const raw = window.localStorage.getItem(KHOA_PHIEN);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PhienNguoiDung>;
    if (!parsed.ten || !parsed.email) return null;
    return { ten: parsed.ten, email: parsed.email };
  } catch {
    return null;
  }
}

export function luuPhien(phien: PhienNguoiDung): void {
  try {
    window.localStorage.setItem(KHOA_PHIEN, JSON.stringify(phien));
    window.localStorage.setItem(KHOA_TEN_NGUOI, phien.ten);
  } catch {
    // ignore quota errors
  }
}

export function xoaPhien(): void {
  try {
    window.localStorage.removeItem(KHOA_PHIEN);
  } catch {
    // ignore
  }
}
