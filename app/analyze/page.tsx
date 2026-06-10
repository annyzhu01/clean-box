"use client"

import { useState, useEffect } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Suspense } from "react"
import { API_URL } from "@/lib/api"

type Category = { name: string; description: string; examples: string[] }
type Subscription = { sender: string; frequency: string; unsubscribe_candidate: boolean }
type VIP = { name: string; email: string; context: string }
type AnalysisResult = { categories: Category[]; subscriptions: Subscription[]; vips: VIP[] }

const STEPS = [
  { label: "Connected to Gmail",     pct: 15 },
  { label: "Fetching emails",        pct: 35 },
  { label: "Finding unique senders", pct: 55 },
  { label: "Generating categories",  pct: 75 },
  { label: "Calculating insights",   pct: 100 },
]

const CATEGORY_ICONS: Record<string, string> = {
  Finance: "💳", Jobs: "💼", Newsletters: "📰", Travel: "✈️",
  Spam: "🗑️", Personal: "👤", Account: "🔐", Tickets: "🎟️",
}

function initials(name: string) {
  return name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2)
}

function StepIcon({ state }: { state: "done" | "active" | "pending" }) {
  if (state === "done") return (
    <div className="w-7 h-7 rounded-full bg-black flex items-center justify-center flex-shrink-0">
      <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
        <path d="M1 5l3.5 3.5L11 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  )
  if (state === "active") return (
    <div className="w-7 h-7 rounded-full border-2 border-dashed border-gray-400 flex items-center justify-center flex-shrink-0 animate-spin" />
  )
  return (
    <div className="w-7 h-7 rounded-full border-2 border-gray-200 flex-shrink-0" />
  )
}

function AnalyzePage() {
  const searchParams = useSearchParams()
  const email = searchParams.get("email") || ""

  const router = useRouter()
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle")
  const [step, setStep] = useState(-1)
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (status !== "loading") return
    const timings = [400, 1800, 3200, 5000]
    const timers = timings.map((delay, i) =>
      setTimeout(() => setStep(i), delay)
    )
    return () => timers.forEach(clearTimeout)
  }, [status])

  async function handleAnalyze() {
    setStatus("loading")
    setStep(-1)
    try {
      const res = await fetch(`${API_URL}/analyze/categories`, { method: "POST" })
      const data = await res.json()
      setStep(4)
      setTimeout(() => {
        setResult(data)
        setStatus("done")
      }, 800)
    } catch {
      setStatus("error")
    }
  }

  const progress = step >= 0 ? STEPS[Math.min(step, STEPS.length - 1)].pct : 0

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="w-full max-w-[390px] min-h-screen flex flex-col px-6 pt-10 pb-8">

        {/* Logo */}
        <div className="text-center">
          <span className="text-lg font-bold text-black tracking-tight">cleanBox</span>
        </div>

        {/* Progress bar */}
        <div className="mt-5 flex flex-col items-center gap-2">
          <div className="flex gap-1.5 w-full">
            <div className="h-[3px] flex-1 rounded-full bg-black" />
            <div className="h-[3px] flex-1 rounded-full bg-black" />
            <div className="h-[3px] flex-1 rounded-full bg-black" />
            <div className="h-[3px] flex-1 rounded-full bg-gray-300" />
          </div>
          <span className="text-xs text-gray-400">3 of 4</span>
        </div>

        {/* ── IDLE ── */}
        {status === "idle" && (
          <div className="flex-1 flex flex-col gap-6 mt-10">
            <div>
              <h2 className="text-3xl font-bold text-black leading-tight">Analyse your inbox</h2>
              <p className="mt-2 text-sm text-gray-400 leading-relaxed">
                We'll scan your inbox to suggest personalised categories, spot subscriptions to ditch, and find your VIPs.
              </p>
            </div>
            <button
              onClick={handleAnalyze}
              className="mt-auto w-full h-14 bg-black text-white rounded-xl font-medium text-base flex items-center justify-center gap-2"
            >
              Scan inbox →
            </button>
          </div>
        )}

        {/* ── LOADING ── */}
        {status === "loading" && (
          <div className="flex-1 flex flex-col mt-8 gap-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-black">Analyzing your inbox</h2>
              <p className="mt-2 text-sm text-gray-400">This may take a few moments.</p>
            </div>

            {/* Cube icon */}
            <div className="flex justify-center">
              <div className="relative w-28 h-28 rounded-full bg-indigo-50 flex items-center justify-center">
                <span className="text-5xl">📦</span>
                <div className="absolute top-4 right-5">
                  <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                    <path d="M9 0L10.8 7.2L18 9L10.8 10.8L9 18L7.2 10.8L0 9L7.2 7.2L9 0Z" fill="#4F8EF7"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* Steps */}
            <div className="flex flex-col gap-4">
              {STEPS.map((s, i) => {
                const state = i < step ? "done" : i === step ? "active" : "pending"
                return (
                  <div key={s.label} className="flex items-center gap-3">
                    <StepIcon state={state} />
                    <span className={`text-sm ${state === "pending" ? "text-gray-300" : state === "active" ? "font-semibold text-black" : "text-gray-500"}`}>
                      {s.label}{state === "active" ? "..." : ""}
                    </span>
                  </div>
                )
              })}
            </div>

            {/* Progress bar */}
            <div className="mt-auto flex items-center gap-3">
              <div className="flex-1 h-[3px] rounded-full bg-gray-100 overflow-hidden">
                <div
                  className="h-full bg-black rounded-full transition-all duration-700 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="text-xs text-gray-400 w-8 text-right">{progress}%</span>
            </div>
          </div>
        )}

        {/* ── ERROR ── */}
        {status === "error" && (
          <div className="flex-1 flex flex-col gap-4 mt-10">
            <p className="text-sm text-red-400">Something went wrong. Please try again.</p>
            <button onClick={handleAnalyze} className="w-full h-14 bg-black text-white rounded-xl font-medium text-base">
              Try again
            </button>
          </div>
        )}

        {/* ── RESULTS ── */}
        {status === "done" && result && (
          <div className="flex-1 flex flex-col gap-6 mt-8 overflow-y-auto">

            <div>
              <h2 className="text-2xl font-bold text-black">Here's what we found</h2>
              <p className="mt-1 text-sm text-gray-400">Review your personalised categories below.</p>
            </div>

            <div className="flex flex-col gap-5">
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">Categories</p>
                <div className="flex flex-col gap-2">
                  {result.categories.map((cat) => (
                    <div key={cat.name} className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-gray-50 px-4 py-3">
                      <span className="text-xl">{CATEGORY_ICONS[cat.name] ?? "📁"}</span>
                      <div>
                        <p className="text-sm font-semibold text-black">{cat.name}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{cat.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {result.subscriptions.filter(s => s.unsubscribe_candidate).length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">Unsubscribe candidates</p>
                  <div className="flex flex-col gap-2">
                    {result.subscriptions.filter(s => s.unsubscribe_candidate).map((sub) => (
                      <div key={sub.sender} className="flex items-center justify-between rounded-2xl border border-gray-100 bg-gray-50 px-4 py-3">
                        <div>
                          <p className="text-sm font-semibold text-black">{sub.sender}</p>
                          <p className="text-xs text-gray-400">{sub.frequency}</p>
                        </div>
                        <span className="text-xs font-medium text-red-400 bg-red-50 px-2.5 py-1 rounded-full">Unsubscribe</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {result.vips.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">VIPs</p>
                  <div className="flex flex-col gap-2">
                    {result.vips.map((vip) => (
                      <div key={vip.email} className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-gray-50 px-4 py-3">
                        <div className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                          {initials(vip.name)}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-black">{vip.name}</p>
                          <p className="text-xs text-gray-400 truncate">{vip.context}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              disabled={saving}
              onClick={async () => {
                if (!result) return
                setSaving(true)
                try {
                  await fetch(`${API_URL}/analyze/categories/save`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ user_email: email, categories: result.categories }),
                  })
                  router.push(`/spam?email=${encodeURIComponent(email)}`)
                } catch {
                  setSaving(false)
                }
              }}
              className="mt-2 w-full h-14 bg-black text-white rounded-xl font-medium text-base flex items-center justify-center gap-2 disabled:opacity-30 transition-opacity"
            >
              {saving ? "Saving..." : "Looks good →"}
            </button>
          </div>
        )}

      </div>
    </div>
  )
}

export default function Page() {
  return (
    <Suspense>
      <AnalyzePage />
    </Suspense>
  )
}
