import type {
  BoTaiLieu,
  Diem,
  GiamKhao,
  KetQuaHoiDong,
  Luat,
  PhanCong,
  TheoDoi,
  ThongBao,
  Viec,
} from "./kieu";
import { LoiApi } from "./mau";

function taoLuatMau(): Luat {
  return {
    ten: "Hong Kong AI Agents Challenge",
    bam: "luat-hkai-2027-v1",
    trang_thai: "chua_duyet",
    so_ho_so: 5,
    duyet: null,
    nhom: [
      {
        ten: "Hồ sơ phải có gì",
        dong: [
          {
            ten: "Đội không quá 5 người, không tính người hướng dẫn",
            gia_tri: "Bắt buộc",
            nguon: "Handbook, phần 2",
          },
          { ten: "Có đề án dạng PPT", gia_tri: "Bắt buộc", nguon: "Handbook, phần 5(1)" },
          { ten: "Có video demo", gia_tri: "Bắt buộc", nguon: "Handbook, phần 5(1)" },
          {
            ten: "Phần “Basic information” trong đề án",
            gia_tri: "Bắt buộc",
            nguon: "Handbook, phần 5(1)",
          },
          {
            ten: "Phần “Industry pain points” trong đề án",
            gia_tri: "Bắt buộc",
            nguon: "Handbook, phần 5(1)",
          },
          {
            ten: "Phần “Technical solution” trong đề án",
            gia_tri: "Bắt buộc",
            nguon: "Handbook, phần 5(1)",
          },
          {
            ten: "Phần “Expected outcomes and value” trong đề án",
            gia_tri: "Bắt buộc",
            nguon: "Handbook, phần 5(1)",
          },
        ],
      },
      {
        ten: "Bổ sung hồ sơ",
        dong: [
          { ten: "Số lần được bổ sung", gia_tri: "2", nguon: "ban tổ chức chọn" },
          { ten: "Số ngày cho mỗi lần", gia_tri: "5", nguon: "ban tổ chức chọn" },
        ],
      },
      {
        ten: "Chấm điểm",
        dong: [
          {
            ten: "Đổi mới công nghệ và an toàn",
            gia_tri: "30 điểm",
            nguon: "Handbook, phần 4(1)",
          },
          {
            ten: "Chức năng và trải nghiệm",
            gia_tri: "25 điểm",
            nguon: "Handbook, phần 4(2)",
          },
          {
            ten: "Phù hợp bối cảnh",
            gia_tri: "25 điểm",
            nguon: "Handbook, phần 4(3)",
          },
          {
            ten: "Giá trị kinh doanh và xã hội",
            gia_tri: "20 điểm",
            nguon: "Handbook, phần 4(4)",
          },
          { ten: "Số giám khảo ít nhất", gia_tri: "3", nguon: "ban tổ chức chọn" },
          { ten: "Cách gộp", gia_tri: "trung bình", nguon: "ban tổ chức chọn" },
          {
            ten: "Bàn lại khi một tiêu chí lệch quá",
            gia_tri: "30% khung điểm",
            nguon: "ban tổ chức chọn",
          },
          {
            ten: "Bàn lại khi tổng lệch quá",
            gia_tri: "15 điểm",
            nguon: "ban tổ chức chọn",
          },
          { ten: "Hiệu chỉnh IRT", gia_tri: "Không", nguon: "ban tổ chức chọn" },
        ],
      },
      {
        ten: "Báo kết quả",
        dong: [
          {
            ten: "Gửi phản hồi cho đội không được chọn",
            gia_tri: "Có",
            nguon: "ban tổ chức chọn",
          },
          {
            ten: "Đội được chọn xác nhận trong",
            gia_tri: "7 ngày",
            nguon: "ban tổ chức chọn",
          },
          {
            ten: "Đội khác hỏi lại trong",
            gia_tri: "7 ngày",
            nguon: "ban tổ chức chọn",
          },
        ],
      },
      {
        ten: "Sau khi được chọn",
        dong: [
          {
            ten: "Nhắc trước khi tới hạn",
            gia_tri: "14 ngày",
            nguon: "ban tổ chức chọn",
          },
        ],
      },
      {
        ten: "AI",
        dong: [
          {
            ten: "Cho AI đọc trang chỉ có ảnh. Ảnh không che được email và số điện thoại",
            gia_tri: "Có",
            nguon: "ban tổ chức chọn",
          },
          {
            ten: "Người quyết cuối",
            gia_tri: "Có",
            nguon: "nguyên tắc nền, không đổi được",
          },
          {
            ten: "Máy tự loại hồ sơ",
            gia_tri: "Không",
            nguon: "nguyên tắc nền, không đổi được",
          },
          {
            ten: "Máy tự gửi thư",
            gia_tri: "Không",
            nguon: "nguyên tắc nền, không đổi được",
          },
        ],
      },
      {
        ten: "Mốc thời gian",
        dong: [
          {
            ten: "Hạn đăng ký và nộp",
            gia_tri: "3/1/2027",
            nguon: "Handbook, phần 5(1)",
          },
          {
            ten: "Báo đội vào bán kết",
            gia_tri: "10/12/2026",
            nguon: 'Handbook, phần 5(2): ghi "early December", không ghi năm',
          },
          {
            ten: "Bán kết kết thúc",
            gia_tri: "28/2/2027",
            nguon: "Handbook, phần 5(2)",
          },
        ],
      },
    ],
    chua_noi: [
      "Hồ sơ nộp trễ thì từ chối, hay có trường hợp được xét?",
      "Có điểm sàn chung hoặc điểm sàn cho từng tiêu chí không?",
      "Đội có được giải trình hoặc khiếu nại không, trong bao lâu?",
    ],
  };
}

