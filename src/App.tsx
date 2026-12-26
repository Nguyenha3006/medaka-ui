import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { layDanhSachHoSo, layMay, layTong } from "./api";
import type { DongTong, HoSo, May, MucDanhSach } from "./kieu";
import { mauDatCheDoXemThu } from "./mau";
import { resetMoRong } from "./mau_mo_rong";
import { TopBar, type ManHinh } from "./components/TopBar";
import { NopHoSoModal } from "./components/NopHoSoModal";
import { ThuNghiemBar, type CheDoXemThu } from "./components/ThuNghiemBar";
import { AuthModal, type CheDoAuth } from "./components/AuthModal";
import { HuongDanTour } from "./components/HuongDanTour";
import { ViecCanLamScreen } from "./screens/ViecCanLam";
import { XemLoiScreen } from "./screens/XemLoi";
import { HoSoDiTiepScreen } from "./screens/HoSoDiTiep";
import { MoVongScreen } from "./screens/MoVong";
import { TrangGioiThieuScreen } from "./screens/TrangGioiThieu";
import {
  type BanNhapHoSo,
  type PhienNguoiDung,
  docPhien,
  docTatCaBanNhap,
  docTenNguoi,
  luuPhien,
  luuTenNguoi,
  xoaPhien,
} from "./utils/drafts";

