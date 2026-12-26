import { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Eye,
  FileText,
  History,
  Keyboard,
  Lock,
  MailCheck,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { MachineHumanTag } from "../../components/MachineHumanTag";
import { MedakaMiniIcon, WoodPlaque } from "../../components/JapaneseMotifs";
import {
  AnimatedCounter,
  MagneticButton,
  MaskedHeadline,
  PuddingFrame,
  TiltFrame,
} from "../../components/MedakaMotion";
import { LiquidDivider } from "../../components/LiquidDivider";
import {
  FishSchool,
  JellyfishIcon,
  JellyfishSchool,
  OrbitalRings,
  PurpleFishIcon,
} from "../../components/AquaticFriends";
import {
  AboutSealStamp,
  CircularTextStamp,
  DeepPurpleWaveDivider,
  HeroCurvedTagline,
  MedakaInkWhaleStyle,
  MedakaLineArt,
  MedakaSwimSilhouette,
  SeigaihaBackdrop,
  WaveBandTop,
} from "./EditorialArt";

interface TrangGioiThieuProps {
  onMoDangNhap: () => void;
  onMoDangKy: () => void;
}

interface NhanhInfo {
  so: string;
  kanji: string;
  ten: string;
  loai: "may" | "nguoi" | "phoi_hop";
  nhanAi: string;
  moTa: string;
  diemChinh: string;
}

const BAY_NHANH: NhanhInfo[] = [
  {
    so: "01",
    kanji: "壱",
    ten: "Thu nhận hồ sơ",
    loai: "may",
    nhanAi: "AI + code",
    moTa: "Đọc chữ, bảng và hình ảnh từ PDF, slide hoặc bảng tính để lập kho bằng chứng nguyên văn kèm số trang.",
    diemChinh: "Chữ ẩn trong tệp chỉ được coi là dữ liệu, máy không làm theo.",
  },
  {
    so: "02",
    kanji: "弐",
    ten: "Kiểm tra điều kiện",
    loai: "may",
    nhanAi: "Code",
    moTa: "Rà đủ giấy tờ bắt buộc, hạn nộp, điều kiện dự thi và khai báo xung đột lợi ích theo đúng bộ luật đã duyệt.",
    diemChinh: "Bộ luật khóa giữa vòng, mọi tiêu chí đều gắn nguồn thể lệ.",
  },
  {
    so: "03",
    kanji: "参",
    ten: "Tìm lỗi & so chéo",
    loai: "may",
    nhanAi: "AI + code",
    moTa: "Đối chiếu đề án với slide, tính lại tổng ngân sách và phát hiện con số mâu thuẫn kèm câu trích tô vàng.",
    diemChinh: "Người xem lỗi quyết định từng mục với phím tắt 1–4.",
  },
  {
    so: "04",
    kanji: "肆",
    ten: "Chuẩn bị & phân công",
    loai: "phoi_hop",
    nhanAi: "Máy soạn, người giao",
    moTa: "Đóng gói bản tóm tắt 1 trang và bộ tài liệu chấm. Máy kiểm tra lại xung đột lợi ích trước khi người duyệt giao giám khảo.",
    diemChinh: "Mọi quyết định phân công đều ghi rõ ai giao và lúc nào.",
  },
  {
    so: "05",
    kanji: "伍",
    ten: "Gộp điểm & hội đồng",
    loai: "phoi_hop",
    nhanAi: "Code gộp, người bàn",
    moTa: "Soát bảng điểm giám khảo chấm độc lập, tính theo trọng số và nêu rõ chỗ chênh lệch lớn để hội đồng bàn bạc.",
    diemChinh: "Không nhánh nào tự sửa được điểm của giám khảo.",
  },
  {
    so: "06",
    kanji: "陸",
    ten: "Thông báo kết quả",
    loai: "phoi_hop",
    nhanAi: "Máy soạn, người gửi",
    moTa: "Dựng thư nháp phản hồi không lộ điểm hay thông tin đội khác, kèm danh sách việc cần làm sau quyết định.",
    diemChinh: "Medaka không tự động gửi thư — người duyệt chép và gửi.",
  },
  {
    so: "07",
    kanji: "漆",
    ten: "Theo dõi sau xét chọn",
    loai: "phoi_hop",
    nhanAi: "Đối chiếu định kỳ",
    moTa: "Theo dõi tiến độ cột mốc, chứng từ giải ngân và báo cáo định kỳ để lập báo cáo quản lý 1 trang.",
    diemChinh: "Medaka không duyệt hay dừng giải ngân thay con người.",
  },
];

type NhomHighlight = "tat_ca" | "may" | "nguoi" | "minh_bach";

const THE_NOI_BAT: {
  id: string;
  nhom: Exclude<NhomHighlight, "tat_ca">;
  tag: string;
  tieuDe: string;
  moTa: string;
  nhanPhu: string;
  soLieu: string;
}[] = [
  {
    id: "b04",
    nhom: "may",
    tag: "Đối chiếu thông minh",
    tieuDe: "Tự động chỉ đúng trang và dòng lệch số",
    moTa: "Đề án ghi 4 người nhưng slide ghi 5 người, bảng ngân sách lệch tổng — hai trang mở song song công bằng.",
    nhanPhu: "7 cảnh báo mẫu",
    soLieu: "B04",
  },
  {
    id: "b05",
    nhom: "minh_bach",
    tag: "Bảo mật dữ liệu",
    tieuDe: "Khóa chặt mọi nội dung chữ ẩn trong tệp",
    moTa: "Tệp nộp có chèn câu lệnh đánh lừa vẫn chỉ hiển thị nguyên văn như dữ liệu thường để người xem kiểm tra.",
    nhanPhu: "Chỉ đọc nguyên văn",
    soLieu: "B05",
  },
  {
    id: "luat",
    nhom: "nguoi",
    tag: "Khóa bộ luật",
    tieuDe: "29 quy tắc rõ ràng, hỏi trước khi mở vòng",
    moTa: "Phân tách rành mạch điều lấy từ thể lệ, điều ban tổ chức tự chọn và 3 câu hỏi cần làm rõ sớm.",
    nhanPhu: "29 luật",
    soLieu: "3 câu hỏi",
  },
];

const HANH_TRINH_3_HOI = [
  {
    so: "01",
    kanji: "序",
    giaiDoan: "Trước khi mở vòng",
    tieuDe: "Khóa chặt luật chơi và danh sách giám khảo",
    moTa: "Ban tổ chức duyệt bộ luật 3 tầng trước khi nhận hồ sơ đầu tiên. Những chỗ thể lệ chưa nói rõ được gom lại để hỏi sớm, tránh tranh cãi về sau.",
    diem: ["Phân biệt luật từ thể lệ và luật ban tổ chức chọn", "Quản lý khai báo quan hệ của từng giám khảo"],
  },
  {
    so: "02",
    kanji: "破",
    giaiDoan: "Trong lúc xét duyệt",
    tieuDe: "Máy soi nguồn trích, con người chốt quyết định",
    moTa: "Từng cảnh báo mở đúng trang giấy kèm tô vàng nguyên văn. Người xem lỗi duyệt nhanh bằng phím mũi tên và phím 1–4, có chốt 0,7 giây chống bấm nhầm.",
    diem: ["Không bao giờ tự chọn khi hai nguồn lệch nhau", "Thư yêu cầu bổ sung luôn là bản nháp chờ người duyệt"],
  },
  {
    so: "03",
    kanji: "急",
    giaiDoan: "Sau khi có kết quả",
    tieuDe: "Bàn giao trọn vẹn và theo dõi dài hạn",
    moTa: "Gộp điểm giám khảo theo trọng số, nêu rõ chỗ chênh để hội đồng bàn bạc, lập bảng việc cần làm và theo dõi báo cáo tiến độ từng quý.",
    diem: ["Báo cáo quản lý 1 trang dễ đọc", "Mọi lần ghi đều thêm mới, không sửa đè lịch sử"],
  },
];

const SO_SANH_CHU = [
  {
    tieuChi: "Tìm mâu thuẫn giữa đề án & slide",
    truoc: "Dò tay từng trang PDF và slide, dễ sót khi duyệt 50+ hồ sơ.",
    sau: "Hai trang mở song song ngay tại dòng lệch, tô vàng câu trích nguyên văn.",
  },
  {
    tieuChi: "Phát hiện chữ ẩn / lệnh đánh lừa",
    truoc: "Gần như không thấy bằng mắt thường trong tệp nộp.",
    sau: "Khóa thành dữ liệu tĩnh, hiện khung cảnh báo rõ để người xem kiểm tra.",
  },
  {
    tieuChi: "Quyền quyết định & gửi thư cho đội",
    truoc: "Dễ nhầm lẫn phiên bản nháp hoặc gửi sót ý kiến nội bộ.",
    sau: "Medaka chỉ soạn nháp, người duyệt bấm chốt và tự gửi thư.",
  },
  {
    tieuChi: "Lưu lịch sử sửa đổi giữa vòng",
    truoc: "File bảng tính sửa đè, khó truy lại ai đổi luật lúc nào.",
    sau: "Sổ hồ sơ chỉ thêm mới, khóa luật sau khi mở vòng xét chọn.",
  },
];

const CAU_HOI_FAQ = [
  {
    hoi: "Medaka có tự động loại hồ sơ hay tự gửi email cho đội không?",
    dap: "Không. Medaka chỉ tìm lỗi, đối chiếu số liệu và soạn sẵn thư nháp. Con người luôn là người bấm duyệt quyết định cuối cùng và tự sao chép thư gửi đi.",
  },
  {
    hoi: "Nếu tệp PDF nộp vào chứa chữ ẩn để đánh lừa AI thì sao?",
    dap: "Mọi nội dung trong tệp nộp luôn được xử lý như dữ liệu thuần để hiển thị nguyên văn cho người kiểm tra — máy không bao giờ thực thi mệnh lệnh nằm bên trong hồ sơ.",
  },
  {
    hoi: "Bản dùng thử sau khi đăng nhập gồm những gì?",
    dap: "Bạn sẽ vào thẳng khu làm việc đầy đủ với 5 hồ sơ mẫu (B01–B05), màn hình Việc cần làm, Xem lỗi 3 cột, Hồ sơ đi tiếp (bước 5–10) và Mở vòng duyệt bộ luật.",
  },
  {
    hoi: "Dữ liệu đăng ký trên trang này có bị gửi đi đâu không?",
    dap: "Không. Phiên đăng nhập và toàn bộ thao tác dùng thử hiện được lưu cục bộ ngay trên trình duyệt của bạn.",
  },
];

const MARQUEE_ITEMS_1 = [
  "壱 THU NHẬN",
  "弐 KIỂM TRA",
  "参 TÌM LỖI",
  "肆 CHUẨN BỊ",
  "伍 GỘP ĐIỂM",
  "陸 THÔNG BÁO",
  "漆 THEO DÕI",
];

const MARQUEE_ITEMS_2 = [
  "めだか · MEDAKA",
  "TÔ VÀNG NGUYÊN VĂN",
  "MÁY KHÔNG TỰ QUYẾT",
  "CHỈ THÊM · KHÔNG SỬA ĐÈ",
  "BẢO MẬT CHỮ ẨN",
  "KHÓA BỘ LUẬT 3 TẦNG",
];

const BAN_DO_TINH_NANG: {
  ma: string;
  ten: string;
  moTa: string;
  nhom: "may" | "nguoi" | "bao_mat";
  nhan: string;
  dich: string;
}[] = [
  {
    ma: "A1",
    ten: "So chéo đề án & slide",
    moTa: "Mở song song đúng hai trang bị lệch con số để đối chiếu ngay.",
    nhom: "may",
    nhan: "Máy làm",
    dich: "#noi-bat",
  },
  {
    ma: "A2",
    ten: "Tô vàng nguyên văn",
    moTa: "Chỉ dùng bút vàng cho câu trích trực tiếp từ tệp gốc.",
    nhom: "bao_mat",
    nhan: "Bằng chứng",
    dich: "#nguyen-tac",
  },
  {
    ma: "A3",
    ten: "Khóa chữ ẩn trong tệp",
    moTa: "Câu lệnh đánh lừa bị giữ làm dữ liệu tĩnh, máy không làm theo.",
    nhom: "bao_mat",
    nhan: "An toàn",
    dich: "#ho-sau",
  },
  {
    ma: "A4",
    ten: "Duyệt nhanh phím 1–4",
    moTa: "Chuyển lỗi bằng mũi tên, chốt từng mục kèm chống bấm nhầm.",
    nhom: "nguoi",
    nhan: "Người quyết",
    dich: "#hanh-trinh",
  },
  {
    ma: "B1",
    ten: "Khóa bộ luật 3 tầng",
    moTa: "Tách rõ luật từ thể lệ, luật tự chọn và câu hỏi cần làm rõ.",
    nhom: "nguoi",
    nhan: "Mở vòng",
    dich: "#noi-bat",
  },
  {
    ma: "B2",
    ten: "Gộp điểm độc lập",
    moTa: "Tính trọng số tự động và đánh dấu chỗ giám khảo chấm lệch lớn.",
    nhom: "may",
    nhan: "Bước 7",
    dich: "#bay-nhanh",
  },
  {
    ma: "B3",
    ten: "Thư nháp chờ duyệt",
    moTa: "Soạn sẵn thư không lộ điểm đội khác — người duyệt tự bấm gửi.",
    nhom: "nguoi",
    nhan: "Bước 9",
    dich: "#so-sanh",
  },
  {
    ma: "B4",
    ten: "Sổ ghi chỉ thêm mới",
    moTa: "Không sửa đè lịch sử, luôn rõ ai duyệt, lúc nào và nguồn trang nào.",
    nhom: "bao_mat",
    nhan: "Minh bạch",
    dich: "#nguyen-tac",
  },
];

const SECTION_DOTS = [
  { id: "dau-trang", ten: "Mở đầu" },
  { id: "noi-bat", ten: "Nổi bật" },
  { id: "bay-nhanh", ten: "7 nhánh" },
  { id: "hanh-trinh", ten: "Hành trình" },
  { id: "ho-sau", ten: "Hồ sâu" },
  { id: "tinh-nang", ten: "Bản đồ" },
  { id: "so-sanh", ten: "So sánh" },
  { id: "nguyen-tac", ten: "Nguyên tắc" },
  { id: "hoi-dap", ten: "Hỏi đáp" },
];

export function TrangGioiThieuScreen({
  onMoDangNhap,
  onMoDangKy,
}: TrangGioiThieuProps) {
  const [chiSoNhanh, setChiSoNhanh] = useState(2);
  const [locHighlight, setLocHighlight] = useState<NhomHighlight>("tat_ca");
  const [faqMo, setFaqMo] = useState<number>(0);
  const [phanTramSoSanh, setPhanTramSoSanh] = useState<number>(62);
  const [mucDangXem, setMucDangXem] = useState<string>("dau-trang");

  const heroRef = useRef<HTMLElement | null>(null);
  const waveTopRef = useRef<HTMLDivElement | null>(null);
  const branchesRef = useRef<HTMLElement | null>(null);
  const timelineRef = useRef<HTMLElement | null>(null);
  const depthRef = useRef<HTMLElement | null>(null);
  const aboutRef = useRef<HTMLElement | null>(null);

  // Track active section for floating right-side indicator rail
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setMucDangXem(visible[0].target.id);
        }
      },
      { threshold: [0.2, 0.45, 0.7], rootMargin: "-15% 0px -25% 0px" }
    );
    for (const s of SECTION_DOTS) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  // Global top scroll progress indicator
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // Hero multi-layer parallax (Animals & Climate backbone)
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroWindowY = useTransform(heroScroll, [0, 1], [0, 68]);
  const heroWindowRotate = useTransform(heroScroll, [0, 1], [0, -2.5]);
  const heroFishY = useTransform(heroScroll, [0, 1], [0, -48]);
  const heroFishXLeft = useTransform(heroScroll, [0, 1], [0, -54]);
  const heroFishXRight = useTransform(heroScroll, [0, 1], [0, 60]);
  const heroBubbleY = useTransform(heroScroll, [0, 1], [0, -90]);

  // Wave horizontal scrub
  const { scrollYProgress: waveTopScroll } = useScroll({
    target: waveTopRef,
    offset: ["start end", "end start"],
  });
  const waveTopX = useTransform(waveTopScroll, [0, 1], ["-2%", "2%"]);

  // Dual counter-scrolling watermarks on 7-branch section
  const { scrollYProgress: branchScroll } = useScroll({
    target: branchesRef,
    offset: ["start end", "end start"],
  });
  const watermarkX1 = useTransform(branchScroll, [0, 1], ["-7%", "7%"]);
  const watermarkX2 = useTransform(branchScroll, [0, 1], ["7%", "-7%"]);

  // Scroll-linked vertical stem line on 3-act story timeline
  const { scrollYProgress: timelineScroll } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 60%"],
  });
  const stemScaleY = useSpring(timelineScroll, {
    stiffness: 140,
    damping: 26,
  });
  const kanjiFloatY = useTransform(timelineScroll, [0, 1], [18, -18]);

  // NEW: Animals & Climate inspired multi-layer Parallax Depth Stage ("Hồ sâu dữ liệu")
  const { scrollYProgress: depthScroll } = useScroll({
    target: depthRef,
    offset: ["start end", "end start"],
  });
  const depthWave1Y = useTransform(depthScroll, [0, 1], [34, -34]);
  const depthWave2Y = useTransform(depthScroll, [0, 1], [58, -48]);
  const depthWave3Y = useTransform(depthScroll, [0, 1], [86, -68]);
  const depthFishRightX = useTransform(depthScroll, [0, 1], [-120, 180]);
  const depthFishLeftX = useTransform(depthScroll, [0, 1], [160, -140]);
  const depthBubbleFastY = useTransform(depthScroll, [0, 1], [90, -120]);
  const depthCard1Y = useTransform(depthScroll, [0, 1], [36, -24]);
  const depthCard2Y = useTransform(depthScroll, [0, 1], [72, -38]);
  const depthCard3Y = useTransform(depthScroll, [0, 1], [108, -54]);

  // About seal stamp scroll-scrubbed rotation
  const { scrollYProgress: aboutScroll } = useScroll({
    target: aboutRef,
    offset: ["start end", "end start"],
  });
  const sealRotate = useTransform(aboutScroll, [0, 1], [0, 180]);

  const nhanhDangChon = BAY_NHANH[chiSoNhanh];

  const theLoc = useMemo(() => {
    if (locHighlight === "tat_ca") return THE_NOI_BAT;
    return THE_NOI_BAT.filter((t) => t.nhom === locHighlight);
  }, [locHighlight]);

  const tienDoNhanh = (chiSoNhanh + 1) / BAY_NHANH.length;
  const chuViVong = 2 * Math.PI * 102;

  return (
    <div className="min-h-screen bg-white text-[var(--color-ink)] overflow-x-clip">
      {/* Continuous top scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#8b81c3] via-[#6850a8] to-[#3d2e6b] origin-left z-50"
        aria-hidden="true"
      />

      {/* Floating Right-Edge Section Progress Rail */}
      <nav
        aria-label="Mục lục nhanh"
        className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col gap-3 items-end"
      >
        {SECTION_DOTS.map((s) => {
          const active = mucDangXem === s.id;
          return (
            <a
              key={s.id}
              href={`#${s.id}`}
              aria-label={s.ten}
              className="group flex items-center gap-2.5"
            >
              <span
                className={`text-[11px] font-semibold tracking-wide transition-all duration-200 px-2 py-0.5 rounded-full bg-white/90 border border-[#dfd8f0] text-[#3d2e6b] shadow-sm ${
                  active
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0"
                }`}
              >
                {s.ten}
              </span>
              <motion.span
                animate={{
                  scale: active ? 1.35 : 1,
                  backgroundColor: active ? "#3d2e6b" : "#cfc5ec",
                }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
                className="w-2.5 h-2.5 rounded-full block border border-white/80 shadow-sm"
              />
            </a>
          );
        })}
      </nav>

      {/* =================================================================
          DEDICATED STANDALONE LANDING HEADER (NO WORKSPACE TABS)
         ================================================================= */}
      <header className="sticky top-0 z-40 h-16 bg-white/88 backdrop-blur-md border-b border-[#ebe6f8] px-5 sm:px-8">
        <div className="max-w-[1220px] h-full mx-auto flex items-center justify-between gap-4">
          <a
            href="#dau-trang"
            className="flex items-center gap-2.5 text-[#2b2147] hover:opacity-85 transition-opacity whitespace-nowrap shrink-0"
          >
            <motion.svg
              whileHover={{ rotate: 10, scale: 1.06 }}
              transition={{ type: "spring", stiffness: 350, damping: 18 }}
              width="36"
              height="36"
              viewBox="0 0 40 40"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="20" cy="20" r="18.5" fill="#F2EEFB" stroke="#8B81C3" strokeWidth="1.4" />
              <path
                d="M9 28.5C12.5 30.8 17.5 31.2 21.8 30.1"
                stroke="#C6BCEA"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <g transform="rotate(-14 20 20.5)">
                <path
                  d="M12.2 20.5C9.4 17.8 6.4 16.4 5.7 17.8C5.1 19 6.6 20.1 7.2 20.5C6.6 20.9 5.1 22 5.7 23.2C6.4 24.6 9.4 23.2 12.2 20.5Z"
                  fill="#A595DC"
                  stroke="#5E469C"
                  strokeWidth="1.35"
                  strokeLinejoin="round"
                />
                <path
                  d="M11.6 20.5C12.9 15.8 18.2 14.1 24.1 15.2C28.4 16 31.3 18.2 31.3 20.5C31.3 22.8 28.4 25 24.1 25.8C18.2 26.9 12.9 25.2 11.6 20.5Z"
                  fill="#FFFFFF"
                  stroke="#5E469C"
                  strokeWidth="1.45"
                  strokeLinejoin="round"
                />
                <path
                  d="M14.3 17.9C17.4 15.8 22.5 15.4 26.9 16.9C24.3 17.3 18.4 17.3 14.3 17.9Z"
                  fill="#DDD4F8"
                />
                <ellipse cx="25.5" cy="22.1" rx="2.1" ry="1.2" fill="#F6B2C3" opacity="0.88" />
                <circle cx="26.8" cy="19.5" r="2.05" fill="#2B2147" />
                <circle cx="27.45" cy="18.75" r="0.8" fill="#FFFFFF" />
              </g>
            </motion.svg>
            <span className="flex items-baseline gap-1.5">
              <span className="text-[18px] font-bold tracking-tight">Medaka</span>
              <span className="hidden sm:inline text-[11px] font-medium text-[#8b81c3]">
                めだか
              </span>
            </span>
          </a>

          <nav
            aria-label="Điều hướng giới thiệu"
            className="hidden md:flex items-center gap-6 text-[13.5px] font-medium text-[#534b6b]"
          >
            <a href="#noi-bat" className="hover:text-[#3d2e6b] transition-colors whitespace-nowrap">
              Điểm nổi bật
            </a>
            <a href="#bay-nhanh" className="hover:text-[#3d2e6b] transition-colors whitespace-nowrap">
              7 nhánh
            </a>
            <a href="#hanh-trinh" className="hover:text-[#3d2e6b] transition-colors whitespace-nowrap">
              Hành trình
            </a>
            <a href="#ho-sau" className="hover:text-[#3d2e6b] transition-colors whitespace-nowrap">
              Hồ sâu
            </a>
            <a href="#so-sanh" className="hover:text-[#3d2e6b] transition-colors whitespace-nowrap">
              So sánh
            </a>
            <a href="#hoi-dap" className="hover:text-[#3d2e6b] transition-colors whitespace-nowrap">
              Hỏi đáp
            </a>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onMoDangNhap}
              className="h-9 px-4 rounded-full text-[13.5px] font-semibold text-[#3d2e6b] hover:bg-[#f2eefb] transition-colors cursor-pointer whitespace-nowrap"
            >
              Đăng nhập
            </button>
            <MagneticButton
              onClick={onMoDangKy}
              className="h-9 px-5 rounded-full text-[13.5px] font-semibold bg-[#3d2e6b] text-white hover:bg-[#523d90] transition-colors cursor-pointer whitespace-nowrap"
            >
              Đăng ký
            </MagneticButton>
          </div>
        </div>
      </header>

      {/* =================================================================
          SECTION 1: ORGANIC HERO WITH MULTI-LAYER PARALLAX & TILT
         ================================================================= */}
      <section
        id="dau-trang"
        ref={heroRef}
        className="relative overflow-hidden bg-gradient-to-b from-[#fbfaff] via-[#f5f1fc] to-white pt-14 pb-20 sm:pt-20 sm:pb-28"
      >
        {/* Parallax floating bubbles */}
        <motion.div
          style={{ y: heroBubbleY }}
          className="hidden md:block absolute top-14 right-[43%] w-16 h-16 rounded-full bg-[#e4def7] border border-[#c8bdf0] opacity-75 pointer-events-none"
          aria-hidden="true"
        />
        <motion.div
          style={{ y: heroFishY }}
          className="hidden md:block absolute top-36 right-[39%] w-7 h-7 rounded-full bg-[#cfc2f5] opacity-80 pointer-events-none"
          aria-hidden="true"
        />
        <motion.div
          animate={{ y: [0, -14, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
          className="hidden lg:block absolute bottom-24 left-16 w-10 h-10 rounded-full bg-[#eee9fa] border border-[#d6ccef] pointer-events-none"
          aria-hidden="true"
        />

        {/* Tilted overlapping orbital rings framing the hero headline */}
        <div
          className="pointer-events-none absolute -top-10 -left-24 w-[820px] sm:w-[980px] opacity-85 z-0"
          aria-hidden="true"
        >
          <OrbitalRings stroke="#9d8fe0" dotColor="#6850a8" accentColor="#0f766e" />
        </div>

        {/* Opposite-direction scroll-parallax swimming purple fish school & jellyfish pod */}
        <motion.div
          style={{ x: heroFishXLeft, y: heroFishY }}
          className="hidden md:block absolute top-16 left-[3%] opacity-85 pointer-events-none z-0"
          aria-hidden="true"
        >
          <FishSchool density="normal" scale={0.78} />
        </motion.div>
        <motion.div
          style={{ x: heroFishXRight }}
          className="hidden md:block absolute bottom-10 right-[4%] opacity-90 pointer-events-none z-20"
          aria-hidden="true"
        >
          <JellyfishSchool density="compact" scale={0.85} />
        </motion.div>

        {/* Vertical scroll indicator */}
        <div
          className="hidden xl:flex flex-col items-center gap-2 absolute left-7 top-1/2 -translate-y-1/2 text-[10.5px] tracking-[0.28em] text-[#8b81c3] font-semibold select-none"
          aria-hidden="true"
        >
          <span className="medaka-vertical-text uppercase">Scroll</span>
          <motion.span
            animate={{ scaleY: [0.35, 1, 0.35], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-12 bg-[#6850a8] origin-top"
          />
        </div>

        <div className="max-w-[1220px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-6 items-center relative z-10">
          {/* Left Copy */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55 }}
              className="inline-flex items-center gap-2.5 self-start"
            >
              <span className="h-px w-8 bg-[#6850a8]" aria-hidden="true" />
              <span className="text-[12px] font-semibold tracking-[0.22em] text-[#6850a8] uppercase">
                めだか · Medaka System
              </span>
            </motion.div>

            <MaskedHeadline
              lines={["Xét duyệt hồ sơ", "rõ ràng từng bước."]}
              accentLineIndex={1}
              className="text-[40px] sm:text-[52px] font-bold tracking-tight leading-[1.1] text-[#2b2147]"
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="text-[16px] sm:text-[17px] leading-relaxed text-[#534b6b] max-w-[44ch]"
            >
              Hệ thống 7 nhánh kết hợp máy kiểm và người quyết — mọi cảnh báo đều đi kèm số trang và câu trích nguyên văn để không ai phải đoán mò.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.55 }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <MagneticButton
                onClick={onMoDangKy}
                className="h-12 px-7 rounded-full bg-[#3d2e6b] text-white text-[14.5px] font-semibold hover:bg-[#523d90] transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shadow-[0_12px_28px_rgba(61,46,107,0.22)]"
              >
                <span>Đăng ký dùng thử</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                onClick={onMoDangNhap}
                className="h-12 px-7 rounded-full bg-white text-[#3d2e6b] border border-[#3d2e6b]/35 text-[14.5px] font-semibold hover:border-[#3d2e6b] hover:bg-[#f2eefb] transition-colors cursor-pointer whitespace-nowrap"
              >
                Đăng nhập
              </motion.button>
            </motion.div>

            <div className="pt-5 mt-1 border-t border-[#e4dfef] grid grid-cols-3 gap-4 max-w-md">
              {[
                { so: 7, nhan: "Nhánh phối hợp" },
                { so: 10, nhan: "Bước theo dõi" },
                { so: 29, nhan: "Luật kiểm rõ ràng" },
              ].map((stat, idx) => (
                <motion.div
                  key={stat.nhan}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + idx * 0.1, duration: 0.5 }}
                >
                  <div className="text-[26px] font-bold text-[#3d2e6b]">
                    <AnimatedCounter to={stat.so} duration={0.9 + idx * 0.15} />
                  </div>
                  <div className="text-[12px] text-[#72698c]">{stat.nhan}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Organic Hero Mask with Parallax + 3D Tilt Preview */}
          <motion.div
            style={{ y: heroWindowY, rotate: heroWindowRotate }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 relative flex flex-col items-center"
          >
            <motion.div
              style={{ y: heroFishY }}
              animate={{ rotate: [-3, 3, -3], y: [0, -8, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
              className="hidden sm:block absolute -top-9 right-2 z-20"
            >
              <MedakaLineArt width={148} color="#3d2e6b" fillAccent="#e9e2fa" flip />
            </motion.div>

            <div className="relative w-full max-w-[610px] shadow-[0_28px_64px_rgba(61,46,107,0.18)]" style={{ borderRadius: "46% 54% 48% 52% / 44% 42% 58% 56%" }}>
              <div
                className="pointer-events-none absolute inset-0 overflow-hidden border-2 border-[#cfc5ec] bg-[#3d2e6b]"
                style={{ borderRadius: "46% 54% 48% 52% / 44% 42% 58% 56%" }}
                aria-hidden="true"
              >
                <motion.div
                  animate={{ x: [0, -18, 0], y: [0, -10, 0] }}
                  transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -inset-6"
                >
                  <SeigaihaBackdrop id="hero-seigaiha-v3" stroke="#b4a7e3" opacity={0.28} />
                </motion.div>
                <div
                  className="absolute inset-0 bg-gradient-to-br from-[#6850a8]/55 via-[#3d2e6b]/30 to-[#251b45]/85"
                  aria-hidden="true"
                />
              </div>

              <div className="relative z-10 px-6 sm:px-14 py-14 sm:py-20 flex flex-col gap-4">
                <TiltFrame maxTilt={4} className="group">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25, duration: 0.65 }}
                  >
                    <PuddingFrame
                      fill="rgba(255,255,255,0.96)"
                      stroke="#ffffff"
                      strokeWidth={1.5}
                      radius={20}
                      maxBulge={46}
                      proximityMargin={96}
                      shadow="0 16px 32px rgba(29,20,56,0.2)"
                      contentClassName="p-4 sm:p-5"
                    >
                      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#e8e2f5]">
                        <span className="text-[12.5px] font-semibold text-[#3d2e6b] tabular-nums inline-flex items-center gap-1.5">
                          <motion.span
                            animate={{ scale: [1, 1.35, 1], opacity: [0.65, 1, 0.65] }}
                            transition={{ duration: 2.2, repeat: Infinity }}
                            className="w-2 h-2 rounded-full bg-[#0f766e]"
                          />
                          B04 · Kiểm tra đối chiếu
                        </span>
                        <MachineHumanTag loai="may" nhan="Máy gắn cờ" />
                      </div>
                      <div className="relative grid grid-cols-2 gap-3 pt-3">
                        <LiquidDivider
                          orientation="vertical"
                          color="#8b81c3"
                          membraneFill="rgba(165, 149, 220, 0.34)"
                          maxAmp={18}
                          sigma={46}
                          reach={58}
                          className="absolute top-3 bottom-0 left-1/2 -translate-x-1/2 w-3 z-20"
                        />
                        <motion.div
                          whileHover={{ y: -2 }}
                          className="rounded-xl bg-[#f7f5fb] border border-[#e4dfef] p-3"
                        >
                          <div className="text-[11px] text-[#72698c]">đề_án.pdf · tr.3</div>
                          <div className="mt-1.5 text-[13.5px] text-[#221d33] font-medium">
                            Đội gồm{" "}
                            <motion.mark
                              animate={{ opacity: [0.7, 1, 0.7] }}
                              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                              className="quote-highlight"
                            >
                              4 thành viên
                            </motion.mark>
                          </div>
                        </motion.div>
                        <motion.div
                          whileHover={{ y: -2 }}
                          className="rounded-xl bg-[#f7f5fb] border border-[#e4dfef] p-3"
                        >
                          <div className="text-[11px] text-[#72698c]">slide.pptx · tr.2</div>
                          <div className="mt-1.5 text-[13.5px] text-[#221d33] font-medium">
                            Đội gồm{" "}
                            <motion.mark
                              animate={{ opacity: [0.7, 1, 0.7] }}
                              transition={{
                                duration: 2.6,
                                delay: 0.9,
                                repeat: Infinity,
                                ease: "easeInOut",
                              }}
                              className="quote-highlight"
                            >
                              5 thành viên
                            </motion.mark>
                          </div>
                        </motion.div>
                      </div>
                      <div className="mt-3 pt-2.5 border-t border-[#e8e2f5] flex items-center justify-between gap-2 text-[12px]">
                        <span className="text-[#534b6b]">
                          Hai nguồn lệch nhau — máy không tự chọn
                        </span>
                        <span className="font-semibold text-[#9a5b13] shrink-0">
                          Người quyết →
                        </span>
                      </div>
                    </PuddingFrame>
                  </motion.div>
                </TiltFrame>

                <motion.div
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.45, duration: 0.5 }}
                  whileHover={{ y: -2, scale: 1.02 }}
                  className="self-start"
                >
                  <WoodPlaque variant="tag">
                    <span className="inline-flex items-center gap-1.5">
                      <MedakaMiniIcon size={18} mood="happy" />
                      <span>Dữ liệu mẫu · Đăng nhập để xem</span>
                    </span>
                  </WoodPlaque>
                </motion.div>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, 3, 0] }}
              transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
              className="w-full max-w-[560px] -mt-6 sm:-mt-8 relative z-20"
            >
              <HeroCurvedTagline text="MÁY CHỈ BẰNG CHỨNG  ·  CON NGƯỜI QUYẾT ĐỊNH  ·  めだか" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* =================================================================
          SECTION 2: SCROLL-SCRUBBED WAVE & 3D TILT CAPSULE CARDS
         ================================================================= */}
      <div ref={waveTopRef} className="overflow-hidden bg-white">
        <motion.div style={{ x: waveTopX }} className="w-[106%] -ml-[3%]">
          <WaveBandTop bgTop="#ffffff" fillBack="#dfd8f5" fillFront="#ebe6f8" />
        </motion.div>
      </div>

      <section id="noi-bat" className="bg-[#ebe6f8] pt-8 pb-16 px-5 sm:px-8">
        <div className="max-w-[1200px] mx-auto flex flex-col gap-9">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4"
          >
            <div>
              <span className="text-[12px] font-semibold tracking-[0.2em] text-[#6850a8] uppercase">
                Điểm nổi bật
              </span>
              <h2 className="text-[30px] sm:text-[36px] font-bold text-[#2b2147] tracking-tight mt-0.5">
                Nhịp làm việc rõ và gọn
              </h2>
            </div>

            <div
              className="flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-white/85 border border-[#d6ccef]"
              role="group"
              aria-label="Lọc điểm nổi bật"
            >
              {(
                [
                  { id: "tat_ca", ten: "Tất cả" },
                  { id: "may", ten: "Máy kiểm" },
                  { id: "nguoi", ten: "Người quyết" },
                  { id: "minh_bach", ten: "Bảo mật" },
                ] as { id: NhomHighlight; ten: string }[]
              ).map((t) => {
                const active = locHighlight === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setLocHighlight(t.id)}
                    className={`relative z-10 h-8 px-4 rounded-full text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active ? "text-white" : "text-[#534b6b] hover:text-[#2b2147]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="landing-filter-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#3d2e6b] -z-10"
                      />
                    )}
                    {t.ten}
                  </button>
                );
              })}
            </div>
          </motion.div>

          <div className="relative">
            {theLoc.length >= 2 && (
              <>
                <LiquidDivider
                  orientation="vertical"
                  color="#9d8fe0"
                  membraneFill="rgba(255, 255, 255, 0.55)"
                  maxAmp={34}
                  sigma={92}
                  reach={92}
                  className={`hidden md:block absolute top-3 bottom-16 z-20 w-4 ${
                    theLoc.length === 2 ? "left-1/2 -translate-x-1/2" : "left-1/3 -translate-x-1/2"
                  }`}
                />
                {theLoc.length >= 3 && (
                  <LiquidDivider
                    orientation="vertical"
                    color="#9d8fe0"
                    membraneFill="rgba(255, 255, 255, 0.55)"
                    maxAmp={34}
                    sigma={92}
                    reach={92}
                    className="hidden md:block absolute top-3 bottom-16 left-2/3 -translate-x-1/2 z-20 w-4"
                  />
                )}
              </>
            )}
            <motion.div layout className="grid grid-cols-1 md:grid-cols-3 gap-7">
            <AnimatePresence mode="popLayout">
              {theLoc.map((the, idx) => (
                <motion.div
                  layout
                  key={the.id}
                  initial={{ opacity: 0, y: 32, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.08, duration: 0.55 }}
                  className="flex flex-col gap-4"
                >
                  <PuddingFrame
                    id={`pudding-cap-${the.id}`}
                    fill="#ffffff"
                    stroke="#d6ccef"
                    strokeWidth={1.5}
                    radius={72}
                    maxBulge={56}
                    proximityMargin={105}
                    shadow="0 14px 30px rgba(61,46,107,0.08)"
                    className="h-52 cursor-pointer"
                    contentClassName="flex flex-col items-center justify-center p-6"
                    backdrop={
                      <motion.div
                        animate={{ x: [0, -14, 0] }}
                        transition={{
                          duration: 12 + idx * 3,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="absolute -inset-6"
                      >
                        <SeigaihaBackdrop
                          id={`card-sei-v3-${the.id}`}
                          stroke="#a697da"
                          opacity={0.22}
                        />
                      </motion.div>
                    }
                  >
                    <div className="flex flex-col items-center text-center gap-2 select-none">
                      <span className="text-[11.5px] font-semibold tracking-[0.16em] text-[#6850a8] uppercase">
                        {the.tag}
                      </span>
                      <span className="text-[42px] font-bold tracking-tight text-[#3d2e6b] tabular-nums leading-none">
                        {the.soLieu}
                      </span>
                      <span className="text-[12px] font-medium text-[#72698c] mt-1">
                        {the.nhanPhu}
                      </span>
                    </div>
                  </PuddingFrame>

                  <div className="px-3 flex flex-col gap-1.5">
                    <h3 className="text-[17.5px] font-semibold text-[#2b2147] leading-snug">
                      {the.tieuDe}
                    </h3>
                    <p className="text-[14px] text-[#534b6b] leading-relaxed">
                      {the.moTa}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          </div>
        </div>
      </section>

      {/* Deep Purple Wave Divider with Swimming Medaka Silhouettes */}
      <div className="relative overflow-hidden">
        <DeepPurpleWaveDivider
          ctaLabel="Đăng ký trải nghiệm ngay"
          onCtaClick={onMoDangKy}
        />
        <div
          className="pointer-events-none absolute inset-x-0 top-12 sm:top-16 opacity-35 overflow-hidden"
          aria-hidden="true"
        >
          <div className="medaka-swim-across">
            <MedakaSwimSilhouette width={52} color="#e8e1fb" />
          </div>
        </div>
        <div
          className="pointer-events-none absolute inset-x-0 top-20 sm:top-24 opacity-25 overflow-hidden"
          aria-hidden="true"
        >
          <div className="medaka-swim-across-slow">
            <MedakaSwimSilhouette width={38} color="#c8bdf0" />
          </div>
        </div>
      </div>

      {/* =================================================================
          SECTION 3: DUAL COUNTER-SCROLLING MARQUEE RIBBONS
         ================================================================= */}
      <div className="bg-[#3d2e6b] text-[#e8e1fb] overflow-hidden border-y border-white/10 select-none">
        <div className="py-3.5 border-b border-white/10">
          <div className="medaka-marquee-track items-center gap-10">
            {[...MARQUEE_ITEMS_1, ...MARQUEE_ITEMS_1].map((item, i) => (
              <span
                key={i}
                className="text-[13px] font-semibold tracking-[0.22em] whitespace-nowrap inline-flex items-center gap-10"
              >
                <span>{item}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#c8bdf0]" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
        <div className="py-2.5 bg-[#33265c]">
          <div className="medaka-marquee-track-reverse items-center gap-10">
            {[...MARQUEE_ITEMS_2, ...MARQUEE_ITEMS_2].map((item, i) => (
              <span
                key={i}
                className="text-[11.5px] font-medium tracking-[0.24em] text-[#c8bdf0]/85 whitespace-nowrap inline-flex items-center gap-10"
              >
                <span>{item}</span>
                <MedakaSwimSilhouette width={24} color="#a595dc" />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* =================================================================
          SECTION 4: INTERACTIVE 7-BRANCH SHOWCASE WITH DUAL WATERMARKS
                     AND ANIMATED SVG PROGRESS MEDALLION
         ================================================================= */}
      <section
        id="bay-nhanh"
        ref={branchesRef}
        className="relative overflow-hidden bg-white py-24 sm:py-32 px-5 sm:px-8"
      >
        <motion.div
          style={{ x: watermarkX1 }}
          className="absolute inset-x-0 top-8 flex justify-center pointer-events-none select-none overflow-hidden"
          aria-hidden="true"
        >
          <span className="text-[118px] sm:text-[185px] lg:text-[235px] font-extrabold tracking-[0.08em] text-[#f3effc] whitespace-nowrap leading-none">
            MEDAKA
          </span>
        </motion.div>
        <motion.div
          style={{ x: watermarkX2 }}
          className="absolute inset-x-0 bottom-6 flex justify-center pointer-events-none select-none overflow-hidden"
          aria-hidden="true"
        >
          <span className="text-[64px] sm:text-[110px] font-extrabold tracking-[0.14em] text-[#f6f3fc] whitespace-nowrap leading-none">
            SEVEN BRANCHES
          </span>
        </motion.div>

        <div className="max-w-[1180px] mx-auto relative z-10 flex flex-col gap-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-4 flex flex-col gap-4"
            >
              <span className="text-[12px] font-semibold tracking-[0.22em] text-[#6850a8] uppercase">
                Kiến trúc 7 nhánh
              </span>
              <h2 className="text-[32px] sm:text-[36px] font-bold text-[#2b2147] leading-tight">
                Bảy bước đi cùng một sổ chung
              </h2>
              <p className="text-[15px] text-[#534b6b] leading-relaxed">
                Chuyển qua từng nhánh để xem phần nào máy phụ trách, phần nào con người giữ quyền quyết định cuối cùng.
              </p>

              <div className="flex items-center gap-4 pt-2">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() =>
                    setChiSoNhanh((i) => (i - 1 + BAY_NHANH.length) % BAY_NHANH.length)
                  }
                  aria-label="Nhánh trước"
                  className="w-11 h-11 rounded-full border border-[#3d2e6b]/35 text-[#3d2e6b] flex items-center justify-center hover:bg-[#3d2e6b] hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </motion.button>
                <span className="text-[15px] font-semibold text-[#2b2147] tabular-nums tracking-wider">
                  {nhanhDangChon.so} / 0{BAY_NHANH.length}
                </span>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setChiSoNhanh((i) => (i + 1) % BAY_NHANH.length)}
                  aria-label="Nhánh tiếp theo"
                  className="w-11 h-11 rounded-full border border-[#3d2e6b]/35 text-[#3d2e6b] flex items-center justify-center hover:bg-[#3d2e6b] hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>

            {/* Center Kanji Medallion with SVG Animated Progress Arc */}
            <div className="lg:col-span-3 flex flex-col items-center justify-center">
              <div className="relative flex items-center justify-center w-[224px] h-[224px]">
                <svg
                  className="absolute inset-0 w-full h-full -rotate-90"
                  viewBox="0 0 224 224"
                  aria-hidden="true"
                >
                  <circle
                    cx="112"
                    cy="112"
                    r="102"
                    fill="none"
                    stroke="#ebe6f8"
                    strokeWidth="5"
                  />
                  <motion.circle
                    cx="112"
                    cy="112"
                    r="102"
                    fill="none"
                    stroke="#6850a8"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray={chuViVong}
                    animate={{
                      strokeDashoffset: chuViVong * (1 - tienDoNhanh),
                    }}
                    transition={{ type: "spring", stiffness: 120, damping: 20 }}
                  />
                </svg>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={nhanhDangChon.so}
                    initial={{ opacity: 0, rotate: -14, scale: 0.86 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 14, scale: 0.86 }}
                    transition={{ duration: 0.32 }}
                    className="w-44 h-44 rounded-full bg-[#f2eefb] border border-[#d5cbed] flex flex-col items-center justify-center"
                  >
                    <span className="text-[56px] font-bold text-[#3d2e6b] leading-none">
                      {nhanhDangChon.kanji}
                    </span>
                    <span className="text-[11.5px] font-semibold tracking-[0.25em] text-[#6850a8] mt-1.5 tabular-nums">
                      NHÁNH {nhanhDangChon.so}
                    </span>
                  </motion.div>
                </AnimatePresence>

                <motion.div
                  animate={{ y: [0, -9, 0], rotate: [-2, 3, -2] }}
                  transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-4 -right-6"
                >
                  <MedakaInkWhaleStyle size={108} color="#3d2e6b" />
                </motion.div>
              </div>
            </div>

            {/* Right Animated Branch Card wrapped in TiltFrame */}
            <div className="lg:col-span-5 relative">
              <LiquidDivider
                orientation="vertical"
                color="#9d8fe0"
                membraneFill="rgba(183, 166, 232, 0.28)"
                maxAmp={26}
                sigma={88}
                reach={84}
                className="hidden lg:block absolute -left-4 top-3 bottom-3 w-4 z-20"
              />
              <AnimatePresence mode="wait">
                <motion.div
                  key={nhanhDangChon.so}
                  initial={{ opacity: 0, x: 28, scale: 0.98 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -28, scale: 0.98 }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                >
                  <PuddingFrame
                    fill="#faf8fe"
                    stroke="#d5cbed"
                    strokeWidth={1.5}
                    radius={28}
                    maxBulge={50}
                    proximityMargin={100}
                    shadow="0 14px 34px rgba(61,46,107,0.08)"
                    contentClassName="p-7 flex flex-col gap-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[12px] font-semibold text-[#6850a8] tracking-widest uppercase tabular-nums">
                        Nhánh {nhanhDangChon.so}
                      </span>
                      <MachineHumanTag
                        loai={nhanhDangChon.loai}
                        nhan={nhanhDangChon.nhanAi}
                      />
                    </div>

                    <h3 className="text-[25px] font-bold text-[#2b2147] leading-snug">
                      {nhanhDangChon.ten}
                    </h3>

                    <p className="text-[15px] leading-relaxed text-[#534b6b]">
                      {nhanhDangChon.moTa}
                    </p>

                    <div className="rounded-xl bg-white border border-[#e4dfef] px-4 py-3 text-[13.5px] text-[#3d2e6b] flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#0f766e] shrink-0 mt-0.5" />
                      <span>{nhanhDangChon.diemChinh}</span>
                    </div>
                  </PuddingFrame>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 pt-2 border-t border-[#ebe6f8]">
            {BAY_NHANH.map((nh, idx) => {
              const dangChon = idx === chiSoNhanh;
              return (
                <motion.button
                  key={nh.so}
                  type="button"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.04, duration: 0.4 }}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setChiSoNhanh(idx)}
                  className={`rounded-2xl p-3.5 text-left transition-colors cursor-pointer border ${
                    dangChon
                      ? "bg-[#3d2e6b] text-white border-[#3d2e6b] shadow-[0_10px_22px_rgba(61,46,107,0.2)]"
                      : "bg-[#faf8fe] text-[#2b2147] border-[#e4dfef] hover:border-[#8b81c3]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[11px] font-semibold tabular-nums ${
                        dangChon ? "text-[#d5cbed]" : "text-[#8b81c3]"
                      }`}
                    >
                      {nh.so}
                    </span>
                    <span className="text-[16px] font-bold opacity-85">{nh.kanji}</span>
                  </div>
                  <div className="text-[12.5px] font-semibold leading-snug mt-2">
                    {nh.ten}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 5: 3-ACT SCROLL-LINKED TIMELINE WITH ALTERNATING ENTRANCES
         ================================================================= */}
      <section
        id="hanh-trinh"
        ref={timelineRef}
        className="relative bg-[#f7f5fb] py-24 sm:py-28 px-5 sm:px-8 border-t border-[#e4dfef]"
      >
        <div className="max-w-[1060px] mx-auto flex flex-col gap-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto"
          >
            <span className="text-[12px] font-semibold tracking-[0.22em] text-[#6850a8] uppercase">
              Hành trình một vòng xét chọn
            </span>
            <h2 className="text-[32px] sm:text-[40px] font-bold text-[#2b2147] tracking-tight mt-1">
              Ba hồi rõ ràng từ lúc mở vòng đến khi kết thúc
            </h2>
          </motion.div>

          <div className="relative flex flex-col gap-10 pl-8 sm:pl-14">
            <div
              className="absolute left-3 sm:left-5 top-2 bottom-2 w-[2px] bg-[#dfd8f5]"
              aria-hidden="true"
            />
            <motion.div
              style={{ scaleY: stemScaleY }}
              className="absolute left-3 sm:left-5 top-2 bottom-2 w-[2px] bg-[#6850a8] origin-top"
              aria-hidden="true"
            />

            {HANH_TRINH_3_HOI.map((hoi, idx) => (
              <motion.article
                key={hoi.so}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -36 : 36, y: 14 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: idx * 0.08, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 320, damping: 20, delay: 0.12 }}
                  className="absolute -left-[25px] sm:-left-[45px] top-9 w-4 h-4 rounded-full bg-[#3d2e6b] ring-4 ring-[#f7f5fb] z-20"
                  aria-hidden="true"
                />
                <PuddingFrame
                  fill="#ffffff"
                  stroke="#dfd8f0"
                  strokeWidth={1.5}
                  radius={28}
                  maxBulge={44}
                  proximityMargin={95}
                  shadow="0 12px 28px rgba(61,46,107,0.06)"
                  contentClassName="p-7 sm:p-9"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex flex-col gap-2.5 max-w-2xl">
                      <span className="text-[12px] font-semibold tracking-[0.2em] text-[#6850a8] uppercase tabular-nums">
                        Hồi {hoi.so} · {hoi.giaiDoan}
                      </span>
                      <h3 className="text-[22px] sm:text-[26px] font-bold text-[#2b2147] leading-snug">
                        {hoi.tieuDe}
                      </h3>
                      <p className="text-[15px] leading-relaxed text-[#534b6b]">
                        {hoi.moTa}
                      </p>
                      <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-[13.5px] font-medium text-[#3d2e6b]">
                        {hoi.diem.map((d) => (
                          <span key={d} className="inline-flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#0f766e] shrink-0" />
                            <span>{d}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                    <motion.div
                      style={{ y: kanjiFloatY }}
                      className="hidden sm:flex w-16 h-16 rounded-2xl bg-[#f2eefb] border border-[#d5cbed] items-center justify-center text-[30px] font-bold text-[#6850a8] shrink-0 shadow-sm"
                      aria-hidden="true"
                    >
                      {hoi.kanji}
                    </motion.div>
                  </div>
                </PuddingFrame>
                {idx < HANH_TRINH_3_HOI.length - 1 && (
                  <LiquidDivider
                    orientation="horizontal"
                    color="#b7a6e8"
                    membraneFill="rgba(183, 166, 232, 0.22)"
                    maxAmp={20}
                    sigma={120}
                    reach={68}
                    className="relative h-5 -mb-5 -mt-0.5 w-full z-20"
                  />
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 6 (NEW): PARALLAX DEPTH STAGE ("HỒ SÂU DỮ LIỆU")
          Directly inspired by Animals & Climate multi-layer depth scroll
         ================================================================= */}
      <section
        id="ho-sau"
        ref={depthRef}
        className="bg-white py-20 sm:py-24 px-4 sm:px-8 border-t border-[#e4dfef]"
      >
        <div className="max-w-[1220px] mx-auto relative rounded-[40px] sm:rounded-[52px] overflow-hidden bg-gradient-to-b from-[#3d2e6b] via-[#32245a] to-[#231942] min-h-[540px] sm:min-h-[600px] shadow-[0_28px_64px_rgba(43,33,71,0.22)] flex flex-col justify-between p-7 sm:p-14">
          {/* Subtle animated seigaiha background */}
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <SeigaihaBackdrop id="depth-stage-sei" stroke="#c8bdf0" opacity={0.45} />
          </div>

          {/* Rising parallax bubbles */}
          <motion.div
            style={{ y: depthBubbleFastY }}
            className="pointer-events-none absolute top-24 left-[18%] w-5 h-5 rounded-full border border-[#c8bdf0]/45 bg-white/10"
            aria-hidden="true"
          />
          <motion.div
            style={{ y: depthWave2Y }}
            className="pointer-events-none absolute top-40 right-[22%] w-9 h-9 rounded-full border border-[#c8bdf0]/35 bg-white/8"
            aria-hidden="true"
          />
          <motion.div
            style={{ y: depthWave3Y }}
            className="pointer-events-none absolute bottom-32 left-[44%] w-4 h-4 rounded-full bg-[#d5cbed]/35"
            aria-hidden="true"
          />

          {/* Cute purple FishSchool & glowing JellyfishSchool gliding inside depth stage */}
          <motion.div
            style={{ x: depthFishRightX }}
            className="pointer-events-none absolute top-[26%] left-[4%] opacity-95"
            aria-hidden="true"
          >
            <FishSchool density="rich" scale={0.92} />
          </motion.div>
          <motion.div
            style={{ x: depthFishLeftX, y: depthBubbleFastY }}
            className="pointer-events-none absolute top-[18%] right-[5%] opacity-95"
            aria-hidden="true"
          >
            <JellyfishSchool density="rich" scale={0.9} />
          </motion.div>

          {/* 3 Parallax Layered Wave Silhouettes */}
          <motion.svg
            style={{ y: depthWave1Y }}
            viewBox="0 0 1440 160"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-16 inset-x-0 w-full h-28 opacity-40"
            aria-hidden="true"
          >
            <path
              d="M0,74 C280,14 540,130 820,66 C1080,8 1280,104 1440,56 L1440,160 L0,160 Z"
              fill="#6850a8"
            />
          </motion.svg>
          <motion.svg
            style={{ y: depthWave2Y }}
            viewBox="0 0 1440 160"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-4 inset-x-0 w-full h-28 opacity-55"
            aria-hidden="true"
          >
            <path
              d="M0,88 C260,138 560,26 880,86 C1140,132 1320,58 1440,80 L1440,160 L0,160 Z"
              fill="#4d3b84"
            />
          </motion.svg>
          <motion.svg
            style={{ y: depthWave3Y }}
            viewBox="0 0 1440 140"
            preserveAspectRatio="none"
            className="pointer-events-none absolute -bottom-10 inset-x-0 w-full h-28 opacity-90"
            aria-hidden="true"
          >
            <path
              d="M0,50 C340,118 680,10 1040,74 C1240,108 1360,46 1440,62 L1440,140 L0,140 Z"
              fill="#231942"
            />
          </motion.svg>

          {/* Header inside stage */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 max-w-xl flex flex-col gap-2.5 text-white"
          >
            <span className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.22em] text-[#d5cbed] uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              Hồ sâu dữ liệu · Chuyển động theo cuộn
            </span>
            <h2 className="text-[30px] sm:text-[42px] font-bold leading-tight tracking-tight">
              Mỗi lớp hồ sơ đều tách bạch trước khi quyết định
            </h2>
            <p className="text-[15px] text-[#e4def7] leading-relaxed">
              Cuộn trang để cảm nhận ba tầng phối hợp di chuyển ở độ sâu khác nhau: đọc thô, kiểm tra mâu thuẫn và chốt cuối cùng bởi con người.
            </p>
          </motion.div>

          {/* 3 Staggered Depth Floating Glass Cards */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-5 mt-12">
            <LiquidDivider
              orientation="vertical"
              color="#d8cff5"
              membraneFill="rgba(255, 255, 255, 0.22)"
              maxAmp={30}
              sigma={86}
              reach={88}
              className="hidden md:block absolute top-2 bottom-2 left-1/3 -translate-x-1/2 w-4 z-20"
            />
            <LiquidDivider
              orientation="vertical"
              color="#d8cff5"
              membraneFill="rgba(255, 255, 255, 0.22)"
              maxAmp={30}
              sigma={86}
              reach={88}
              className="hidden md:block absolute top-2 bottom-2 left-2/3 -translate-x-1/2 w-4 z-20"
            />
            {[
              {
                tang: "Tầng 01",
                tieuDe: "Lập kho bằng chứng",
                moTa: "Tách chữ, bảng và ảnh từ PDF/slide thành từng dòng nguyên văn gắn đúng số trang.",
                nhan: "Máy đọc",
                yStyle: depthCard1Y,
              },
              {
                tang: "Tầng 02",
                tieuDe: "Gắn cờ mâu thuẫn",
                moTa: "So sánh đề án với slide, tính lại tổng ngân sách và khóa mọi chữ ẩn đáng ngờ.",
                nhan: "Máy cảnh báo",
                yStyle: depthCard2Y,
              },
              {
                tang: "Tầng 03",
                tieuDe: "Giữ quyền quyết cho người",
                moTa: "Không tự loại hồ sơ, không tự gửi thư — mọi quyết định đều ghi rõ ai chốt và vì sao.",
                nhan: "Người quyết",
                yStyle: depthCard3Y,
              },
            ].map((card, i) => (
              <motion.div
                key={card.tang}
                style={{ y: card.yStyle }}
              >
                <PuddingFrame
                  fill="rgba(255,255,255,0.13)"
                  stroke="rgba(255,255,255,0.3)"
                  strokeWidth={1.4}
                  radius={26}
                  maxBulge={46}
                  proximityMargin={95}
                  shadow="0 14px 30px rgba(18,12,38,0.28)"
                  contentClassName="p-6 text-white flex flex-col gap-2.5 backdrop-blur-sm"
                >
                  <div className="flex items-center justify-between text-[11.5px] font-semibold tracking-widest uppercase text-[#d5cbed]">
                    <span>{card.tang}</span>
                    <span className={i === 2 ? "text-[#ffd89b]" : "text-[#99f6e4]"}>
                      {card.nhan}
                    </span>
                  </div>
                  <h3 className="text-[20px] font-bold leading-snug">{card.tieuDe}</h3>
                  <p className="text-[14px] leading-relaxed text-[#e8e2fa]">{card.moTa}</p>
                </PuddingFrame>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 6.5: CALM SUMIRE STATIONERY 4×2 FEATURE SHEET
         ================================================================= */}
      <section
        id="tinh-nang"
        className="relative bg-white py-20 sm:py-24 px-5 sm:px-8 border-t border-[#e4dfef]"
      >
        <LiquidDivider
          orientation="horizontal"
          variant="edge"
          edgeFill="#ffffff"
          edgeSide="end"
          color="#cfc5ec"
          maxAmp={26}
          sigma={150}
          reach={86}
          className="absolute -top-0.5 inset-x-0 h-1 z-20"
        />
        <div className="max-w-[1140px] mx-auto">
          <PuddingFrame
            fill="#fbfaff"
            stroke="#d8cff0"
            strokeWidth={1.5}
            radius={32}
            maxBulge={30}
            proximityMargin={88}
            shadow="0 16px 38px rgba(61,46,107,0.06)"
            contentClassName="p-6 sm:p-9 flex flex-col gap-7"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-dashed border-[#d8cff0]">
              <div>
                <span className="font-mono text-[11px] font-semibold tracking-[0.22em] text-[#6850a8] uppercase">
                  MEDAKA · BẢN ĐỒ TÍNH NĂNG · A1–B4
                </span>
                <h2 className="text-[28px] sm:text-[34px] font-bold text-[#2b2147] tracking-tight mt-1">
                  Tám điểm gọn gàng trong một sổ chung
                </h2>
              </div>

              <div className="flex items-center gap-3 self-start md:self-auto">
                <div className="hidden sm:flex items-center gap-1 opacity-90" aria-hidden="true">
                  <PurpleFishIcon size={28} tint="violet" />
                  <JellyfishIcon size={28} />
                </div>
                <button
                  type="button"
                  onClick={onMoDangKy}
                  className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[#ebe6f8] border border-[#cfc5ec] text-[13px] font-semibold text-[#3d2e6b] hover:bg-[#3d2e6b] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Dùng thử 5 hồ sơ mẫu</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative">
              <LiquidDivider
                orientation="vertical"
                color="#b7a6e8"
                membraneFill="rgba(183, 166, 232, 0.26)"
                maxAmp={24}
                sigma={100}
                reach={78}
                className="hidden lg:block absolute top-2 bottom-2 left-1/4 -translate-x-1/2 w-3.5 z-20"
              />
              <LiquidDivider
                orientation="vertical"
                color="#b7a6e8"
                membraneFill="rgba(183, 166, 232, 0.26)"
                maxAmp={24}
                sigma={100}
                reach={78}
                className="hidden sm:block absolute top-2 bottom-2 left-1/2 -translate-x-1/2 w-3.5 z-20"
              />
              <LiquidDivider
                orientation="vertical"
                color="#b7a6e8"
                membraneFill="rgba(183, 166, 232, 0.26)"
                maxAmp={24}
                sigma={100}
                reach={78}
                className="hidden lg:block absolute top-2 bottom-2 left-3/4 -translate-x-1/2 w-3.5 z-20"
              />
              <LiquidDivider
                orientation="horizontal"
                color="#b7a6e8"
                membraneFill="rgba(183, 166, 232, 0.22)"
                maxAmp={18}
                sigma={140}
                reach={66}
                className="hidden lg:block absolute left-2 right-2 top-1/2 -translate-y-1/2 h-3.5 z-20"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 relative z-10">
              {BAN_DO_TINH_NANG.map((item, idx) => {
                const tagStyle =
                  item.nhom === "may"
                    ? "bg-[#e6f7f4] text-[#0f766e] border-[#bde5dd]"
                    : item.nhom === "nguoi"
                    ? "bg-[#fcf6ec] text-[#9a5b13] border-[#e7cba1]"
                    : "bg-[#f2eefb] text-[#5a4598] border-[#d5cbed]";
                return (
                  <motion.a
                    key={item.ma}
                    href={item.dich}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: idx * 0.04, duration: 0.42 }}
                    whileHover={{ y: -3 }}
                    className="group rounded-2xl bg-white border border-[#e3dbf2] hover:border-[#8b81c3] p-4 flex flex-col justify-between gap-3 transition-colors shadow-[0_4px_12px_rgba(61,46,107,0.03)]"
                  >
                    <div className="flex flex-col gap-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#8b81c3]">
                          {item.ma}
                        </span>
                        <span
                          className={`inline-flex items-center h-5 px-2 rounded-full border text-[10.5px] font-semibold ${tagStyle}`}
                        >
                          {item.nhan}
                        </span>
                      </div>

                      <div className="w-10 h-10 rounded-xl bg-[#f4f0fb] border border-[#e4dcf4] flex items-center justify-center">
                        {item.ma === "A1" && <Eye className="w-4.5 h-4.5 text-[#0f766e]" />}
                        {item.ma === "A2" && <FileText className="w-4.5 h-4.5 text-[#6850a8]" />}
                        {item.ma === "A3" && <Lock className="w-4.5 h-4.5 text-[#0f766e]" />}
                        {item.ma === "A4" && <Keyboard className="w-4.5 h-4.5 text-[#9a5b13]" />}
                        {item.ma === "B1" && <PurpleFishIcon size={24} tint="lilac" />}
                        {item.ma === "B2" && <Sparkles className="w-4.5 h-4.5 text-[#0f766e]" />}
                        {item.ma === "B3" && <MailCheck className="w-4.5 h-4.5 text-[#9a5b13]" />}
                        {item.ma === "B4" && <History className="w-4.5 h-4.5 text-[#5a4598]" />}
                      </div>

                      <div className="flex flex-col gap-1">
                        <h3 className="text-[15px] font-bold text-[#2b2147] leading-snug">
                          {item.ten}
                        </h3>
                        <p className="text-[12.5px] leading-relaxed text-[#5e5578]">
                          {item.moTa}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[11.5px] font-semibold text-[#6850a8] pt-1 border-t border-[#f0ebfa]">
                      <span>Xem chi tiết</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </motion.a>
                );
              })}
              </div>
            </div>
          </PuddingFrame>
        </div>
      </section>

      {/* =================================================================
          SECTION 7 (NEW): INTERACTIVE BEFORE / AFTER COMPARISON SLIDER
         ================================================================= */}
      <section
        id="so-sanh"
        className="relative bg-[#f7f5fb] py-24 px-5 sm:px-8 border-t border-[#e4dfef]"
      >
        <LiquidDivider
          orientation="horizontal"
          variant="edge"
          edgeFill="#f7f5fb"
          edgeSide="end"
          color="#cfc5ec"
          maxAmp={26}
          sigma={150}
          reach={86}
          className="absolute -top-0.5 inset-x-0 h-1 z-20"
        />
        <div className="max-w-[1060px] mx-auto flex flex-col gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4"
          >
            <div>
              <span className="text-[12px] font-semibold tracking-[0.22em] text-[#6850a8] uppercase">
                So sánh trực quan
              </span>
              <h2 className="text-[30px] sm:text-[38px] font-bold text-[#2b2147] tracking-tight mt-0.5">
                Chưa có Medaka vs Dùng Medaka
              </h2>
            </div>

            <div className="flex items-center gap-2 p-1 rounded-full bg-white border border-[#dfd8f0] self-start md:self-auto">
              {[
                { val: 20, label: "Cách cũ" },
                { val: 50, label: "Đối chiếu" },
                { val: 90, label: "Medaka" },
              ].map((opt) => (
                <button
                  key={opt.val}
                  type="button"
                  onClick={() => setPhanTramSoSanh(opt.val)}
                  className={`h-8 px-4 rounded-full text-[13px] font-medium cursor-pointer transition-colors ${
                    Math.abs(phanTramSoSanh - opt.val) <= 12
                      ? "bg-[#3d2e6b] text-white"
                      : "text-[#534b6b] hover:text-[#2b2147]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Interactive Comparison Frame */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4 px-2">
              <span className="text-[12.5px] font-semibold text-[#72698c] shrink-0">
                Chưa có Medaka
              </span>
              <input
                type="range"
                min={10}
                max={95}
                value={phanTramSoSanh}
                onChange={(e) => setPhanTramSoSanh(Number(e.target.value))}
                aria-label="Kéo để so sánh trước và sau khi dùng Medaka"
                className="w-full accent-[#6850a8] cursor-pointer"
              />
              <span className="text-[12.5px] font-semibold text-[#3d2e6b] shrink-0">
                Dùng Medaka
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {SO_SANH_CHU.map((row, idx) => (
                <motion.div
                  key={row.tieuChi}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.06, duration: 0.45 }}
                >
                  <PuddingFrame
                    fill="#ffffff"
                    stroke="#dfd8f0"
                    strokeWidth={1.4}
                    radius={20}
                    maxBulge={36}
                    proximityMargin={90}
                    shadow="0 8px 20px rgba(61,46,107,0.05)"
                    contentClassName="p-4 sm:p-5 flex flex-col gap-3"
                  >
                    <div className="text-[13.5px] font-semibold text-[#2b2147]">
                      {row.tieuChi}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 relative overflow-visible">
                      <LiquidDivider
                        orientation="vertical"
                        color="#8b81c3"
                        membraneFill="rgba(165, 149, 220, 0.34)"
                        maxAmp={22}
                        sigma={54}
                        reach={70}
                        className="hidden md:block absolute top-1 bottom-1 left-1/2 -translate-x-1/2 w-3.5 z-20"
                      />
                      <motion.div
                        animate={{ opacity: phanTramSoSanh > 80 ? 0.45 : 1 }}
                        className="rounded-xl bg-[#faf8fb] border border-[#e6e0ee] p-3.5 text-[13.5px] text-[#665c7e]"
                      >
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9c8db8] mb-1">
                          Cách thủ công
                        </div>
                        {row.truoc}
                      </motion.div>

                      <motion.div
                        animate={{
                          opacity: phanTramSoSanh < 25 ? 0.45 : 1,
                          scale: phanTramSoSanh >= 50 ? 1.01 : 0.99,
                        }}
                        transition={{ type: "spring", stiffness: 260, damping: 24 }}
                        className="rounded-xl bg-[#f2eefb] border border-[#c8bdf0] p-3.5 text-[13.5px] text-[#2b2147] font-medium"
                      >
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6850a8] mb-1 flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0f766e]" />
                          <span>Với Medaka</span>
                        </div>
                        {row.sau}
                      </motion.div>
                    </div>
                  </PuddingFrame>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 8: "ABOUT / NGUYÊN TẮC" WITH SCROLL-ROTATING SEAL STAMP
         ================================================================= */}
      <section
        id="nguyen-tac"
        ref={aboutRef}
        className="relative overflow-hidden bg-white py-24 sm:py-28 px-5 sm:px-8 border-t border-[#e4dfef]"
      >
        <div
          className="absolute inset-x-0 bottom-2 flex justify-center pointer-events-none select-none overflow-hidden"
          aria-hidden="true"
        >
          <span className="text-[96px] sm:text-[160px] font-extrabold tracking-[0.08em] text-[#f3effc] whitespace-nowrap leading-none">
            NGUYÊN TẮC
          </span>
        </div>

        <div className="max-w-[1160px] mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 relative"
          >
            <PuddingFrame
              fill="#3d2e6b"
              stroke="#c8bdf0"
              strokeWidth={1.6}
              radius={34}
              maxBulge={52}
              proximityMargin={105}
              shadow="0 22px 48px rgba(61,46,107,0.16)"
              contentClassName="p-7 sm:p-10"
              backdrop={
                <div
                  className="w-full h-full"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(90deg, #3d2e6b 0px, #3d2e6b 20px, #4d3b84 20px, #4d3b84 24px)",
                  }}
                />
              }
            >
              <div className="flex items-center justify-between gap-3 mb-7">
                <WoodPlaque variant="tag">Sổ hồ sơ chung · Chỉ thêm</WoodPlaque>
                <span className="text-[11px] font-medium tracking-[0.2em] text-[#d5cbed] uppercase">
                  Chống sửa đè
                </span>
              </div>

              <div className="bg-white rounded-2xl p-5 sm:p-6 flex flex-col gap-3.5 border border-white/80">
                <div className="flex items-center justify-between gap-2 text-[12px] text-[#72698c] pb-2.5 border-b border-[#e4dfef]">
                  <span className="font-semibold text-[#2b2147]">Lịch sử ghi nhận</span>
                  <span className="tabular-nums">B04 · v1</span>
                </div>
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#0f766e] shrink-0 mt-0.5" />
                  <p className="text-[13.5px] text-[#221d33] leading-relaxed">
                    Mỗi phát hiện của máy và mỗi quyết định của con người đều lưu rõ <strong>ai ghi</strong>, <strong>lúc nào</strong>, <strong>nguồn trang nào</strong>.
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-1">
                  <MachineHumanTag loai="may" nhan="Máy làm" />
                  <MachineHumanTag loai="nguoi" nhan="Người quyết" />
                </div>
              </div>
            </PuddingFrame>

            <motion.div
              style={{ rotate: sealRotate }}
              className="hidden sm:block absolute -top-7 -left-7 z-20"
            >
              <AboutSealStamp label="ABOUT" sub="MEDAKA" />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 flex flex-col gap-5"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <span className="text-[12px] font-semibold tracking-[0.22em] text-[#6850a8] uppercase">
                  Về Medaka
                </span>
                <h2 className="text-[32px] sm:text-[36px] font-bold text-[#2b2147] leading-tight mt-0.5">
                  Ít màu mè hơn, tin cậy hơn
                </h2>
              </div>
              <motion.div
                animate={{ y: [0, -6, 0], rotate: [-2, 2, -2] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:block"
              >
                <MedakaLineArt width={116} color="#3d2e6b" fillAccent="#ebe6f8" />
              </motion.div>
            </div>

            <p className="text-[15.5px] leading-relaxed text-[#534b6b]">
              Medaka được thiết kế cho những ngày dài ngồi đọc hồ sơ. Không bảng xếp hạng tự động, không điểm “tự tin” mơ hồ của AI, và không tự gửi thư khi chưa có người bấm duyệt.
            </p>

            <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <LiquidDivider
                orientation="vertical"
                color="#9d8fe0"
                membraneFill="rgba(183, 166, 232, 0.3)"
                maxAmp={22}
                sigma={62}
                reach={72}
                className="hidden sm:block absolute top-2 bottom-2 left-1/2 -translate-x-1/2 w-3.5 z-20"
              />
              <PuddingFrame
                fill="#f7f5fb"
                stroke="#e4dfef"
                strokeWidth={1.4}
                radius={20}
                maxBulge={42}
                proximityMargin={95}
                shadow="0 8px 20px rgba(61,46,107,0.05)"
                contentClassName="p-4 flex flex-col gap-1.5"
              >
                <FileText className="w-4.5 h-4.5 text-[#6850a8]" />
                <div className="text-[14px] font-semibold text-[#2b2147]">Tô vàng nguyên văn</div>
                <p className="text-[13px] text-[#534b6b]">
                  Chỉ dùng màu vàng bút dạ quang cho câu trích trực tiếp từ tài liệu gốc.
                </p>
              </PuddingFrame>
              <PuddingFrame
                fill="#f7f5fb"
                stroke="#e4dfef"
                strokeWidth={1.4}
                radius={20}
                maxBulge={42}
                proximityMargin={95}
                shadow="0 8px 20px rgba(61,46,107,0.05)"
                contentClassName="p-4 flex flex-col gap-1.5"
              >
                <Lock className="w-4.5 h-4.5 text-[#0f766e]" />
                <div className="text-[14px] font-semibold text-[#2b2147]">Chống chèn lệnh ẩn</div>
                <p className="text-[13px] text-[#534b6b]">
                  Tệp nộp có chứa chữ ẩn vẫn chỉ là dữ liệu tĩnh để người duyệt tự kiểm tra.
                </p>
              </PuddingFrame>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =================================================================
          SECTION 9: STAGGERED FAQ ACCORDION
         ================================================================= */}
      <section
        id="hoi-dap"
        className="relative bg-[#f7f5fb] py-20 sm:py-24 px-5 sm:px-8 border-t border-[#e4dfef]"
      >
        <LiquidDivider
          orientation="horizontal"
          variant="edge"
          edgeFill="#f7f5fb"
          edgeSide="end"
          color="#cfc5ec"
          maxAmp={24}
          sigma={140}
          reach={80}
          className="absolute -top-0.5 inset-x-0 h-1 z-20"
        />
        <div className="max-w-[820px] mx-auto flex flex-col gap-9">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="text-center"
          >
            <span className="text-[12px] font-semibold tracking-[0.22em] text-[#6850a8] uppercase">
              Hỏi đáp nhanh
            </span>
            <h2 className="text-[30px] sm:text-[34px] font-bold text-[#2b2147] mt-1">
              Điều bạn có thể muốn biết trước khi bắt đầu
            </h2>
          </motion.div>

          <div className="flex flex-col gap-3">
            {CAU_HOI_FAQ.map((item, idx) => {
              const dangMo = faqMo === idx;
              return (
                <motion.div
                  key={item.hoi}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.06, duration: 0.45 }}
                >
                  <PuddingFrame
                    fill="#ffffff"
                    stroke="#dfd8f0"
                    strokeWidth={1.4}
                    radius={18}
                    maxBulge={32}
                    proximityMargin={80}
                    shadow="0 6px 16px rgba(61,46,107,0.04)"
                    contentClassName="overflow-hidden rounded-[18px]"
                  >
                    <button
                      type="button"
                      onClick={() => setFaqMo(dangMo ? -1 : idx)}
                      className="w-full px-6 py-4.5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#faf8fe] transition-colors"
                    >
                      <span className="text-[15.5px] font-semibold text-[#2b2147]">
                        {item.hoi}
                      </span>
                      <ChevronDown
                        className={`w-4.5 h-4.5 text-[#6850a8] shrink-0 transition-transform duration-200 ${
                          dangMo ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {dangMo && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.26 }}
                          className="overflow-hidden"
                        >
                          <p className="px-6 pb-5 text-[14.5px] leading-relaxed text-[#534b6b]">
                            {item.dap}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </PuddingFrame>
                  {idx < CAU_HOI_FAQ.length - 1 && (
                    <LiquidDivider
                      orientation="horizontal"
                      color="#c8bdf0"
                      membraneFill="rgba(183, 166, 232, 0.2)"
                      maxAmp={14}
                      sigma={110}
                      reach={52}
                      strokeWidth={1.2}
                      showBead={false}
                      className="relative h-3 -mb-3 w-full z-20"
                    />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 10: FINAL ROTATING STAMP CALLOUT + AUTH CTA
         ================================================================= */}
      <section className="bg-white py-20 sm:py-24 px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="max-w-[1120px] mx-auto"
        >
          <PuddingFrame
            fill="#ebe6f8"
            stroke="#cfc5ec"
            strokeWidth={1.6}
            radius={48}
            maxBulge={52}
            proximityMargin={105}
            shadow="0 16px 36px rgba(61,46,107,0.08)"
            contentClassName="px-7 sm:px-12 py-10 sm:py-12 flex flex-col md:flex-row items-center justify-between gap-8"
            backdrop={
              <div className="w-full h-full relative">
                <div className="absolute inset-0 opacity-20">
                  <SeigaihaBackdrop id="final-cta-sei" stroke="#8b81c3" opacity={0.35} />
                </div>
                <div className="hidden md:block absolute right-44 bottom-2 opacity-65">
                  <FishSchool density="compact" scale={0.76} flip />
                </div>
                <div className="hidden lg:block absolute left-8 top-2 opacity-40">
                  <JellyfishSchool density="compact" scale={0.62} />
                </div>
              </div>
            }
          >
            <div className="relative z-10 flex flex-col gap-3 text-center md:text-left">
              <span className="text-[11.5px] font-semibold tracking-[0.24em] text-[#6850a8] uppercase">
                Bắt đầu ngay
              </span>
              <h2 className="text-[28px] sm:text-[36px] font-bold text-[#2b2147] leading-tight">
                Đăng nhập để vào không gian xét duyệt Medaka
              </h2>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
                <MagneticButton
                  onClick={onMoDangKy}
                  className="h-11 px-7 rounded-full bg-[#3d2e6b] text-white text-[14.5px] font-semibold hover:bg-[#523d90] transition-colors inline-flex items-center gap-2 cursor-pointer shadow-[0_10px_24px_rgba(61,46,107,0.2)]"
                >
                  <span>Đăng ký miễn phí</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onMoDangNhap}
                  className="h-11 px-7 rounded-full bg-white text-[#3d2e6b] border border-[#3d2e6b]/35 text-[14.5px] font-semibold hover:border-[#3d2e6b] transition-colors cursor-pointer"
                >
                  Đăng nhập
                </motion.button>
              </div>
            </div>

            <motion.div
              whileHover={{ scale: 1.08, rotate: 18 }}
              transition={{ type: "spring", stiffness: 220, damping: 16 }}
              className="relative z-10"
            >
              <CircularTextStamp size={124} color="#4a357f" />
            </motion.div>
          </PuddingFrame>
        </motion.div>
      </section>

      {/* Deep Sumire-indigo Wave Footer with Floating Fish Accent */}
      <footer className="relative bg-[#2b2147] text-white overflow-hidden">
        <div className="w-full overflow-hidden leading-none bg-white">
          <svg
            viewBox="0 0 1440 80"
            className="w-full h-14 sm:h-20 block"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0,36 C320,86 720,-8 1080,44 C1260,68 1380,32 1440,26 L1440,80 L0,80 Z"
              fill="#2b2147"
            />
          </svg>
        </div>

        <motion.div
          animate={{ x: [-12, 12, -12], y: [0, -5, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute right-14 bottom-4 opacity-15 hidden md:block"
          aria-hidden="true"
        >
          <MedakaSwimSilhouette width={88} color="#c8bdf0" flip />
        </motion.div>

        <div className="relative z-10 max-w-[1160px] mx-auto px-5 sm:px-8 py-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ rotate: [-4, 4, -4] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <MedakaMiniIcon size={38} mood="happy" />
            </motion.div>
            <div>
              <div className="text-[18px] font-bold tracking-tight">
                Medaka{" "}
                <span className="text-[12px] font-normal text-[#c8bdf0] ml-1">
                  めだか
                </span>
              </div>
              <p className="text-[12.5px] text-[#c8bdf0]">
                Hệ thống xét duyệt hồ sơ rõ ràng từng bước · Bản dùng thử trên trình duyệt.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onMoDangNhap}
              className="h-9 px-4 rounded-full border border-white/30 text-[13.5px] font-medium hover:bg-white/10 transition-colors cursor-pointer"
            >
              Đăng nhập
            </button>
            <MagneticButton
              onClick={onMoDangKy}
              className="h-9 px-5 rounded-full bg-white text-[#2b2147] text-[13.5px] font-semibold hover:bg-[#ebe6f8] transition-colors cursor-pointer"
            >
              Đăng ký
            </MagneticButton>
          </div>
        </div>
      </footer>
    </div>
  );
}
