import type { OBuoc } from "../kieu";
import { TEN_BUOC } from "../utils/format";

interface TenBuocStripProps {
  tienDo: OBuoc[];
  hienTenBuocDang?: boolean;
}

export function TenBuocStrip({ tienDo, hienTenBuocDang = true }: TenBuocStripProps) {
  const dangIdx = tienDo.findIndex((o) => o === "dang");
  const buocHienTai = dangIdx >= 0 ? TEN_BUOC[dangIdx] : null;

  return (
    <div className="flex flex-col gap-1 min-w-0">
      <div
        className="flex items-center gap-1"
        role="img"
        aria-label={
          buocHienTai
            ? `Đang ở bước ${dangIdx + 1}/10: ${buocHienTai.ten}`
            : "Tiến độ 10 bước"
        }
      >
        {tienDo.map((o, idx) => {
          const info = TEN_BUOC[idx];
          const nhanLoai =
            info.ai === "may"
              ? "Máy làm"
              : info.ai === "nguoi"
              ? "Người quyết"
              : "Máy soạn, người duyệt";
          const nhanTrangThai =
            o === "xong"
              ? "Đã xong"
              : o === "dang"
              ? "Đang làm"
              : o === "bo_qua"
              ? "Bỏ qua"
              : "Chưa tới";

          let cls = "bg-[#e7e4f0] border-[#dcd7e8]";
          if (o === "xong") {
            cls =
              info.ai === "may"
                ? "bg-[var(--color-machine)] border-[var(--color-machine)]"
                : "bg-[var(--color-human)] border-[var(--color-human)]";
          } else if (o === "dang") {
            cls = "bg-[var(--color-accent)] border-[var(--color-accent)] scale-y-125";
          } else if (o === "bo_qua") {
            cls = "bg-transparent border-dashed border-[#b6aecb]";
          }

          return (
            <span
              key={idx}
              title={`Bước ${idx + 1}: ${info.ten} (${nhanLoai}) — ${nhanTrangThai}`}
              className={`h-2 w-4 rounded-[2px] border transition-transform ${cls}`}
            />
          );
        })}
      </div>
      {hienTenBuocDang && buocHienTai && (
        <div className="text-[12px] text-[var(--color-ink-secondary)] tabular-nums truncate">
          Bước {dangIdx + 1}/10 · {buocHienTai.ten}
        </div>
      )}
    </div>
  );
}
