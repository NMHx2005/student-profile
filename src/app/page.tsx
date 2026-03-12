export default function Home() {
  return (
    <main className="bg-gray-100 flex justify-center items-center min-h-screen">
      <div className="w-[900px] bg-white rounded-lg shadow-md overflow-hidden">
        {/* Header */}
        <div className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
          <h2 className="text-lg font-semibold">THÔNG TIN SINH VIÊN</h2>
          <div className="w-8 h-8 rounded-full bg-blue-400 flex items-center justify-center">
            <span role="img" aria-label="account">
              👤
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="flex p-8 gap-8">
          {/* Left profile */}
          <div className="w-60 text-center">
            <div className="w-36 h-36 rounded-full bg-blue-100 flex items-center justify-center text-5xl text-blue-400 mx-auto">
              <span role="img" aria-label="avatar">
                👤
              </span>
            </div>

            <h3 className="mt-4 font-bold text-lg">NGUYỄN VĂN A</h3>
            <p className="text-gray-500 text-sm">Mã SV: SV12345</p>

            <span className="inline-block mt-3 bg-green-500 text-white text-sm px-3 py-1 rounded">
              ĐANG HỌC
            </span>
          </div>

          {/* Right info */}
          <div className="flex-1">
            <table className="w-full text-sm">
              <tbody>
                <tr className="border-b">
                  <td className="bg-gray-100 p-2 w-48">Họ và tên:</td>
                  <td className="p-2">Nguyễn Văn A</td>
                </tr>

                <tr className="border-b">
                  <td className="bg-gray-100 p-2">Mã số sinh viên:</td>
                  <td className="p-2">SV12345</td>
                </tr>

                <tr className="border-b">
                  <td className="bg-gray-100 p-2">Ngày sinh:</td>
                  <td className="p-2">01/01/2000</td>
                </tr>

                <tr className="border-b">
                  <td className="bg-gray-100 p-2">Giới tính:</td>
                  <td className="p-2">Nam</td>
                </tr>

                <tr className="border-b">
                  <td className="bg-gray-100 p-2">Chuyên ngành:</td>
                  <td className="p-2">Kỹ thuật Phần mềm</td>
                </tr>

                <tr className="border-b">
                  <td className="bg-gray-100 p-2">Lớp:</td>
                  <td className="p-2">KTPM-K45</td>
                </tr>

                <tr className="border-b">
                  <td className="bg-gray-100 p-2">Khoa:</td>
                  <td className="p-2">Công nghệ Thông tin</td>
                </tr>

                <tr className="border-b">
                  <td className="bg-gray-100 p-2">Email sinh viên:</td>
                  <td className="p-2">nguyen.van.a@sv.edu.vn</td>
                </tr>

                <tr>
                  <td className="bg-gray-100 p-2">Số điện thoại:</td>
                  <td className="p-2">0912 345 678</td>
                </tr>
              </tbody>
            </table>

            {/* Buttons */}
            <div className="flex justify-end gap-3 mt-4">
              <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                Chỉnh sửa
              </button>

              <button className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400">
                Lưu
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
