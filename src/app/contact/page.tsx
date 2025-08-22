"use client"

import { useState } from "react"

export default function Contact() {
  const [name, setName] = useState("")
  const [message, setMessage] = useState("")
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="mt-20 max-w-md mx-auto text-center">
      <h1 className="text-3xl font-bold text-blue-600">İletişim</h1>
      {sent ? (
        <p className="mt-6 text-green-600">Mesajın gönderildi! 🎉</p>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
          <input
            className="border p-2 rounded"
            placeholder="Adın"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <textarea
            className="border p-2 rounded"
            placeholder="Mesajın"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Gönder
          </button>
        </form>
      )}
    </div>
  )
}
