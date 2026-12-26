import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, ChevronRight, Pencil, Plus, Trash2, Upload, X } from "lucide-react";
import {
  boGiamKhao,
  duyetLuat,
  layGiamKhao,
  layLuat,
  luuGiamKhao,
  napGiamKhao,
} from "../../api";
import type { GiamKhao, Luat } from "../../kieu";
import { dinhDangLuc } from "../../utils/format";
import { MedakaMiniIcon, WoodPlaque } from "../../components/JapaneseMotifs";
import { GhibliLanternIcon, GhibliScrollIcon } from "../../components/GhibliIcons";
import { MedakaLineArt, SeigaihaBackdrop } from "../TrangGioiThieu/EditorialArt";
import { PuddingFrame } from "../../components/MedakaMotion";
import { LiquidDivider } from "../../components/LiquidDivider";
import { FishSchool, JellyfishSchool } from "../../components/AquaticFriends";

interface MoVongProps {
  tenNguoi: string;
  onNhacNhapTen: () => void;
  lamMoiKey: number;
}

export function MoVongScreen({ tenNguoi, onNhacNhapTen, lamMoiKey }: MoVongProps) {
  const [luat, setLuat] = useState<Luat | null>(null);
  const [giamKhao, setGiamKhao] = useState<GiamKhao[]>([]);
  const [dangTai, setDangTai] = useState(true);
  const [dangGhi, setDangGhi] = useState(false);
  const [loiLuat, setLoiLuat] = useState<string | null>(null);
  const [loiGk, setLoiGk] = useState<string | null>(null);

  const [tab, setTab] = useState<"luat" | "giam_khao">("luat");
  const [nhomMoMap, setNhomMoMap] = useState<Record<string, boolean>>({});
  const [moTatCaNhom, setMoTatCaNhom] = useState(false);

  const [formGk, setFormGk] = useState<{
    khoa?: string;
    ten: string;
    don_vi: string;
    email: string;
    chuyen_mon: string;
    khai_bao: string;
  } | null>(null);

  const tai = useCallback(async () => {
    setDangTai(true);
    try {
      const [l, g] = await Promise.all([layLuat(), layGiamKhao()]);
      setLuat(l);
      setGiamKhao(g);
    } finally {
      setDangTai(false);
    }
  }, []);

  useEffect(() => {
    tai();
  }, [tai, lamMoiKey]);

  async function xuLyDuyetLuat() {
    if (!luat) return;
    setDangGhi(true);
    setLoiLuat(null);
    try {
      const moi = await duyetLuat({ bam: luat.bam, nguoi: tenNguoi });
      setLuat(moi);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Không duyệt được bộ luật.";
      setLoiLuat(msg);
      if (msg.includes("Tên bạn")) onNhacNhapTen();
    } finally {
      setDangGhi(false);
    }
  }

  async function xuLyLuuGk(e: React.FormEvent) {
    e.preventDefault();
    if (!formGk) return;
    setDangGhi(true);
    setLoiGk(null);
    try {
      const ds = await luuGiamKhao({
        khoa: formGk.khoa,
        nguoi: tenNguoi,
        ten: formGk.ten,
        don_vi: formGk.don_vi,
        email: formGk.email,
        chuyen_mon: formGk.chuyen_mon,
        khai_bao: formGk.khai_bao,
        du_lieu_thu: true,
      });
      setGiamKhao(ds);
      setFormGk(null);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Không lưu được giám khảo.";
      setLoiGk(msg);
      if (msg.includes("Tên bạn")) onNhacNhapTen();
    } finally {
      setDangGhi(false);
    }
  }

  return (
    <main className="flex-1 overflow-y-auto medaka-scroll medaka-pond-bg">
      <div className="max-w-[1160px] mx-auto px-4 md:px-8 py-6 flex flex-col gap-5">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <PuddingFrame
            fill="#3d2e6b"
            stroke="#5a4598"
            strokeWidth={1.4}
            radius={28}
            maxBulge={30}
            proximityMargin={80}
            shadow="0 14px 32px rgba(61,46,107,0.14)"
            contentClassName="p-5 sm:p-6"
            backdrop={
              <>
                <motion.div
                  animate={{ x: [0, -14, 0] }}
                  transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -inset-6"
                >
                  <SeigaihaBackdrop id="mv-seigaiha" stroke="#a595dc" opacity={0.26} />
                </motion.div>
                <div className="hidden md:block absolute right-44 top-1 opacity-75 pointer-events-none">
                  <FishSchool density="compact" scale={0.66} flip />
                </div>
                <div className="hidden lg:block absolute right-4 -bottom-2 opacity-70 pointer-events-none">
                  <JellyfishSchool density="compact" scale={0.62} />
                </div>
                <motion.div
                  animate={{ y: [0, -6, 0], rotate: [-2, 2, -2] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                  className="hidden md:block absolute -right-4 -bottom-4 opacity-15 pointer-events-none"
                  aria-hidden="true"
                >
                  <MedakaLineArt width={150} color="#ffffff" fillAccent="#6850a8" flip />
                </motion.div>
              </>
            }
          >
            <WoodPlaque
              icon={<MedakaMiniIcon size={34} mood="curious" />}
              subtitle="Duyệt bộ luật trước khi mở vòng. Không đổi giữa vòng."
              rightSlot={
                <div className="flex items-center gap-1 p-1 rounded-full bg-white/90 border border-[#b68d60]">
                  {(
                    [
                      { id: "luat", label: "Bộ luật" },
                      { id: "giam_khao", label: `Giám khảo (${giamKhao.length})` },
                    ] as const
                  ).map((item) => {
                    const active = tab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setTab(item.id)}
                        className={`relative z-10 h-8 px-3.5 rounded-full text-[13px] font-semibold cursor-pointer tabular-nums transition-colors ${
                          active ? "text-white" : "text-[#3a2413] hover:text-[#2b2147]"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="mv-tab-pill"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                            className="absolute inset-0 rounded-full bg-[#3d2e6b] -z-10"
                          />
                        )}
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              }
            >
              Mở vòng
            </WoodPlaque>
          </PuddingFrame>
        </motion.div>

        <AnimatePresence mode="wait">
        {dangTai ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="bg-white border border-[var(--color-line)] rounded-xl p-10 text-center text-[14px] text-[var(--color-ink-secondary)]"
          >
            Đang tải bộ luật và danh sách giám khảo…
          </motion.div>
        ) : tab === "luat" && luat ? (
          <motion.div
            key="tab-luat"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24 }}
            className="flex flex-col gap-5"
          >
            {/* Approve banner */}
            <div data-tour="mo-vong-duyet">
            <PuddingFrame
              fill="#ffffff"
              stroke="#dfd8f0"
              strokeWidth={1.25}
              radius={16}
              maxBulge={22}
              proximityMargin={72}
              shadow="0 6px 16px rgba(61,46,107,0.04)"
              contentClassName="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex flex-col gap-0.5 text-[13.5px]">
                <div className="font-semibold text-[var(--color-ink)]">
                  {luat.trang_thai === "da_duyet" ? (
                    <span className="text-[var(--color-ok)]">Đã duyệt · Khóa giữa vòng</span>
                  ) : (
                    <span className="text-[var(--color-warn)]">Chưa duyệt bộ luật</span>
                  )}
                </div>
                <div className="text-[12.5px] text-[var(--color-ink-muted)] tabular-nums">
                  {luat.duyet
                    ? `${luat.duyet.nguoi} · ${dinhDangLuc(luat.duyet.luc)}`
                    : `${luat.so_ho_so} hồ sơ áp dụng`}
                </div>
                {loiLuat && (
                  <p className="text-[13px] text-[var(--color-danger)] mt-1">{loiLuat}</p>
                )}
              </div>

              <button
                type="button"
                disabled={dangGhi || luat.trang_thai === "da_duyet"}
                onClick={xuLyDuyetLuat}
                className="inline-flex items-center justify-center gap-1.5 h-10 px-5 rounded-full text-[14px] font-semibold text-white bg-[#3d2e6b] hover:bg-[#523d90] disabled:opacity-50 whitespace-nowrap cursor-pointer transition-colors"
              >
                {luat.trang_thai === "da_duyet" ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Đã duyệt</span>
                  </>
                ) : dangGhi ? (
                  <span>Đang duyệt…</span>
                ) : (
                  <span>Duyệt bộ luật</span>
                )}
              </button>
            </PuddingFrame>
            </div>

            <LiquidDivider
              orientation="horizontal"
              color="#c8bdf0"
              membraneFill="rgba(183, 166, 232, 0.22)"
              maxAmp={16}
              sigma={120}
              reach={56}
              showBead={false}
              className="relative h-3 -my-3 w-full z-20"
            />

            {/* Unclear rules highlight */}
            <motion.section
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.05 }}
            >
              <PuddingFrame
                fill="var(--color-warn-soft)"
                stroke="var(--color-warn-border)"
                strokeWidth={1.3}
                radius={18}
                maxBulge={26}
                proximityMargin={76}
                shadow="0 6px 18px rgba(154,91,19,0.06)"
                contentClassName="px-5 py-4 flex flex-col gap-2"
              >
                <div className="flex items-center gap-2 text-[14.5px] font-semibold text-[var(--color-human-ink)]">
                  <motion.span
                    animate={{ rotate: [-6, 6, -6] }}
                    transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
                    className="inline-flex origin-top"
                  >
                    <GhibliLanternIcon size={24} />
                  </motion.span>
                  <span>Cần hỏi sớm ({luat.chua_noi.length})</span>
                </div>
                <ul className="list-disc pl-6 text-[13.5px] text-[var(--color-ink)] flex flex-col gap-1">
                  {luat.chua_noi.map((cau, i) => (
                    <li key={i}>{cau}</li>
                  ))}
                </ul>
              </PuddingFrame>
            </motion.section>

            {/* Compact legend + Expand/Collapse All */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-[12.5px] text-[var(--color-ink-secondary)]">
              <div className="flex flex-wrap items-center gap-3.5">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-white border border-[var(--color-line-strong)]" />
                  <span>Thể lệ</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[var(--color-accent-soft)] border border-[var(--color-accent-border)]" />
                  <span>BTC chọn</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[var(--color-machine-soft)] border border-[var(--color-machine-border)]" />
                  <span>Cố định</span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  const next = !moTatCaNhom;
                  setMoTatCaNhom(next);
                  const map: Record<string, boolean> = {};
                  for (const n of luat.nhom) map[n.ten] = next;
                  setNhomMoMap(map);
                }}
                className="text-[12.5px] font-semibold text-[#6850a8] hover:text-[#3d2e6b] cursor-pointer"
              >
                {moTatCaNhom ? "Thu gọn tất cả" : "Mở tất cả nhóm"}
              </button>
            </div>

            {/* Collapsible Grouped Rules */}
            <div className="flex flex-col gap-3">
              {luat.nhom.map((nhom, idx) => {
                const dangMo = nhomMoMap[nhom.ten] ?? idx === 0;
                return (
                <motion.section
                  key={nhom.ten}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: idx * 0.04 }}
                >
                  <PuddingFrame
                    fill="#ffffff"
                    stroke="#d8cff0"
                    strokeWidth={1.25}
                    radius={20}
                    maxBulge={24}
                    proximityMargin={74}
                    shadow="0 6px 18px rgba(61,46,107,0.04)"
                    contentClassName="overflow-hidden rounded-[20px]"
                  >
                  <button
                    type="button"
                    onClick={() =>
                      setNhomMoMap((prev) => ({ ...prev, [nhom.ten]: !dangMo }))
                    }
                    className={`w-full px-5 py-3 flex items-center justify-between gap-2 text-left cursor-pointer transition-colors ${
                      dangMo
                        ? "bg-[#f4f0fb] border-b border-[#e4dfef]"
                        : "hover:bg-[#faf8fe]"
                    }`}
                  >
                    <span className="text-[14px] font-semibold text-[#2b2147] flex items-center gap-2">
                      {dangMo ? (
                        <ChevronDown className="w-4 h-4 text-[#6850a8]" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-[#8b81c3]" />
                      )}
                      <GhibliScrollIcon size={18} />
                      <span>{nhom.ten}</span>
                    </span>
                    <span className="text-[12px] text-[#72698c] tabular-nums">
                      {nhom.dong.length} mục
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                  {dangMo && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="overflow-hidden"
                  >
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[560px]">
                      <tbody>
                        {nhom.dong.map((dong) => {
                          const laBtcChon = dong.nguon === "ban tổ chức chọn";
                          const laNen = dong.nguon === "nguyên tắc nền, không đổi được";
                          return (
                            <tr
                              key={`${nhom.ten}-${dong.ten}`}
                              className={`border-b border-[var(--color-line)] last:border-b-0 ${
                                laBtcChon
                                  ? "bg-[var(--color-accent-soft)]/55"
                                  : laNen
                                  ? "bg-[var(--color-machine-soft)]/70"
                                  : "bg-white"
                              }`}
                            >
                              <td className="py-2.5 pl-5 pr-3 text-[13.5px] text-[var(--color-ink)]">
                                {dong.ten}
                              </td>
                              <td className="py-2.5 px-3 text-[13.5px] font-semibold text-[var(--color-ink)] tabular-nums w-36">
                                {dong.gia_tri}
                              </td>
                              <td className="py-2.5 pl-3 pr-5 text-[12px] w-44 text-right">
                                {laBtcChon ? (
                                  <span className="font-medium text-[var(--color-accent-ink)]">
                                    BTC chọn
                                  </span>
                                ) : laNen ? (
                                  <span className="font-medium text-[var(--color-machine-ink)]">
                                    Cố định
                                  </span>
                                ) : (
                                  <span className="text-[var(--color-ink-muted)]">
                                    {dong.nguon}
                                  </span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                  </motion.div>
                  )}
                  </AnimatePresence>
                  </PuddingFrame>
                  {idx < luat.nhom.length - 1 && (
                    <LiquidDivider
                      orientation="horizontal"
                      color="#b7a6e8"
                      membraneFill="rgba(183, 166, 232, 0.2)"
                      maxAmp={15}
                      sigma={115}
                      reach={54}
                      showBead={false}
                      className="relative h-3 -mb-3 w-full z-20"
                    />
                  )}
                </motion.section>
                );
              })}
            </div>
          </motion.div>
        ) : (
          /* Danh sách giám khảo */
          <motion.div
            key="tab-giam-khao"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24 }}
            className="flex flex-col gap-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-[13.5px] text-[var(--color-ink-secondary)]">
                Quản lý giám khảo và khai báo xung đột lợi ích.
              </p>
              <div className="flex items-center gap-2">
                <label className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg text-[13px] font-medium text-[var(--color-accent-ink)] bg-[var(--color-accent-soft)] border border-[var(--color-accent-border)] cursor-pointer whitespace-nowrap">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Nạp từ Excel</span>
                  <input
                    type="file"
                    accept=".xlsx,.xls,.csv"
                    className="sr-only"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      setLoiGk(null);
                      try {
                        const ds = await napGiamKhao({
                          ten: f.name,
                          b64: "",
                          nguoi: tenNguoi,
                          du_lieu_thu: true,
                        });
                        setGiamKhao(ds);
                      } catch (err) {
                        const msg =
                          err instanceof Error ? err.message : "Không nạp được tệp Excel.";
                        setLoiGk(msg);
                        if (msg.includes("Tên bạn")) onNhacNhapTen();
                      }
                      e.target.value = "";
                    }}
                  />
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setFormGk({
                      ten: "",
                      don_vi: "",
                      email: "",
                      chuyen_mon: "",
                      khai_bao: "",
                    })
                  }
                  className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg text-[13px] font-medium text-white bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Thêm giám khảo</span>
                </button>
              </div>
            </div>

            {loiGk && (
              <p
                role="alert"
                className="text-[13px] text-[var(--color-danger)] bg-[var(--color-danger-soft)] border border-[var(--color-danger-border)] rounded-lg px-3 py-2"
              >
                {loiGk}
              </p>
            )}

            <PuddingFrame
              fill="#ffffff"
              stroke="#d8cff0"
              strokeWidth={1.25}
              radius={24}
              maxBulge={26}
              proximityMargin={80}
              shadow="0 8px 22px rgba(61,46,107,0.05)"
              contentClassName="overflow-x-auto rounded-[24px]"
            >
              <table className="w-full text-left border-collapse min-w-[780px]">
                <thead>
                  <tr className="border-b border-[#e4dfef] bg-[#f4f0fb] text-[12.5px] font-semibold text-[#6850a8]">
                    <th className="py-3 pl-5 pr-2">Giám khảo</th>
                    <th className="py-3 px-2">Đơn vị</th>
                    <th className="py-3 px-2">Chuyên môn / từ khóa</th>
                    <th className="py-3 px-2">Khai báo liên quan</th>
                    <th className="py-3 pl-2 pr-5 text-right w-24">Sửa</th>
                  </tr>
                </thead>
                <tbody>
                  {giamKhao.map((gk) => (
                    <tr
                      key={gk.khoa}
                      className="border-b border-[var(--color-line)] last:border-b-0 hover:bg-[var(--color-canvas)]/60"
                    >
                      <td className="py-3 pl-5 pr-2 align-top">
                        <div className="font-semibold text-[14px] text-[var(--color-ink)]">
                          {gk.ten}
                        </div>
                        <div className="text-[12px] text-[var(--color-ink-muted)]">
                          {gk.email}
                        </div>
                      </td>
                      <td className="py-3 px-2 align-top text-[13.5px] text-[var(--color-ink)]">
                        {gk.don_vi}
                      </td>
                      <td className="py-3 px-2 align-top text-[13px] text-[var(--color-ink-secondary)]">
                        {gk.chuyen_mon}
                      </td>
                      <td className="py-3 px-2 align-top text-[13px] text-[var(--color-ink-secondary)]">
                        {gk.khai_bao}
                      </td>
                      <td className="py-3 pl-2 pr-5 align-top text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() =>
                            setFormGk({
                              khoa: gk.khoa,
                              ten: gk.ten,
                              don_vi: gk.don_vi,
                              email: gk.email,
                              chuyen_mon: gk.chuyen_mon,
                              khai_bao: gk.khai_bao,
                            })
                          }
                          aria-label={`Sửa ${gk.ten}`}
                          className="p-1.5 rounded-md text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface-muted)] cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            setLoiGk(null);
                            try {
                              const ds = await boGiamKhao({
                                khoa: gk.khoa,
                                nguoi: tenNguoi,
                              });
                              setGiamKhao(ds);
                            } catch (err) {
                              const msg =
                                err instanceof Error ? err.message : "Không bỏ được giám khảo.";
                              setLoiGk(msg);
                              if (msg.includes("Tên bạn")) onNhacNhapTen();
                            }
                          }}
                          aria-label={`Bỏ ${gk.ten}`}
                          className="p-1.5 rounded-md text-[var(--color-ink-muted)] hover:text-[var(--color-danger)] hover:bg-[var(--color-danger-soft)] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </PuddingFrame>
          </motion.div>
        )}
        </AnimatePresence>
      </div>

      {/* Modal thêm / sửa giám khảo */}
      <AnimatePresence>
      {formGk && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#221d33]/35 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="bg-white border border-[var(--color-line)] rounded-2xl w-full max-w-md paper-sheet overflow-hidden"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--color-line)]">
              <h3 className="text-[16px] font-semibold text-[var(--color-ink)]">
                {formGk.khoa ? "Sửa giám khảo" : "Thêm giám khảo"}
              </h3>
              <button
                type="button"
                onClick={() => setFormGk(null)}
                aria-label="Đóng"
                className="p-1.5 rounded-lg text-[var(--color-ink-muted)] hover:bg-[var(--color-surface-muted)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={xuLyLuuGk} className="p-5 flex flex-col gap-3">
              {[
                { id: "gk-ten", nhan: "Tên giám khảo *", key: "ten" as const },
                { id: "gk-donvi", nhan: "Đơn vị", key: "don_vi" as const },
                { id: "gk-email", nhan: "Email", key: "email" as const },
                {
                  id: "gk-cm",
                  nhan: "Chuyên môn / từ khóa (ngăn bằng dấu phẩy)",
                  key: "chuyen_mon" as const,
                },
              ].map((f) => (
                <div key={f.id} className="flex flex-col gap-1">
                  <label htmlFor={f.id} className="text-[13px] font-medium">
                    {f.nhan}
                  </label>
                  <input
                    id={f.id}
                    type="text"
                    value={formGk[f.key]}
                    onChange={(e) =>
                      setFormGk((prev) =>
                        prev ? { ...prev, [f.key]: e.target.value } : null
                      )
                    }
                    className="h-9 px-3 rounded-lg border border-[var(--color-line-strong)] text-[14px]"
                  />
                </div>
              ))}
              <div className="flex flex-col gap-1">
                <label htmlFor="gk-khai" className="text-[13px] font-medium">
                  Khai báo quan hệ với đội (nếu có)
                </label>
                <textarea
                  id="gk-khai"
                  rows={2}
                  value={formGk.khai_bao}
                  onChange={(e) =>
                    setFormGk((prev) =>
                      prev ? { ...prev, khai_bao: e.target.value } : null
                    )
                  }
                  className="px-3 py-2 rounded-lg border border-[var(--color-line-strong)] text-[14px]"
                />
              </div>
              {loiGk && (
                <p
                  role="alert"
                  className="text-[13px] text-[var(--color-danger)] bg-[var(--color-danger-soft)] border border-[var(--color-danger-border)] rounded-lg px-3 py-2"
                >
                  {loiGk}
                </p>
              )}
              <div className="flex justify-end gap-2 pt-2 border-t border-[var(--color-line)]">
                <button
                  type="button"
                  onClick={() => setFormGk(null)}
                  className="h-9 px-3.5 rounded-lg text-[13.5px] font-medium text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface-muted)] cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={dangGhi}
                  className="h-9 px-4 rounded-lg text-[13.5px] font-medium text-white bg-[var(--color-accent)] cursor-pointer"
                >
                  {dangGhi ? "Đang lưu…" : "Lưu giám khảo"}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>
    </main>
  );
}