function taoGiamKhaoMau(): GiamKhao[] {
  return [
    {
      khoa: "GK1",
      ten: "Giám khảo thử 1",
      don_vi: "Trường Đại học Giả lập Một",
      email: "gk1@example.org",
      chuyen_mon: "giáo dục, học sinh, ngôn ngữ",
      khai_bao: "Không có quan hệ nào với các đội trong vòng này.",
      du_lieu_thu: true,
      dang_giao: ["B03"],
    },
    {
      khoa: "GK2",
      ten: "Giám khảo thử 2",
      don_vi: "Viện Nghiên cứu Giả lập",
      email: "gk2@example.org",
      chuyen_mon: "phần mềm, kinh phí, mô hình ngôn ngữ",
      khai_bao: "Không có quan hệ nào với các đội trong vòng này.",
      du_lieu_thu: true,
      dang_giao: ["B03"],
    },
    {
      khoa: "GK3",
      ten: "Giám khảo thử 3",
      don_vi: "Quỹ Đầu tư Giả lập",
      email: "gk3@example.org",
      chuyen_mon: "doanh thu, thử nghiệm, người dùng",
      khai_bao: "Không có quan hệ nào với các đội trong vòng này.",
      du_lieu_thu: true,
      dang_giao: ["B03"],
    },
    {
      khoa: "GK4",
      ten: "Giám khảo thử 4",
      don_vi: "Trường Đại học Giả lập Hai",
      email: "gk4@example.org",
      chuyen_mon: "tiếng Tày, tiếng Nùng, giáo dục vùng cao",
      khai_bao: "Từng hướng dẫn một thành viên của hồ sơ B04",
      du_lieu_thu: true,
      dang_giao: [],
    },
    {
      khoa: "GK5",
      ten: "Giám khảo thử 5",
      don_vi: "Công ty Giả lập",
      email: "gk5@example.org",
      chuyen_mon: "giáo viên, ứng dụng di động",
      khai_bao: "Là cố vấn của một đội trong vòng này, chưa nhớ mã hồ sơ",
      du_lieu_thu: true,
      dang_giao: [],
    },
  ];
}

function taoThuChonB04(): string {
  return [
    "Kính gửi đội Tiếng Quê,",
    "",
    "Chúng tôi vui mừng báo hồ sơ B04 của đội đã được chọn trong Hong Kong AI Agents Challenge.",
    "",
    "Nhờ đội trả lời thư này để xác nhận tham gia, hạn 2/1/2027.",
    "",
    "Trước khi chốt kế hoạch, nhờ đội làm rõ:",
    "- Bảng kinh phí ở thuyet-minh.pdf trang 11: chúng tôi cộng các khoản được 640, còn dòng tổng ghi 600. Nhờ đội cho biết có khoản nào tính riêng không.",
    "- Số tuần thử nghiệm: chúng tôi đọc thấy 12 tuần ở slide.pptx trang 4 và 10 tuần ở thuyet-minh.pdf trang 7. Nhờ đội cho biết các chỗ này có nói về cùng một thứ, cùng thời điểm không, và nên theo chỗ nào.",
    "- Doanh thu một tháng: chúng tôi đọc thấy 81 triệu đồng (tháng 11/2026) ở slide.pptx trang 4 và 18 triệu đồng (tháng 11/2026) ở thuyet-minh.pdf trang 9. Nhờ đội cho biết các chỗ này có nói về cùng một thứ, cùng thời điểm không, và nên theo chỗ nào.",
    "",
    "Thư này chỉ báo kết quả xét chọn. Cột mốc và lịch giải ngân sẽ được trao đổi riêng.",
    "",
    "Trân trọng,",
    "Ban tổ chức",
  ].join("\n");
}

function taoViecB04(): Viec[] {
  return [
    {
      id: "V-B04-1",
      ho_so: "B04",
      noi_dung: "Gửi thư báo kết quả cho đội",
      nguoi_phu_trach: "Lan Anh",
      han: "28/12/2026",
      xong: false,
      tre: false,
    },
    {
      id: "V-B04-2",
      ho_so: "B04",
      noi_dung: "Nhận xác nhận tham gia của đội",
      nguoi_phu_trach: "Lan Anh",
      han: "2/1/2027",
      xong: false,
      tre: false,
    },
    {
      id: "V-B04-3",
      ho_so: "B04",
      noi_dung: "Nhận câu trả lời cho các điểm cần làm rõ",
      nguoi_phu_trach: "Minh Quân",
      han: "2/1/2027",
      xong: false,
      tre: false,
    },
    {
      id: "V-B04-4",
      ho_so: "B04",
      noi_dung: "Chốt cột mốc và lịch giải ngân với đội",
      nguoi_phu_trach: "Ban tổ chức",
      han: "9/1/2027",
      xong: false,
      tre: false,
    },
    {
      id: "V-B04-5",
      ho_so: "B04",
      noi_dung: "Nhận báo cáo và chứng từ đầu tiên của dự án",
      nguoi_phu_trach: "Ban tổ chức",
      han: "9/1/2027",
      xong: false,
      tre: false,
    },
  ];
}

