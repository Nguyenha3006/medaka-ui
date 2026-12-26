import { Cpu, User } from "lucide-react";

interface MachineHumanTagProps {
  loai: "may" | "nguoi" | "phoi_hop";
  nhan?: string;
}

export function MachineHumanTag({ loai, nhan }: MachineHumanTagProps) {
  if (loai === "may") {
    return (
      <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--color-machine-ink)] whitespace-nowrap shrink-0">
        <Cpu className="w-3.5 h-3.5 text-[var(--color-machine)] shrink-0" aria-hidden="true" />
        <span>{nhan ?? "Máy"}</span>
      </span>
    );
  }
  if (loai === "nguoi") {
    return (
      <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--color-human-ink)] whitespace-nowrap shrink-0">
        <User className="w-3.5 h-3.5 text-[var(--color-human)] shrink-0" aria-hidden="true" />
        <span>{nhan ?? "Người"}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[var(--color-ink-secondary)] whitespace-nowrap shrink-0">
      <Cpu className="w-3.5 h-3.5 text-[var(--color-machine)] shrink-0" aria-hidden="true" />
      <span>/</span>
      <User className="w-3.5 h-3.5 text-[var(--color-human)] shrink-0" aria-hidden="true" />
      <span>{nhan ?? "Máy soạn, người duyệt"}</span>
    </span>
  );
}
