import type {
  BoTaiLieu,
  Diem,
  DongTong,
  GiamKhao,
  HoSo,
  Huong,
  KetQuaHoiDong,
  KetQuaXem,
  Luat,
  May,
  MucDanhSach,
  PhanCong,
  TheoDoi,
  ThongBao,
} from "./kieu";
import {
  LoiApi,
  mauDanhGia,
  mauLayDanhSachHoSo,
  mauLayHoSo,
  mauLayMay,
  mauLayTong,
  mauNopHoSo,
  mauQuyetDinh,
  mauRutLoi,
  mauThemLoi,
} from "./mau";
import {
  mauBoGiamKhao,
  mauDuyetBo,
  mauDuyetLuat,
  mauDuyetThuThongBao,
  mauGhiHoiDong,
  mauLayBo,
  mauLayDiem,
  mauLayGiamKhao,
  mauLayLuat,
  mauLayPhanCong,
  mauLayTheoDoi,
  mauLayThongBao,
  mauLuuGiamKhao,
  mauLuuPhanCong,
  mauNapBangDiem,
  mauNapGiamKhao,
  mauNopBaoCao,
  mauSuaViec,
} from "./mau_mo_rong";

// Đổi thành false khi kết nối với máy chủ thật theo mục 9
export const DUNG_MAU = true;

export { LoiApi };

function treNhe(ms = 110): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function docJsonHoacNemLoi<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const err = (data ?? {}) as { detail?: string; da_doi?: boolean; can_doc?: string[] };
    throw new LoiApi(
      err.detail ?? `Không kết nối được máy chủ (${res.status}). Hãy thử lại sau.`,
      Boolean(err.da_doi),
      Array.isArray(err.can_doc) ? err.can_doc : []
    );
  }
  return data as T;
}

async function goiGet<T>(duong: string): Promise<T> {
  const res = await fetch(duong, { method: "GET" });
  return docJsonHoacNemLoi<T>(res);
}