interface KhoMoRong {
  so_ghi: number;
  luat: Luat;
  giam_khao: GiamKhao[];
  bo: Record<string, BoTaiLieu>;
  phan_cong: Record<string, PhanCong>;
  diem: Record<string, Diem | null>;
  thong_bao: Record<string, ThongBao>;
  theo_doi: Record<string, TheoDoi>;
}

function khoiTaoMoRong(): KhoMoRong {
  const b04PhanCong: PhanCong = {
    phien_ban: 1,
    bam: "pc-b04-v1",
    toi_thieu: 3,
    trang_thai: "cho_phan_cong",
    doi: ["Tiếng Quê"],
    giam_khao: [
      {
        khoa: "GK1",
        ten: "Giám khảo thử 1",
        don_vi: "Trường Đại học Giả lập Một",
        hop: ["giáo dục", "học sinh"],
        dang_giao: ["B03"],
        lien_quan: [],
        khai: "Không thấy",
        chon: true,
        ly_do: null,
      },
      {
        khoa: "GK2",
        ten: "Giám khảo thử 2",
        don_vi: "Viện Nghiên cứu Giả lập",
        hop: ["phần mềm", "kinh phí"],
        dang_giao: ["B03"],
        lien_quan: [],
        khai: "Không thấy",
        chon: true,
        ly_do: null,
      },
      {
        khoa: "GK3",
        ten: "Giám khảo thử 3",
        don_vi: "Quỹ Đầu tư Giả lập",
        hop: ["doanh thu", "thử nghiệm", "người dùng"],
        dang_giao: ["B03"],
        lien_quan: [],
        khai: "Không thấy",
        chon: true,
        ly_do: null,
      },
      {
        khoa: "GK4",
        ten: "Giám khảo thử 4",
        don_vi: "Trường Đại học Giả lập Hai",
        hop: ["tiếng Tày", "tiếng Nùng"],
        dang_giao: [],
        lien_quan: [
          {
            chu: "Giám khảo tự khai có quan hệ, nhắc tới B04.",
            noi: "Bản khai giám khảo GK4",
            trich: "Từng hướng dẫn một thành viên của hồ sơ B04",
          },
        ],
        khai: "Giám khảo tự khai có quan hệ, nhắc tới B04.",
        chon: false,
        ly_do: null,
      },
      {
        khoa: "GK5",
        ten: "Giám khảo thử 5",
        don_vi: "Công ty Giả lập",
        hop: ["giáo viên"],
        dang_giao: [],
        lien_quan: [
          {
            chu: "Máy không so được, người tự xem.",
            noi: "Bản khai giám khảo GK5",
            trich: "Là cố vấn của một đội trong vòng này, chưa nhớ mã hồ sơ",
          },
        ],
        khai: "Là cố vấn của một đội trong vòng này, chưa nhớ mã hồ sơ",
        chon: false,
        ly_do: null,
      },
    ],
    giao: null,
  };

  const b03PhanCong: PhanCong = {
    ...JSON.parse(JSON.stringify(b04PhanCong)),
    bam: "pc-b03-v1",
    trang_thai: "da_phan_cong",
    doi: ["Lớp Học Xanh"],
    giao: {
      id: "PC-B03-1",
      nguoi: "Lan Anh",
      luc: "2026-12-22T08:30:00.000Z",
      ds: [
        { ten: "Giám khảo thử 1", ly_do: null },
        { ten: "Giám khảo thử 2", ly_do: null },
        { ten: "Giám khảo thử 3", ly_do: null },
      ],
    },
  };

  const b04Diem: Diem = {
    id: "DIEM-B04-1",
    tep: "bang-diem-B04-gia-lap.xlsx",
    nguoi: "Ban tổ chức",
    luc: "2026-12-25T10:15:00.000Z",
    du_lieu_thu: true,
    trang_thai: "can_ban",
    loi: [],
    ket_qua: {
      so_giam_khao: 3,
      tong: 71.33,
      tong_thap: 61,
      tong_cao: 79,
      chenh_tong: 18,
      can_ban_tong: true,
      tieu_chi: [
        {
          ten: "Đổi mới công nghệ và an toàn",
          toi_da: 30,
          trung_binh: 22,
          thap: 20,
          cao: 24,
          chenh: 4,
          can_ban: false,
          nhan_xet: ["Giải pháp nhận dạng tiếng địa phương rõ hướng triển khai."],
          bang_chung: [],
        },
        {
          ten: "Chức năng và trải nghiệm",
          toi_da: 25,
          trung_binh: 18,
          thap: 17,
          cao: 19,
          chenh: 2,
          can_ban: false,
          nhan_xet: ["Giao diện dễ dùng cho học sinh tiểu học."],
          bang_chung: [],
        },
        {
          ten: "Phù hợp bối cảnh",
          toi_da: 25,
          trung_binh: 17.33,
          thap: 11,
          cao: 21,
          chenh: 10,
          can_ban: true,
          nhan_xet: [
            "Một giám khảo đánh giá rất sát thực tế địa phương, hai nơi khác lưu ý thời gian thử nghiệm giữa slide và thuyết minh không khớp (12 tuần và 10 tuần).",
          ],
          bang_chung: [
            {
              ten: "Câu chuyện bối cảnh",
              trich: "Cháu không còn trả lời ông bà bằng tiếng mẹ đẻ",
              noi: "slide.pptx trang 2",
            },
            {
              ten: "Số tuần thử nghiệm (slide)",
              trich: "Thử nghiệm 12 tuần tại hai huyện",
              noi: "slide.pptx trang 4",
            },
            {
              ten: "Số tuần thử nghiệm (thuyết minh)",
              trich: "Chương trình thử nghiệm diễn ra trong 10 tuần tại hai huyện.",
              noi: "thuyet-minh.pdf trang 7",
            },
          ],
        },
        {
          ten: "Giá trị kinh doanh và xã hội",
          toi_da: 20,
          trung_binh: 14,
          thap: 13,
          cao: 15,
          chenh: 2,
          can_ban: false,
          nhan_xet: ["Ý nghĩa cộng đồng tốt, cần làm rõ số liệu doanh thu."],
          bang_chung: [],
        },
      ],
    },
  };

  const b03Diem: Diem = {
    id: "DIEM-B03-1",
    tep: "bang-diem-B03-gia-lap.xlsx",
    nguoi: "Ban tổ chức",
    luc: "2026-12-24T16:40:00.000Z",
    du_lieu_thu: true,
    trang_thai: "da_gop",
    loi: [],
    ket_qua: {
      so_giam_khao: 3,
      tong: 77,
      tong_thap: 73,
      tong_cao: 80,
      chenh_tong: 7,
      can_ban_tong: false,
      tieu_chi: [
        {
          ten: "Đổi mới công nghệ và an toàn",
          toi_da: 30,
          trung_binh: 21,
          thap: 20,
          cao: 22,
          chenh: 2,
          can_ban: false,
          nhan_xet: ["Mức điểm đồng đều giữa 3 giám khảo."],
          bang_chung: [],
        },
        {
          ten: "Chức năng và trải nghiệm",
          toi_da: 25,
          trung_binh: 19,
          thap: 18,
          cao: 20,
          chenh: 2,
          can_ban: false,
          nhan_xet: ["Hoàn chỉnh cho lớp học thực nghiệm."],
          bang_chung: [],
        },
        {
          ten: "Phù hợp bối cảnh",
          toi_da: 25,
          trung_binh: 21,
          thap: 20,
          cao: 22,
          chenh: 2,
          can_ban: false,
          nhan_xet: ["Phù hợp nhu cầu trường học hiện tại."],
          bang_chung: [],
        },
        {
          ten: "Giá trị kinh doanh và xã hội",
          toi_da: 20,
          trung_binh: 16,
          thap: 15,
          cao: 17,
          chenh: 2,
          can_ban: false,
          nhan_xet: ["Kế hoạch thu phí rõ ràng."],
          bang_chung: [],
        },
      ],
    },
  };

  return {
    so_ghi: 10,
    luat: taoLuatMau(),
    giam_khao: taoGiamKhaoMau(),
    bo: {
      B04: {
        phien_ban: 1,
        bam: "bo-b04-v1",
        trang_thai: "cho_duyet",
        duyet: null,
      },
      B03: {
        phien_ban: 1,
        bam: "bo-b03-v1",
        trang_thai: "da_duyet",
        duyet: { nguoi: "Lan Anh", luc: "2026-12-21T16:10:00.000Z" },
      },
    },
    phan_cong: {
      B04: b04PhanCong,
      B03: b03PhanCong,
    },
    diem: {
      B04: b04Diem,
      B03: b03Diem,
    },
    thong_bao: {
      B04: {
        phien_ban: 1,
        can_cu: "Điểm gộp B04: trung bình 71,33/100 (thấp 61, cao 79, chênh 18 — cần bàn ở tiêu chí Phù hợp bối cảnh).",
        chon_duoc: ["duoc_chon", "khong_duoc_chon"],
        chua_quyet_duoc: null,
        hoi_dong: null,
        thu: {
          may: taoThuChonB04(),
          ai_viet_duoc: false,
          loi: [],
          duyet: null,
        },
        viec: taoViecB04(),
      },
      B03: {
        phien_ban: 1,
        can_cu: "Điểm gộp B03: trung bình 77/100 (thấp 73, cao 80, chênh 7 — không tiêu chí nào cần bàn).",
        chon_duoc: ["duoc_chon", "khong_duoc_chon"],
        chua_quyet_duoc: null,
        hoi_dong: null,
        thu: {
          may: [
            "Kính gửi đội Lớp Học Xanh,",
            "",
            "Cảm ơn đội đã tham gia Hong Kong AI Agents Challenge.",
            "Hội đồng đang hoàn tất quyết định cho hồ sơ B03.",
            "",
            "Trân trọng,",
            "Ban tổ chức",
          ].join("\n"),
          ai_viet_duoc: false,
          loi: [],
          duyet: null,
        },
        viec: [
          {
            id: "V-B03-1",
            ho_so: "B03",
            noi_dung: "Gửi thư báo kết quả cho đội Lớp Học Xanh",
            nguoi_phu_trach: "Lan Anh",
            han: "04/01/2027",
            xong: false,
            tre: false,
          },
        ],
      },
    },
    theo_doi: {
      B04: {
        ket_qua: {
          ngay_xet: "15/9/2027",
          chu: {
            moc: "2/2",
            bao_cao: "2/2",
            ngan_sach: "600 triệu đồng",
            da_chuyen: "480 triệu đồng",
            da_chi: "505 triệu đồng",
          },
          canh_bao: [
            {
              muc: "can_xu_ly",
              ten: "Thiếu chứng từ",
              noi_dung: "Khoản chi 60 triệu đồng cho Vận hành chưa có chứng từ.",
              nguon: [{ noi: "theo-doi.xlsx, trang Chi tiêu, dòng 5" }],
            },
            {
              muc: "can_xu_ly",
              ten: "Chi vượt",
              noi_dung: "Thu âm đã chi 265 triệu đồng, ngân sách 200 triệu đồng, vượt 65 triệu đồng.",
              nguon: [
                { noi: "theo-doi.xlsx, trang Ngân sách, dòng 2" },
                { noi: "theo-doi.xlsx, trang Chi tiêu, dòng 2" },
                { noi: "theo-doi.xlsx, trang Chi tiêu, dòng 3" },
              ],
            },
            {
              muc: "can_xu_ly",
              ten: "Chi vượt",
              noi_dung:
                "Tổng đã chi 505 triệu đồng, nhiều hơn số đã nhận 480 triệu đồng, chênh 25 triệu đồng.",
              nguon: [
                { noi: "theo-doi.xlsx, trang Chi tiêu, dòng 2 đến 5" },
                { noi: "theo-doi.xlsx, trang Giải ngân, dòng 2 đến 4" },
              ],
            },
            {
              muc: "can_xu_ly",
              ten: "Khác hồ sơ gốc",
              noi_dung: "Doanh thu một năm đang ghi 500 triệu đồng, hồ sơ gốc ghi 420 triệu đồng.",
              nguon: [
                { noi: "theo-doi.xlsx, trang Cam kết, dòng 3" },
                {
                  noi: "thuyet-minh.pdf trang 9",
                  trich: "Dự kiến doanh thu cả năm 2027 đạt 420 triệu đồng.",
                },
              ],
            },
            {
              muc: "luu_y",
              ten: "Khác hồ sơ gốc",
              noi_dung:
                "Tháng ra mắt đang ghi tháng 6/2027, hồ sơ gốc ghi cả tháng 6/2027 và tháng 4/2027 và chưa rõ số nào đúng.",
              nguon: [
                { noi: "theo-doi.xlsx, trang Cam kết, dòng 4" },
                {
                  noi: "slide.pptx trang 7",
                  trich: "Ra mắt bản cho trường học: tháng 6/2027",
                },
                {
                  noi: "thuyet-minh.pdf trang 10",
                  trich: "Tháng 4/2027 | Ra mắt chính thức bản dành cho trường học",
                },
              ],
            },
            {
              muc: "luu_y",
              ten: "Khác hồ sơ gốc",
              noi_dung:
                "Hạn mốc Ra mắt bản cho trường học đang ghi tháng 6/2027, hồ sơ gốc ghi cả tháng 6/2027 và tháng 4/2027 và chưa rõ số nào đúng.",
              nguon: [
                { noi: "theo-doi.xlsx, trang Cột mốc, dòng 3" },
                {
                  noi: "slide.pptx trang 7",
                  trich: "Ra mắt bản cho trường học: tháng 6/2027",
                },
                {
                  noi: "thuyet-minh.pdf trang 10",
                  trich: "Tháng 4/2027 | Ra mắt chính thức bản dành cho trường học",
                },
              ],
            },
          ],
          cho_quyet: [
            {
              noi_dung:
                "Yêu cầu đội bổ sung chứng từ 60 triệu đồng mục Vận hành trước kỳ tiếp theo.",
            },
            {
              noi_dung:
                "Xác nhận lại với đội lý do khoản Thu âm vượt 65 triệu đồng và doanh thu cam kết lệch 80 triệu đồng.",
            },
          ],
        },
        cac_bao_cao: [
          { ma: "BC-B04-Q1", ky: "Quý 1/2027", trang_thai: "Đã xét" },
          { ma: "BC-B04-Q2", ky: "Quý 2/2027", trang_thai: "Đang theo dõi (4 cần xử lý, 2 lưu ý)" },
        ],
      },
      B03: {
        ket_qua: null,
        cac_bao_cao: [],
      },
    },
  };
}

