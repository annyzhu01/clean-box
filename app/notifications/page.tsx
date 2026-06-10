"use client"

import { useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Suspense } from "react"
import { API_URL } from "@/lib/api"

function DiscordIcon() {
  return (
    <svg width="36" height="28" viewBox="0 0 71 55" fill="#5865F2" xmlns="http://www.w3.org/2000/svg">
      <path d="M60.1 4.9A58.5 58.5 0 0 0 45.6.7a40 40 0 0 0-1.8 3.6 54 54 0 0 0-16.3 0A40.7 40.7 0 0 0 25.7.7 58.4 58.4 0 0 0 11.1 4.9C1.6 19.2-.9 33.1.3 46.8a59 59 0 0 0 18 9.1 42.3 42.3 0 0 0 3.7-6 38.4 38.4 0 0 1-5.8-2.8l1.4-1.1a42.2 42.2 0 0 0 36 0l1.4 1.1a38.2 38.2 0 0 1-5.8 2.8 42.5 42.5 0 0 0 3.6 6 58.8 58.8 0 0 0 18-9c1.5-15.7-2.6-29.5-10.8-41.8ZM23.7 38.3c-3.5 0-6.4-3.2-6.4-7.2s2.8-7.2 6.4-7.2 6.5 3.2 6.4 7.2c0 4-2.8 7.2-6.4 7.2Zm23.6 0c-3.5 0-6.4-3.2-6.4-7.2s2.8-7.2 6.4-7.2 6.4 3.2 6.4 7.2c0 4-2.8 7.2-6.4 7.2Z"/>
    </svg>
  )
}

function NtfyIcon() {
  return (
    <svg width="28" height="32" viewBox="0 0 24 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 0C10.9 0 10 0.9 10 2C5.86 2.9 3 6.6 3 11V18L1 20V21H23V20L21 18V11C21 6.6 18.14 2.9 14 2C14 0.9 13.1 0 12 0Z" fill="#4CAF50"/>
      <path d="M10 24C10 25.1 10.9 26 12 26C13.1 26 14 25.1 14 24H10Z" fill="#4CAF50"/>
    </svg>
  )
}

const OPTIONS = [
  {
    id: "discord" as const,
    label: "Discord",
    description: "Get important email alerts in Discord.",
    icon: <DiscordIcon />,
  },
  {
    id: "ntfy" as const,
    label: "ntfy",
    description: "Instant push notifications to your phone.",
    icon: <NtfyIcon />,
  },
]

function NotificationsForm() {
  const searchParams = useSearchParams()
  const email = searchParams.get("email") || ""
  const ntfyTopic = email
    ? `inbox-agent-${email.split("@")[0].toLowerCase()}`
    : "inbox-agent-you"

  const router = useRouter()
  const [channel, setChannel] = useState<"discord" | "ntfy" | "">("")
  const [webhook, setWebhook] = useState("")
  const [saving, setSaving] = useState(false)

  async function handleContinue() {
    if (!channel) return
    setSaving(true)
    const form = new FormData()
    form.append("user_email", email)
    form.append("channel", channel)
    if (channel === "discord") form.append("discord_webhook", webhook)
    if (channel === "ntfy") form.append("ntfy_topic", ntfyTopic)

    try {
      await fetch(`${API_URL}/setup`, { method: "POST", body: form })
      router.push(`/analyze?email=${encodeURIComponent(email)}`)
    } catch (error) {
      console.error("Error setting up notifications:", error)
      setSaving(false)
    }
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="w-full max-w-[390px] min-h-screen flex flex-col px-6 pt-10 pb-8">

        {/* Logo */}
        <div className="text-center">
          <span className="text-lg font-bold text-black tracking-tight">cleanBox</span>
        </div>

        {/* Progress */}
        <div className="mt-5 flex flex-col items-center gap-2">
          <div className="flex gap-1.5 w-full">
            <div className="h-[3px] flex-1 rounded-full bg-black" />
            <div className="h-[3px] flex-1 rounded-full bg-black" />
            <div className="h-[3px] flex-1 rounded-full bg-gray-300" />
            <div className="h-[3px] flex-1 rounded-full bg-gray-300" />
          </div>
          <span className="text-xs text-gray-400">2 of 4</span>
        </div>

        {/* Heading */}
        <div className="mt-10">
          <h2 className="text-3xl font-bold text-black leading-tight">
            How should we<br />notify you?
          </h2>
          <p className="mt-2 text-sm text-gray-400 leading-relaxed">
            We'll send only the emails<br />that matter.
          </p>
        </div>

        {/* Option cards */}
        <div className="mt-8 flex flex-col gap-3 flex-1">
          {OPTIONS.map((option) => (
            <button
              key={option.id}
              onClick={() => setChannel(option.id)}
              className={`flex items-center gap-4 w-full p-4 rounded-2xl border-2 text-left transition-colors ${
                channel === option.id ? "border-black" : "border-gray-200"
              }`}
            >
              <div className="w-12 h-12 flex items-center justify-center flex-shrink-0">
                {option.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-black text-sm">{option.label}</p>
                <p className="text-gray-400 text-xs mt-0.5 leading-relaxed">{option.description}</p>
              </div>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                channel === option.id ? "bg-black" : "border-2 border-gray-300"
              }`}>
                {channel === option.id && (
                  <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
                    <path d="M1 4l3 3 6-6" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </div>
            </button>
          ))}

          {/* Expandable Discord setup */}
          {channel === "discord" && (
            <div className="flex flex-col gap-3 px-1 mt-1">
              <ol className="text-xs text-gray-400 list-decimal list-inside flex flex-col gap-1">
                <li>Open your server → <span className="text-gray-600 font-medium">Server Settings → Integrations → Webhooks</span></li>
                <li>Click <span className="text-gray-600 font-medium">New Webhook</span>, name it, pick a channel</li>
                <li>Click <span className="text-gray-600 font-medium">Copy Webhook URL</span> and paste below</li>
              </ol>
              <img src="/discord-webhook-guide.png" alt="Discord webhook setup" className="w-full rounded-xl border border-gray-200" />
              <input
                type="url"
                value={webhook}
                onChange={(e) => setWebhook(e.target.value)}
                placeholder="https://discord.com/api/webhooks/..."
                className="w-full h-12 px-4 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
          )}

          {/* Expandable ntfy setup */}
          {channel === "ntfy" && (
            <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4 mt-1">
              <p className="text-xs font-medium text-gray-700 mb-2">Setup instructions</p>
              <ol className="text-xs text-gray-400 list-decimal list-inside flex flex-col gap-1.5">
                <li>Download the ntfy app (iOS or Android)</li>
                <li>Subscribe to: <span className="font-mono font-semibold text-black">{ntfyTopic}</span></li>
                <li>That&apos;s it — notifications will appear there</li>
              </ol>
            </div>
          )}

          {/* Skip */}
          <div className="text-center mt-2">
            <button className="text-sm text-gray-400 hover:text-gray-600 transition-colors">
              Skip for now
            </button>
          </div>
        </div>

        {/* Continue */}
        <button
          onClick={handleContinue}
          disabled={!channel || saving || (channel === "discord" && !webhook.startsWith("https://discord.com/api/webhooks/"))}
          className="mt-6 w-full h-14 bg-black text-white rounded-xl font-medium text-base flex items-center justify-center gap-2 disabled:opacity-30 transition-opacity"
        >
          {saving ? "Saving..." : <>Continue <span className="text-lg">→</span></>}
        </button>

      </div>
    </div>
  )
}

export default function NotificationsPage() {
  return (
    <Suspense>
      <NotificationsForm />
    </Suspense>
  )
}