export default function App() {
  const [phien, setPhien] = useState<PhienNguoiDung | null>(() => docPhien());
  const [authModal, setAuthModal] = useState<{ mo: boolean; cheDo: CheDoAuth }>({
    mo: false,
    cheDo: "dang_nhap",
  });

  const [manHinh, setManHinh] = useState<ManHinh>("viec_can_lam");
  const [maDangChon, setMaDangChon] = useState<string>("B04");
  const [buocMoDau, setBuocMoDau] = useState<number>(5);

  const [tenNguoi, setTenNguoi] = useState<string>(() => {
    const p = docPhien();
    return p?.ten ?? docTenNguoi();
  });
  const [nhacNhapTen, setNhacNhapTen] = useState(false);
  const inputTenRef = useRef<HTMLInputElement | null>(null);

  const [may, setMay] = useState<May | null>(null);
  const [dongTong, setDongTong] = useState<DongTong[]>([]);
  const [danhSach, setDanhSach] = useState<MucDanhSach[]>([]);
  const [dangTai, setDangTai] = useState(true);
  const [loiTai, setLoiTai] = useState<string | null>(null);

  const [moNopHoSo, setMoNopHoSo] = useState(false);
  const [moHuongDan, setMoHuongDan] = useState(false);
  const [tatCaBanNhap, setTatCaBanNhap] = useState<Record<string, BanNhapHoSo>>(
    () => docTatCaBanNhap()
  );
  const [phienBanGiaLap, setPhienBanGiaLap] = useState(0);
  const [lamMoiKey, setLamMoiKey] = useState(0);

  const daXemHuongDanKey = "medaka_da_xem_huong_dan_v1";

  const dongHuongDan = useCallback(() => {
    setMoHuongDan(false);
    try {
      localStorage.setItem(daXemHuongDanKey, "1");
    } catch {
      // ignore storage errors
    }
  }, []);

  const taiDuLieuChung = useCallback(async () => {
    setLoiTai(null);
    try {
      const [m, t, ds] = await Promise.all([
        layMay(),
        layTong(),
        layDanhSachHoSo(),
      ]);
      setMay(m);
      setDongTong(t);
      setDanhSach(ds);
      setMaDangChon((prev) => {
        if (prev && ds.some((x) => x.ho_so === prev)) return prev;
        return ds.find((x) => x.ho_so === "B04")?.ho_so ?? ds[0]?.ho_so ?? "";
      });
    } catch (err) {
      setLoiTai(
        err instanceof Error
          ? err.message
          : "Không tải được danh sách hồ sơ. Hãy thử tải lại."
      );
    } finally {
      setDangTai(false);
    }
  }, []);

  useEffect(() => {
    if (phien) {
      taiDuLieuChung();
    }
  }, [phien, taiDuLieuChung]);

  function handleDoiTenNguoi(ten: string) {
    setTenNguoi(ten);
    luuTenNguoi(ten);
  }

  function handleNhacNhapTen() {
    setNhacNhapTen(true);
    inputTenRef.current?.focus();
  }

  function handleAuthThanhCong(phienMoi: PhienNguoiDung) {
    luuPhien(phienMoi);
    setPhien(phienMoi);
    setTenNguoi(phienMoi.ten);
    setAuthModal({ mo: false, cheDo: "dang_nhap" });
    setManHinh("viec_can_lam");
    window.scrollTo({ top: 0 });
    try {
      if (!localStorage.getItem(daXemHuongDanKey)) {
        setMoHuongDan(true);
      }
    } catch {
      setMoHuongDan(true);
    }
  }

  function handleDangXuat() {
    xoaPhien();
    setPhien(null);
    setMoNopHoSo(false);
    window.scrollTo({ top: 0 });
  }

  function handleMoHoSo(ma: string) {
    setMaDangChon(ma);
    if (ma === "B03") {
      setBuocMoDau(8);
      setManHinh("ho_so_di_tiep");
    } else {
      setManHinh("xem_loi");
    }
  }

  function handleNopXong(hs: HoSo) {
    setMoNopHoSo(false);
    taiDuLieuChung();
    setMaDangChon(hs.ho_so);
    setLamMoiKey((k) => k + 1);
    setManHinh("xem_loi");
  }

  function handleCapNhatBanNhap(ma: string, nhap: BanNhapHoSo) {
    setTatCaBanNhap((prev) => ({ ...prev, [ma]: nhap }));
  }

  function handleXemThu(cheDo: CheDoXemThu) {
    setPhienBanGiaLap((v) => v + 1);
    taiDuLieuChung();
    setLamMoiKey((k) => k + 1);

    if (cheDo === "b04_chua_xem" || cheDo === "b04_may_loi") {
      setMaDangChon("B04");
      setManHinh("xem_loi");
    } else if (cheDo === "b04_buoc_5") {
      setMaDangChon("B04");
      setBuocMoDau(5);
      setManHinh("ho_so_di_tiep");
    } else if (cheDo === "b04_buoc_6") {
      setMaDangChon("B04");
      setBuocMoDau(6);
      setManHinh("ho_so_di_tiep");
    } else if (cheDo === "b04_buoc_7") {
      setMaDangChon("B04");
      setBuocMoDau(7);
      setManHinh("ho_so_di_tiep");
    } else if (cheDo === "b04_buoc_8") {
      setMaDangChon("B04");
      setBuocMoDau(8);
      setManHinh("ho_so_di_tiep");
    } else if (cheDo === "b04_buoc_9") {
      setMaDangChon("B04");
      setBuocMoDau(9);
      setManHinh("ho_so_di_tiep");
    } else if (cheDo === "b04_buoc_10") {
      setMaDangChon("B04");
      setBuocMoDau(10);
      setManHinh("ho_so_di_tiep");
    } else if (cheDo === "b03_buoc_8") {
      setMaDangChon("B03");
      setBuocMoDau(8);
      setManHinh("ho_so_di_tiep");
    } else if (cheDo === "mo_vong") {
      setManHinh("mo_vong");
    } else if (cheDo === "so_trong") {
      setManHinh("viec_can_lam");
      setMaDangChon("");
    }
  }

  // Standalone Landing Page when unauthenticated — ZERO workspace UI shown
  if (!phien) {
    return (
      <>
        <TrangGioiThieuScreen
          onMoDangNhap={() => setAuthModal({ mo: true, cheDo: "dang_nhap" })}
          onMoDangKy={() => setAuthModal({ mo: true, cheDo: "dang_ky" })}
        />
        <AuthModal
          mo={authModal.mo}
          cheDoBanDau={authModal.cheDo}
          onDong={() => setAuthModal((prev) => ({ ...prev, mo: false }))}
          onThanhCong={handleAuthThanhCong}
        />
      </>
    );
  }

  // Authenticated Medaka Workspace
  return (
    <div className="h-screen flex flex-col overflow-hidden bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <TopBar
        manHinh={manHinh}
        onChuyenMan={(m) => {
          setManHinh(m);
          if ((m === "xem_loi" || m === "ho_so_di_tiep") && !maDangChon && danhSach[0]) {
            setMaDangChon(danhSach[0].ho_so);
          }
        }}
        tenNguoi={tenNguoi}
        onDoiTenNguoi={handleDoiTenNguoi}
        nhacNhapTen={nhacNhapTen}
        onBoNhacTen={() => setNhacNhapTen(false)}
        inputTenRef={inputTenRef}
        onDangXuat={handleDangXuat}
        onMoHuongDan={() => setMoHuongDan(true)}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={manHinh}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className="flex-1 min-h-0 flex flex-col overflow-hidden"
        >
          {manHinh === "viec_can_lam" ? (
            <ViecCanLamScreen
              dong={dongTong}
              may={may}
              dangTai={dangTai}
              loi={loiTai}
              onMoHoSo={handleMoHoSo}
              onMoNopHoSo={() => setMoNopHoSo(true)}
              onMoVong={() => setManHinh("mo_vong")}
              onMoHuongDan={() => setMoHuongDan(true)}
              onMoDiTiep={() => {
                setMaDangChon((prev) => prev || "B04");
                setBuocMoDau(5);
                setManHinh("ho_so_di_tiep");
              }}
              onTaiLai={() => {
                setDangTai(true);
                taiDuLieuChung();
              }}
              onNapLaiMau={() => {
                mauDatCheDoXemThu("b04_chua_xem");
                resetMoRong();
                setPhienBanGiaLap((v) => v + 1);
                setDangTai(true);
                taiDuLieuChung();
              }}
            />
          ) : manHinh === "xem_loi" ? (
            <XemLoiScreen
              danhSach={danhSach}
              maDangChon={maDangChon}
              onChonHoSo={setMaDangChon}
              tenNguoi={tenNguoi}
              onNhacNhapTen={handleNhacNhapTen}
              tatCaBanNhap={tatCaBanNhap}
              onCapNhatBanNhap={handleCapNhatBanNhap}
              onDongBoSauGhi={taiDuLieuChung}
              onMoTheoDoi={(ma) => {
                setMaDangChon(ma);
                setBuocMoDau(10);
                setManHinh("ho_so_di_tiep");
              }}
              lamMoiKey={lamMoiKey}
            />
          ) : manHinh === "ho_so_di_tiep" ? (
            <HoSoDiTiepScreen
              danhSach={danhSach}
              maDangChon={maDangChon || "B04"}
              onChonHoSo={setMaDangChon}
              buocMoDau={buocMoDau}
              tenNguoi={tenNguoi}
              onNhacNhapTen={handleNhacNhapTen}
              lamMoiKey={lamMoiKey}
            />
          ) : (
            <MoVongScreen
              tenNguoi={tenNguoi}
              onNhacNhapTen={handleNhacNhapTen}
              lamMoiKey={lamMoiKey}
            />
          )}
        </motion.div>
      </AnimatePresence>

      <ThuNghiemBar onApDung={handleXemThu} phienBanGiaLap={phienBanGiaLap} />

      <NopHoSoModal
        mo={moNopHoSo}
        may={may}
        onDong={() => setMoNopHoSo(false)}
        onNopXong={handleNopXong}
      />

      <HuongDanTour
        mo={moHuongDan}
        onDong={dongHuongDan}
        onChuyenMan={setManHinh}
        onMoHoSoMau={() => setMaDangChon("B04")}
      />
    </div>
  );
}
