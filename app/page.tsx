"use client"

import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="flex justify-between items-center px-8 py-4 bg-white shadow-sm">
        <h1 className="text-xl font-bold text-blue-600">TRUCK MATCH</h1>
        <nav className="flex gap-6 text-sm text-gray-700">
          <Link href="/quote" className="hover:text-blue-600">
            견적 요청
          </Link>
          <Link href="/quotes" className="hover:text-blue-600">
            견적 비교
          </Link>
          <Link href="/chat" className="hover:text-blue-600">
            상담 채팅
          </Link>
        </nav>
      </header>

      <main className="px-8 py-16 grid md:grid-cols-2 gap-10 items-center">
        <section>
          <h2 className="text-4xl font-bold mb-6 leading-tight">
            특장차 제작,<br />
            <span className="text-blue-600">여러 업체 견적을 비교</span>하고<br />
            상담 후 선택하세요
          </h2>

          <p className="text-gray-600 mb-8 leading-7">
            차량 조건을 입력하면 여러 특장업체의 견적을 비교하고,
            바로 상담까지 이어갈 수 있는 데모 서비스입니다.
          </p>

          <div className="flex gap-4">
            <Link href="/quote">
              <button className="bg-blue-600 text-white px-6 py-3 rounded-xl shadow hover:bg-blue-700 transition">
                견적 요청하기
              </button>
            </Link>

            <Link href="/quotes">
              <button className="bg-white border px-6 py-3 rounded-xl shadow-sm hover:bg-gray-100 transition">
                견적 비교 보기
              </button>
            </Link>
          </div>
        </section>

        <section className="bg-white rounded-2xl shadow p-10 min-h-[300px] flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4">🚛</div>
            <p className="text-lg font-semibold text-gray-800">
              특장차 견적 비교 플랫폼
            </p>
            <p className="text-sm text-gray-500 mt-2">
              윙바디 · 냉동탑차 · 가변축 · 특수차
            </p>
          </div>
        </section>
      </main>

      <section className="px-8 pb-16">
        <h3 className="text-2xl font-bold mb-6">어떤 특장을 만들어볼까요?</h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { name: "윙바디", icon: "🚚" },
            { name: "냉동탑차", icon: "❄️" },
            { name: "가변축", icon: "⚙️" },
            { name: "특수차", icon: "🛠️" },
          ].map((item) => (
            <div
              key={item.name}
              className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition cursor-pointer text-center"
            >
              <div className="text-4xl mb-3">{item.icon}</div>
              <p className="font-semibold">{item.name}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}