"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import supabase from "../../lib/supabase"

type QuoteRequest = {
  id: string
  vehicle_type: string
  region: string
  length: number
  height: number
  created_at: string
}

export default function QuotesPage() {
  const [list, setList] = useState<QuoteRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState("")

  useEffect(() => {
    load()
  }, [])

  const load = async () => {
    setLoading(true)
    setErrorMessage("")

    const { data, error } = await supabase
      .from("quote_requests")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) {
      setErrorMessage(error.message)
      setLoading(false)
      return
    }

    setList(data ?? [])
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gray-50 p-10 text-gray-900">
      <h1 className="text-2xl font-bold mb-6 text-gray-900">견적 요청 목록</h1>

      {loading && <p className="text-gray-700">불러오는 중...</p>}

      {!loading && errorMessage && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg">
          에러: {errorMessage}
        </div>
      )}

      {!loading && !errorMessage && list.length === 0 && (
        <div className="bg-white p-6 rounded-xl shadow text-gray-700">
          아직 등록된 견적 요청이 없습니다.
        </div>
      )}

      {!loading && !errorMessage && list.length > 0 && (
        <div className="space-y-4">
          {list.map((q) => {
            const fakeCompanies = [
              { name: "한빛특장", price: "2,300만원" },
              { name: "동양특장", price: "2,200만원" },
              { name: "미래특장", price: "2,400만원" },
            ]

            return (
              <div
                key={q.id}
                className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition space-y-4"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-bold text-gray-900 text-lg">
                      {q.vehicle_type}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      지역: {q.region}
                    </p>
                    <p className="text-sm text-gray-600">
                      길이: {q.length}m / 높이: {q.height}cm
                    </p>
                  </div>

                  <span className="text-blue-600 font-bold">신규 요청</span>
                </div>

                <div className="border-t pt-4 space-y-2">
                  <p className="text-sm font-semibold text-gray-700 mb-2">
                    업체 견적 비교
                  </p>

                  {fakeCompanies.map((c, i) => (
                    <div
                      key={i}
                      className="flex justify-between items-center text-sm bg-gray-50 p-3 rounded-xl"
                    >
                      <div className="flex items-center gap-2">
                        <span>{c.name}</span>

                        {i === 0 && (
                          <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
                            추천
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-blue-600 font-bold text-lg">
                          {c.price}
                        </span>

                        <Link href="/chat">
                          <button className="border px-3 py-1 rounded-lg text-xs hover:bg-gray-100 transition">
                            상담
                          </button>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}