let moRong = khoiTaoMoRong();

function clone<T>(v: T): T {
  return JSON.parse(JSON.stringify(v)) as T;
}

export function resetMoRong() {
  moRong = khoiTaoMoRong();
}

// ---------- Bộ luật & Giám khảo (Màn hình D) ----------

export async function mauLayLuat(): Promise<Luat> {
  return clone(moRong.luat);
}

export async function mauDuyetLuat(body: { bam: string; nguoi: string }): Promise<Luat> {
  if (!body.nguoi.trim()) {
    throw new LoiApi("Chưa điền “Tên bạn” ở thanh trên cùng trước khi duyệt bộ luật.");
  }
  moRong.luat.trang_thai = "da_duyet";
  moRong.luat.duyet = { nguoi: body.nguoi.trim(), luc: new Date().toISOString() };
  return clone(moRong.luat);
}

export async function mauLayGiamKhao(): Promise<GiamKhao[]> {
  return clone(moRong.giam_khao);
}

export async function mauLuuGiamKhao(body: {
  khoa?: string;
  nguoi: string;
  ten: string;
  don_vi: string;
  email: string;
  chuyen_mon: string;
  khai_bao: string;
  du_lieu_thu: boolean;
}): Promise<GiamKhao[]> {
  if (!body.nguoi.trim()) {
    throw new LoiApi("Chưa điền “Tên bạn” ở thanh trên cùng.");
  }
  if (!body.ten.trim()) {
    throw new LoiApi("Cần nhập tên giám khảo.");
  }
  if (body.khoa) {
    const idx = moRong.giam_khao.findIndex((g) => g.khoa === body.khoa);
    if (idx >= 0) {
      moRong.giam_khao[idx] = {
        ...moRong.giam_khao[idx],
        ten: body.ten.trim(),
        don_vi: body.don_vi.trim(),
        email: body.email.trim(),
        chuyen_mon: body.chuyen_mon.trim(),
        khai_bao: body.khai_bao.trim(),
        du_lieu_thu: body.du_lieu_thu,
      };
      return clone(moRong.giam_khao);
    }
  }
  moRong.so_ghi += 1;
  moRong.giam_khao.push({
    khoa: `GK-${moRong.so_ghi}`,
    ten: body.ten.trim(),
    don_vi: body.don_vi.trim(),
    email: body.email.trim(),
    chuyen_mon: body.chuyen_mon.trim(),
    khai_bao: body.khai_bao.trim() || "Không có quan hệ nào được khai báo.",
    du_lieu_thu: body.du_lieu_thu,
    dang_giao: [],
  });
  return clone(moRong.giam_khao);
}

