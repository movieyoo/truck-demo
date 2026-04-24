export default function ChatPage() {
  const messages = [
    {
      id: 1,
      type: "company",
      text: "안녕하세요. 한빛특장입니다. 요청 주신 윙바디 제작 가능하며 예상 견적은 2,300만원입니다.",
    },
    {
      id: 2,
      type: "user",
      text: "제작 기간은 얼마나 걸릴까요?",
    },
    {
      id: 3,
      type: "company",
      text: "약 3주 정도 예상됩니다. 세부 옵션에 따라 일부 조정될 수 있습니다.",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 p-10 text-gray-900">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow overflow-hidden">
        <div className="border-b px-6 py-4">
          <h1 className="text-xl font-bold">상담 채팅</h1>
          <p className="text-sm text-gray-500">한빛특장과 상담 중</p>
        </div>

        <div className="p-6 space-y-4 min-h-[420px] bg-gray-50">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm shadow-sm ${
                  msg.type === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-white text-gray-900"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t p-4 flex gap-3 bg-white">
          <input
            className="flex-1 border rounded-xl px-4 py-3 text-sm"
            placeholder="메시지를 입력하세요"
          />
          <button className="bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700 transition">
            전송
          </button>
        </div>
      </div>
    </div>
  )
}