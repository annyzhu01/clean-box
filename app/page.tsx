"use client"

import { useState } from "react"
import { API_URL } from "@/lib/api"

export default function Home() {
  const [email, setEmail] = useState("")

  function handleContinue() {
    if (!email) return
    window.location.href = `${API_URL}/auth/login?user_email=${email}`
  }

  return (
    <div className="min-h-screen bg-[#f2f2f2] flex items-center justify-center">
      <div className="w-full max-w-[390px] min-h-screen flex flex-col px-8 pt-10 pb-10">

        {/* Logo */}
        <div className="text-center">
          <span className="text-lg font-bold text-black tracking-tight">cleanBox</span>
        </div>

        {/* Progress */}
        <div className="mt-5 flex flex-col items-center gap-2">
          <div className="flex gap-1.5 w-full">
            <div className="h-[3px] flex-1 rounded-full bg-black" />
            <div className="h-[3px] flex-1 rounded-full bg-gray-300" />
            <div className="h-[3px] flex-1 rounded-full bg-gray-300" />
            <div className="h-[3px] flex-1 rounded-full bg-gray-300" />
          </div>
          <span className="text-xs text-gray-400">1 of 4</span>
        </div>

        {/* Main */}
        <div className="flex-1 flex flex-col items-center justify-center gap-5">

          {/* Envelope icon with sparkle */}
          <div className="relative mb-2">
            <svg width="72" height="58" viewBox="0 0 72 58" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="1.5" y="1.5" width="69" height="55" rx="7" stroke="#1a1a1a" strokeWidth="2"/>
              <path d="M1.5 10L36 33L70.5 10" stroke="#1a1a1a" strokeWidth="2"/>
            </svg>
            <div className="absolute -top-2 right-0">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M9 0L10.8 7.2L18 9L10.8 10.8L9 18L7.2 10.8L0 9L7.2 7.2L9 0Z" fill="#4F8EF7"/>
              </svg>
            </div>
          </div>

          {/* Heading */}
          <div className="text-center">
            <h2 className="text-2xl font-bold text-black">Let's get started</h2>
            <p className="mt-2 text-sm text-gray-400 leading-relaxed">
              Enter your email to connect<br />your inbox.
            </p>
          </div>

          {/* Email input */}
          <div className="w-full relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2"/>
                <path d="M2 7l10 7 10-7"/>
              </svg>
            </div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleContinue()}
              placeholder="you@example.com"
              className="w-full h-14 pl-11 pr-4 rounded-xl border border-gray-200 bg-white text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          {/* Continue button */}
          <button
            onClick={handleContinue}
            disabled={!email}
            className="w-full h-14 bg-black text-white rounded-xl font-medium text-base flex items-center justify-center gap-2 disabled:opacity-30 transition-opacity"
          >
            Continue <span className="text-lg">→</span>
          </button>
        </div>

        {/* Footer */}
        <div className="flex flex-col items-center gap-1.5 text-gray-400">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="5" y="11" width="14" height="10" rx="2"/>
            <path d="M8 11V7a4 4 0 018 0v4"/>
          </svg>
          <p className="text-xs text-center leading-relaxed">
            We never store your password<br />or read your emails.
          </p>
        </div>

      </div>
    </div>
  )
}