export async function mauBoGiamKhao(body: {
  khoa: string;
  nguoi: string;
}): Promise<GiamKhao[]> {
  if (!body.nguoi.trim()) {
    throw new LoiApi("Chưa điền “Tên bạn” ở thanh trên cùng.");
  }
  moRong.giam_khao = moRong.giam_khao.filter((g) => g.khoa !== body.khoa);
  return clone(moRong.giam_khao);
}

export async function mauNapGiamKhao(body: {
  ten: string;
  b64: string;
  nguoi: string;
  du_lieu_thu: boolean;
}): Promise<GiamKhao[]> {
  if (!body.nguoi.trim()) {
    throw new LoiApi("Chưa điền “Tên bạn” ở thanh trên cùng.");
  }
  moRong.so_ghi += 1;
  moRong.giam_khao.push({
    khoa: `GK-EX-${moRong.so_ghi}`,
    ten: `Giám khảo nạp từ ${body.ten}`,
    don_vi: "Đơn vị từ bảng Excel",
    email: `nap-${moRong.so_ghi}@example.org`,
    chuyen_mon: "giáo dục, công nghệ",
    khai_bao: "Chưa có khai báo xung đột lợi ích.",
    du_lieu_thu: body.du_lieu_thu,
    dang_giao: [],
  });
  return clone(moRong.giam_khao);
}