async function goiPost<T>(duong: string, body: unknown): Promise<T> {
  const res = await fetch(duong, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return docJsonHoacNemLoi<T>(res);
}

// ---------- Màn hình A & B ----------

export async function layTong(): Promise<DongTong[]> {
  if (DUNG_MAU) {
    await treNhe(90);
    return mauLayTong();
  }
  return goiGet<DongTong[]>("/api/tong");
}

export async function layMay(): Promise<May> {
  if (DUNG_MAU) {
    await treNhe(50);
    return mauLayMay();
  }
  return goiGet<May>("/api/may");
}

export async function layDanhSachHoSo(): Promise<MucDanhSach[]> {
  if (DUNG_MAU) {
    await treNhe(70);
    return mauLayDanhSachHoSo();
  }
  return goiGet<MucDanhSach[]>("/api/ho-so");
}

export async function layHoSo(ma: string): Promise<HoSo> {
  if (DUNG_MAU) {
    await treNhe(80);
    return mauLayHoSo(ma);
  }
  return goiGet<HoSo>(`/api/ho-so/${encodeURIComponent(ma)}`);
}

export async function nopHoSo(payload: {
  ma: string;
  tep: { ten: string; b64: string }[];
  giu_tep_cu: boolean;
}): Promise<HoSo> {
  if (DUNG_MAU) {
    await treNhe(180);
    return mauNopHoSo(payload);
  }
  return goiPost<HoSo>("/api/nop-ho-so", payload);
}

export async function ghiDanhGia(payload: {
  ho_so: string;
  phien_ban: number;
  nguoi: string;
  canh_bao: string;
  ket_qua: KetQuaXem;
  so_sai: string[];
  da_xem: string | null;
}): Promise<HoSo> {
  if (DUNG_MAU) {
    await treNhe(90);
    return mauDanhGia(payload);
  }
  return goiPost<HoSo>("/api/danh-gia", payload);
}

export async function themLoiBoSot(payload: {
  ho_so: string;
  phien_ban: number;
  nguoi: string;
  tep: string;
  trang: number;
  noi_dung: string;
  xu_ly: "dung_la_loi" | "hoi_doi";
}): Promise<HoSo> {
  if (DUNG_MAU) {
    await treNhe(100);
    return mauThemLoi(payload);
  }
  return goiPost<HoSo>("/api/them-loi", payload);
}

export async function rutLoiDaThem(payload: {
  ho_so: string;
  phien_ban: number;
  nguoi: string;
  loi: string;
}): Promise<HoSo> {
  if (DUNG_MAU) {
    await treNhe(90);
    return mauRutLoi(payload);
  }
  return goiPost<HoSo>("/api/rut-loi", payload);
}

export async function ghiQuyetDinh(payload: {
  ho_so: string;
  phien_ban: number;
  dau: string;
  nguoi: string;
  huong: Huong;
  vi_sao: "qua_han" | "khong_dat" | null;
  ly_do: string;
  ly_do_cho_qua: string | null;
  thu_may: string | null;
  thu_duyet: string | null;
  da_doc: boolean;
}): Promise<HoSo> {
  if (DUNG_MAU) {
    await treNhe(130);
    return mauQuyetDinh(payload);
  }
  return goiPost<HoSo>("/api/quyet-dinh", payload);
}

// ---------- Màn hình D (Mở vòng: Bộ luật & Giám khảo) ----------

export async function layLuat(): Promise<Luat> {
  if (DUNG_MAU) {
    await treNhe(80);
    return mauLayLuat();
  }
  return goiGet<Luat>("/api/luat");
}

export async function duyetLuat(payload: { bam: string; nguoi: string }): Promise<Luat> {
  if (DUNG_MAU) {
    await treNhe(120);
    return mauDuyetLuat(payload);
  }
  return goiPost<Luat>("/api/duyet-luat", payload);
}

export async function layGiamKhao(): Promise<GiamKhao[]> {
  if (DUNG_MAU) {
    await treNhe(70);
    return mauLayGiamKhao();
  }
  return goiGet<GiamKhao[]>("/api/giam-khao");
}

export async function luuGiamKhao(payload: {
  khoa?: string;
  nguoi: string;
  ten: string;
  don_vi: string;
  email: string;
  chuyen_mon: string;
  khai_bao: string;
  du_lieu_thu: boolean;
}): Promise<GiamKhao[]> {
  if (DUNG_MAU) {
    await treNhe(100);
    return mauLuuGiamKhao(payload);
  }
  return goiPost<GiamKhao[]>("/api/giam-khao", payload);
}

export async function napGiamKhao(payload: {
  ten: string;
  b64: string;
  nguoi: string;
  du_lieu_thu: boolean;
}): Promise<GiamKhao[]> {
  if (DUNG_MAU) {
    await treNhe(140);
    return mauNapGiamKhao(payload);
  }
  return goiPost<GiamKhao[]>("/api/nap-giam-khao", payload);
}

export async function boGiamKhao(payload: {
  khoa: string;
  nguoi: string;
}): Promise<GiamKhao[]> {
  if (DUNG_MAU) {
    await treNhe(90);
    return mauBoGiamKhao(payload);
  }
  return goiPost<GiamKhao[]>("/api/bo-giam-khao", payload);
}

// ---------- Màn hình C (Bước 5–10) ----------

export async function layBo(ma: string): Promise<BoTaiLieu> {
  if (DUNG_MAU) {
    await treNhe(70);
    return mauLayBo(ma);
  }
  return goiGet<BoTaiLieu>(`/api/bo/${encodeURIComponent(ma)}`);
}

export async function duyetBo(payload: {
  ho_so: string;
  phien_ban: number;
  bam: string;
  nguoi: string;
}): Promise<BoTaiLieu> {
  if (DUNG_MAU) {
    await treNhe(110);
    return mauDuyetBo(payload);
  }
  return goiPost<BoTaiLieu>("/api/duyet-bo", payload);
}

export async function layPhanCong(ma: string): Promise<PhanCong> {
  if (DUNG_MAU) {
    await treNhe(70);
    return mauLayPhanCong(ma);
  }
  return goiGet<PhanCong>(`/api/phan-cong/${encodeURIComponent(ma)}`);
}

export async function luuPhanCong(payload: {
  ho_so: string;
  phien_ban: number;
  bam: string;
  giao_da_xem: string | null;
  nguoi: string;
  chon: Record<string, string | null>;
}): Promise<PhanCong> {
  if (DUNG_MAU) {
    await treNhe(120);
    return mauLuuPhanCong(payload);
  }
  return goiPost<PhanCong>("/api/phan-cong", payload);
}

export async function layDiem(ma: string): Promise<Diem | null> {
  if (DUNG_MAU) {
    await treNhe(70);
    return mauLayDiem(ma);
  }
  return goiGet<Diem | null>(`/api/diem/${encodeURIComponent(ma)}`);
}

export async function napBangDiem(payload: {
  ho_so: string;
  ten: string;
  b64: string;
  nguoi: string;
  du_lieu_thu: boolean;
}): Promise<Diem> {
  if (DUNG_MAU) {
    await treNhe(140);
    return mauNapBangDiem(payload);
  }
  return goiPost<Diem>("/api/nap-bang", payload);
}

export async function layThongBao(ma: string): Promise<ThongBao> {
  if (DUNG_MAU) {
    await treNhe(70);
    return mauLayThongBao(ma);
  }
  return goiGet<ThongBao>(`/api/thong-bao/${encodeURIComponent(ma)}`);
}

export async function ghiHoiDong(payload: {
  ho_so: string;
  phien_ban: number;
  nguoi: string;
  ket_qua: KetQuaHoiDong;
  ly_do: string;
  phan_hoi: string;
  nguoi_phu_trach: string;
  du_lieu_thu: boolean;
  can_cu_da_xem: string | null;
  quyet_da_xem: string | null;
}): Promise<ThongBao> {
  if (DUNG_MAU) {
    await treNhe(120);
    return mauGhiHoiDong(payload);
  }
  return goiPost<ThongBao>("/api/hoi-dong", payload);
}

export async function duyetThuThongBao(payload: {
  ho_so: string;
  hoi_dong: string;
  thu_may: string;
  noi_dung: string;
  duyet_da_xem: string | null;
  da_doc: boolean;
  nguoi: string;
}): Promise<ThongBao> {
  if (DUNG_MAU) {
    await treNhe(110);
    return mauDuyetThuThongBao(payload);
  }
  return goiPost<ThongBao>("/api/duyet-thu", payload);
}

export async function suaViec(payload: {
  ho_so: string;
  viec: string;
  nguoi: string;
  nguoi_phu_trach: string;
  han: string;
  xong: boolean;
}): Promise<ThongBao> {
  if (DUNG_MAU) {
    await treNhe(90);
    return mauSuaViec(payload);
  }
  return goiPost<ThongBao>("/api/viec", payload);
}

export async function layTheoDoi(ma: string): Promise<TheoDoi> {
  if (DUNG_MAU) {
    await treNhe(70);
    return mauLayTheoDoi(ma);
  }
  return goiGet<TheoDoi>(`/api/theo-doi/${encodeURIComponent(ma)}`);
}

export async function nopBaoCaoTheoDoi(payload: {
  ho_so: string;
  ky: string;
  nguoi: string;
  ngay_xet: string;
  du_lieu_thu: boolean;
  tep: { ten: string; b64: string }[];
}): Promise<TheoDoi> {
  if (DUNG_MAU) {
    await treNhe(150);
    return mauNopBaoCao(payload);
  }
  return goiPost<TheoDoi>("/api/nop-bao-cao", payload);
}
