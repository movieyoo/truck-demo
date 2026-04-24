"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import supabase from "../../lib/supabase"

export default function QuotePage() {
  const router = useRouter()

  const [type, setType] = useState("윙바디")
  const [region, setRegion] = useState("서울")
  const [length, setLength] = useState("")
  const [height, setHeight] = useState("")
  const [saving, setSaving] = useState(false)

  const submit = async () => {
    if (!length || !height) {
      alert("길이와 높이를 입력해주세요.")
      return
    }

    setSaving(true)

    const { error } = await supabase
      .from("quote_requests")
      .insert({
        vehicle_type: type,
        region,
        length: Number(length),
        height: Number(height),
      })

    if (error) {
      alert(`에러 발생: ${error.message}`)
      setSaving(false)
      return
    }

    alert("견적 요청 완료!")
    setSaving(false)
    router.push("/quotes")
  }

  return (
    <div className="min-h-screen bg-gray-50 p-10 text-gray-900">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow">
        <h1 className="text-2xl font-bold mb-6">견적 요청하기</h1>

        <div className="mb-6">
          <p className="mb-2 font-medium">차량 타입</p>
          <div className="flex flex-wrap gap-3">
            {["윙바디", "냉동탑차", "가변축", "특수차"].map((v) => (
              <button
                key={v}
                onClick={() => setType(v)}
                className={`px-4 py-2 rounded-xl border transition ${
                  type === v
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-gray-900 hover:bg-gray-100"
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <p className="mb-2 font-medium">지역</p>
          <select
            className="w-full border rounded-xl p-3"
            value={region}
            onChange={(e) => setRegion(e.target.value)}
          >
            <option>서울</option>
            <option>경기</option>
            <option>인천</option>
            <option>충청</option>
            <option>전라</option>
            <option>경상</option>
            <option>강원</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <input
            className="border p-3 rounded-xl"
            placeholder="길이 (m)"
            value={length}
            onChange={(e) => setLength(e.target.value)}
          />
          <input
            className="border p-3 rounded-xl"
            placeholder="높이 (cm)"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />
        </div>

        <button
          onClick={submit}
          disabled={saving}
          className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition disabled:opacity-60"
        >
          {saving ? "저장 중..." : "견적 요청하기"}
        </button>
      </div>
    </div>
  )
}