// ---------- Màn hình C (Bước 5–10) ----------

export async function mauLayBo(ma: string): Promise<BoTaiLieu> {
  if (!moRong.bo[ma]) {
    moRong.bo[ma] = {
      phien_ban: 1,
      bam: `bo-${ma.toLowerCase()}-v1`,
      trang_thai: "cho_duyet",
      duyet: null,
    };
  }
  return clone(moRong.bo[ma]);
}

export async function mauDuyetBo(body: {
  ho_so: string;
  phien_ban: number;
  bam: string;
  nguoi: string;
}): Promise<BoTaiLieu> {
  if (!body.nguoi.trim()) {
    throw new LoiApi("Chưa điền “Tên bạn” ở thanh trên cùng trước khi duyệt bộ tài liệu.");
  }
  const bo = await mauLayBo(body.ho_so);
  bo.trang_thai = "da_duyet";
  bo.duyet = { nguoi: body.nguoi.trim(), luc: new Date().toISOString() };
  moRong.bo[body.ho_so] = bo;
  return clone(bo);
}

export async function mauLayPhanCong(ma: string): Promise<PhanCong> {
  if (!moRong.phan_cong[ma]) {
    const base = clone(moRong.phan_cong.B04);
    base.bam = `pc-${ma.toLowerCase()}-v1`;
    base.doi = [ma];
    base.giao = null;
    base.trang_thai = "cho_phan_cong";
    moRong.phan_cong[ma] = base;
  }
  return clone(moRong.phan_cong[ma]);
}

