export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#f2f4f7] p-6">
      <section className="w-[900px] rounded-xl bg-white shadow-[0_4px_12px_rgba(15,23,42,0.18)] overflow-hidden flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between bg-[#1565c0] px-5 py-3 text-white">
          <h2 className="text-[16px] font-semibold tracking-[0.5px]">
            THÔNG TIN SINH VIÊN
          </h2>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
              <span className="w-[18px] h-[18px] rounded-full bg-white" />
            </div>
            <button className="text-sm text-[#e3f2fd]">▾</button>
          </div>
        </header>

        {/* Body */}
        <div className="grid grid-cols-[260px,1fr] gap-5 p-5 max-md:grid-cols-1">
          {/* Left: avatar + status */}
          <div className="flex gap-4">
            <div className="w-[100px] h-[100px] rounded-full border-2 border-[#bbdefb] bg-[#e3f2fd] flex-shrink-0" />
            <div className="flex flex-col justify-center gap-1">
              <p className="text-[16px] font-semibold uppercase text-[#1f2933]">
                NGUYỄN VĂN A
              </p>
              <p className="text-[13px] text-[#6b7280]">Mã SV: SV12345</p>
              <span className="mt-2 inline-flex h-6 items-center justify-center rounded-full bg-[#1abc9c] px-3 text-[11px] font-semibold text-white">
                ĐANG HỌC
              </span>
            </div>
          </div>

          {/* Right: info grid */}
          <div className="grid grid-cols-2 gap-x-5 gap-y-2 max-md:grid-cols-1">
            <InfoRow label="Họ và tên:" value="Nguyễn Văn A" />
            <InfoRow label="Mã số sinh viên:" value="SV12345" />
            <InfoRow label="Ngày sinh:" value="01/01/2000" />
            <InfoRow label="Giới tính:" value="Nam" />
            <InfoRow label="Chuyên ngành:" value="Kỹ thuật Phần mềm" />
            <InfoRow label="Lớp:" value="KTPM-K45" />
            <InfoRow label="Khoa:" value="Công nghệ Thông tin" />
            <InfoRow
              label="Email sinh viên:"
              value="nguyen.van.a@sv.edu.vn"
            />
            <InfoRow label="Số điện thoại:" value="0912 345 678" />
          </div>
        </div>

        {/* Footer */}
        <footer className="flex justify-end gap-2 bg-[#f9fafb] px-5 pb-4 pt-3">
          <button className="min-w-[110px] h-[34px] rounded bg-[#e5e7eb] text-[13px] font-medium text-[#111827] hover:bg-[#d1d5db]">
            Chỉnh sửa
          </button>
          <button className="min-w-[110px] h-[34px] rounded bg-[#1565c0] text-[13px] font-medium text-white hover:bg-[#0d47a1]">
            Lưu
          </button>
        </footer>
      </section>
    </main>
  );
}

type InfoRowProps = {
  label: string;
  value: string;
};

function InfoRow({ label, value }: InfoRowProps) {
  return (
    <>
      <div className="border border-[#e5e7eb] bg-[#f3f4f6] px-2 py-[6px] text-[13px] text-[#4b5563]">
        {label}
      </div>
      <div className="border border-[#e5e7eb] px-2.5 py-[6px] text-[13px] text-[#111827]">
        {value}
      </div>
    </>
  );
}