export async function mauLuuPhanCong(body: {
  ho_so: string;
  phien_ban: number;
  bam: string;
  giao_da_xem: string | null;
  nguoi: string;
  chon: Record<string, string | null>;
}): Promise<PhanCong> {
  if (!body.nguoi.trim()) {
    throw new LoiApi("Chưa điền “Tên bạn” ở thanh trên cùng trước khi phân công.");
  }
  const pc = moRong.phan_cong[body.ho_so] ?? (await mauLayPhanCong(body.ho_so));
  const daChon = Object.keys(body.chon);
  if (daChon.length < pc.toi_thieu) {
    throw new LoiApi(`Cần chọn ít nhất ${pc.toi_thieu} giám khảo (đang chọn ${daChon.length}).`);
  }

  for (const khoa of daChon) {
    const gk = pc.giam_khao.find((g) => g.khoa === khoa);
    if (gk && gk.lien_quan.length > 0 && !(body.chon[khoa] ?? "").trim()) {
      throw new LoiApi(
        `${gk.ten} có cảnh báo có thể liên quan tới đội. Bạn cần ghi lý do nếu vẫn muốn chọn.`
      );
    }
  }

  moRong.so_ghi += 1;
  pc.giam_khao = pc.giam_khao.map((g) => ({
    ...g,
    chon: khoaTrong(body.chon, g.khoa),
    ly_do: khoaTrong(body.chon, g.khoa) ? body.chon[g.khoa] : null,
  }));
  pc.trang_thai = "da_phan_cong";
  pc.giao = {
    id: `PC-${moRong.so_ghi}`,
    nguoi: body.nguoi.trim(),
    luc: new Date().toISOString(),
    ds: daChon.map((khoa) => ({
      ten: pc.giam_khao.find((g) => g.khoa === khoa)?.ten ?? khoa,
      ly_do: body.chon[khoa] || null,
    })),
  };
  moRong.phan_cong[body.ho_so] = pc;
  return clone(pc);
}

function khoaTrong(obj: Record<string, string | null>, k: string): boolean {
  return Object.prototype.hasOwnProperty.call(obj, k);
}

export async function mauLayDiem(ma: string): Promise<Diem | null> {
  const d = moRong.diem[ma];
  return d ? clone(d) : null;
}

export async function mauNapBangDiem(body: {
  ho_so: string;
  ten: string;
  b64: string;
  nguoi: string;
  du_lieu_thu: boolean;
}): Promise<Diem> {
  if (!body.nguoi.trim()) {
    throw new LoiApi("Chưa điền “Tên bạn” ở thanh trên cùng trước khi nạp bảng điểm.");
  }
  const mauCo = moRong.diem[body.ho_so] ?? moRong.diem.B03!;
  moRong.so_ghi += 1;
  const moi: Diem = {
    ...clone(mauCo),
    id: `DIEM-${moRong.so_ghi}`,
    tep: body.ten,
    nguoi: body.nguoi.trim(),
    luc: new Date().toISOString(),
    du_lieu_thu: body.du_lieu_thu,
  };
  moRong.diem[body.ho_so] = moi;
  return clone(moi);
}

export async function mauLayThongBao(ma: string): Promise<ThongBao> {
  if (!moRong.thong_bao[ma]) {
    moRong.thong_bao[ma] = {
      phien_ban: 1,
      can_cu: `Chưa có dữ liệu điểm gộp cho hồ sơ ${ma}.`,
      chon_duoc: ["duoc_chon", "khong_duoc_chon"],
      chua_quyet_duoc: null,
      hoi_dong: null,
      thu: null,
      viec: [],
    };
  }
  return clone(moRong.thong_bao[ma]);
}

export async function mauGhiHoiDong(body: {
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
  if (!body.nguoi.trim()) {
    throw new LoiApi("Chưa điền “Tên bạn” ở thanh trên cùng trước khi ghi quyết định.");
  }
  if (!body.ly_do.trim()) {
    throw new LoiApi("Cần ghi lý do nội bộ của hội đồng.");
  }
  const tb = await mauLayThongBao(body.ho_so);
  moRong.so_ghi += 1;
  tb.hoi_dong = {
    id: `HD-${moRong.so_ghi}`,
    ket_qua: body.ket_qua,
    nguoi: body.nguoi.trim(),
    luc: new Date().toISOString(),
    ly_do: body.ly_do.trim(),
    con_dung: true,
  };
  if (tb.thu) {
    tb.thu.duyet = null;
  } else {
    tb.thu = {
      may:
        body.ket_qua === "duoc_chon"
          ? taoThuChonB04().replace("B04", body.ho_so)
          : [
              `Kính gửi đội ${body.ho_so},`,
              "",
              "Cảm ơn đội đã tham gia chương trình.",
              body.phan_hoi.trim() || "Rất tiếc hồ sơ chưa được chọn trong đợt này.",
              "",
              "Trân trọng,",
              "Ban tổ chức",
            ].join("\n"),
      ai_viet_duoc: false,
      loi: [],
      duyet: null,
    };
  }
  if (body.nguoi_phu_trach.trim() && tb.viec.length > 0) {
    tb.viec = tb.viec.map((v, idx) =>
      idx === 0 ? { ...v, nguoi_phu_trach: body.nguoi_phu_trach.trim() } : v
    );
  }
  moRong.thong_bao[body.ho_so] = tb;
  return clone(tb);
}

export async function mauDuyetThuThongBao(body: {
  ho_so: string;
  hoi_dong: string;
  thu_may: string;
  noi_dung: string;
  duyet_da_xem: string | null;
  da_doc: boolean;
  nguoi: string;
}): Promise<ThongBao> {
  if (!body.nguoi.trim()) {
    throw new LoiApi("Chưa điền “Tên bạn” ở thanh trên cùng trước khi duyệt thư.");
  }
  if (!body.noi_dung.trim()) {
    throw new LoiApi("Nội dung thư đang trống. Hãy kiểm tra trước khi duyệt.");
  }
  const low = body.noi_dung.toLowerCase();
  const canDoc: string[] = [];
  for (const line of body.noi_dung.split("\n")) {
    const l = line.toLowerCase();
    const otherCode = ["b01", "b02", "b03", "b04", "b05"].some(
      (m) => m !== body.ho_so.toLowerCase() && new RegExp(`\\b${m}\\b`, "i").test(line)
    );
    if (
      otherCode ||
      l.includes("/100") ||
      l.includes("xếp hạng") ||
      l.includes("giám khảo")
    ) {
      canDoc.push(line.trim());
    }
  }
  if (!body.da_doc && canDoc.length > 0 && low.length > 0) {
    throw new LoiApi(
      "Thư có câu đáng ngờ có thể lộ điểm, tên giám khảo hoặc mã đội khác. Hãy sửa lại hoặc xác nhận đã đọc.",
      false,
      canDoc
    );
  }
  const tb = await mauLayThongBao(body.ho_so);
  moRong.so_ghi += 1;
  if (tb.thu) {
    tb.thu.duyet = {
      id: `DT-${moRong.so_ghi}`,
      nguoi: body.nguoi.trim(),
      luc: new Date().toISOString(),
      thu: body.noi_dung,
    };
  }
  moRong.thong_bao[body.ho_so] = tb;
  return clone(tb);
}

export async function mauSuaViec(body: {
  ho_so: string;
  viec: string;
  nguoi: string;
  nguoi_phu_trach: string;
  han: string;
  xong: boolean;
}): Promise<ThongBao> {
  if (!body.nguoi.trim()) {
    throw new LoiApi("Chưa điền “Tên bạn” ở thanh trên cùng trước khi cập nhật việc.");
  }
  const tb = await mauLayThongBao(body.ho_so);
  tb.viec = tb.viec.map((v) =>
    v.id === body.viec
      ? {
          ...v,
          nguoi_phu_trach: body.nguoi_phu_trach.trim() || v.nguoi_phu_trach,
          han: body.han.trim() || v.han,
          xong: body.xong,
        }
      : v
  );
  moRong.thong_bao[body.ho_so] = tb;
  return clone(tb);
}

export async function mauLayTheoDoi(ma: string): Promise<TheoDoi> {
  if (!moRong.theo_doi[ma]) {
    moRong.theo_doi[ma] = { ket_qua: null, cac_bao_cao: [] };
  }
  return clone(moRong.theo_doi[ma]);
}

export async function mauNopBaoCao(body: {
  ho_so: string;
  ky: string;
  nguoi: string;
  ngay_xet: string;
  du_lieu_thu: boolean;
  tep: { ten: string; b64: string }[];
}): Promise<TheoDoi> {
  if (!body.nguoi.trim()) {
    throw new LoiApi("Chưa điền “Tên bạn” ở thanh trên cùng trước khi nhận báo cáo mới.");
  }
  if (!body.ky.trim()) {
    throw new LoiApi("Cần nhập kỳ báo cáo, ví dụ: Quý 3/2027.");
  }
  const td = await mauLayTheoDoi(body.ho_so);
  moRong.so_ghi += 1;
  td.cac_bao_cao.push({
    ma: `BC-${body.ho_so}-${moRong.so_ghi}`,
    ky: body.ky.trim(),
    trang_thai: `Đã nhận ngày ${body.ngay_xet || "hôm nay"} (${body.tep.length} tệp)`,
  });
  if (!td.ket_qua) {
    td.ket_qua = clone(moRong.theo_doi.B04.ket_qua);
  }
  if (td.ket_qua) {
    td.ket_qua.ngay_xet = body.ngay_xet || td.ket_qua.ngay_xet;
  }
  moRong.theo_doi[body.ho_so] = td;
  return clone(td);
}
