"use client"

import { useCallback, useEffect, useState } from "react"
import { Activity, Wifi, X } from "lucide-react"
import { getSessionId } from "@/lib/snowplow-config"

/* ---------------------------------------------------------------------------
 * Presenter-only panel that shows the live Signals state for the demo: the polled
 * service attributes for the current session, plus wiring status (configured?,
 * synced Ns ago). Attributes are rendered generically — one labelled row per
 * attribute the service returns — so the panel works regardless of which Signals
 * service is wired. No interventions are subscribed to.
 * ------------------------------------------------------------------------- */

const POLL_MS = 4000

type SignalsAttributes = Record<string, unknown>

function fmtList(v: unknown[]): string {
  if (v.length === 0) return "—"
  return v.length <= 3 ? v.map(String).join(", ") : `${v.length} items`
}

// Long opaque IDs would otherwise push the attribute name off-screen, so show a
// shortened head…tail form (e.g. "a1b2c3…7f8e").
function fmtId(v: string): string {
  return v.length <= 12 ? v : `${v.slice(0, 6)}…${v.slice(-4)}`
}

function fmtDict(v: Record<string, unknown>): string {
  const entries = Object.entries(v)
  if (entries.length === 0) return "—"
  return entries.map(([k, n]) => `${k}: ${n}`).join(", ")
}

// Format an arbitrary attribute value for display.
function fmtValue(v: unknown): string {
  if (v == null || v === "") return "—"
  if (Array.isArray(v)) return fmtList(v)
  if (typeof v === "object") return fmtDict(v as Record<string, unknown>)
  if (typeof v === "string") return fmtId(v)
  return String(v)
}

export default function SignalsInspector() {
  const [open, setOpen] = useState(false)
  const [attrs, setAttrs] = useState<SignalsAttributes | null>(null)
  const [loading, setLoading] = useState(false)
  const [syncedAt, setSyncedAt] = useState<number | null>(null)
  const [now, setNow] = useState<number>(() => Date.now())
  const [configured, setConfigured] = useState<boolean>(true)

  const fetchAttributes = useCallback(async () => {
    const sessionId = getSessionId()
    if (!sessionId) return
    try {
      setLoading(true)
      const res = await fetch("/api/signals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId }),
      })
      const data = await res.json()
      if (typeof data?.meta?.signals_configured === "boolean") {
        setConfigured(data.meta.signals_configured)
      }
      if (data.success && data.attributes) {
        setAttrs(data.attributes)
        setSyncedAt(Date.now())
      }
    } catch (e) {
      console.error("Signals inspector fetch failed", e)
    } finally {
      setLoading(false)
    }
  }, [])

  // Poll only while open.
  useEffect(() => {
    if (!open) return
    fetchAttributes()
    const id = setInterval(fetchAttributes, POLL_MS)
    return () => clearInterval(id)
  }, [open, fetchAttributes])

  // Keep the "synced Ns ago" badge ticking while open.
  useEffect(() => {
    if (!open) return
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [open])

  const rows = attrs ? Object.entries(attrs) : []
  const hasData = rows.length > 0

  return (
    <>
      {open && (
        <div className="fixed bottom-24 left-6 z-[60] flex max-h-[80vh] w-[calc(100vw-3rem)] flex-col overflow-hidden rounded-md border border-border bg-background shadow-lg sm:w-96">
          {/* Header */}
          <div className="flex shrink-0 items-center justify-between bg-ink px-4 py-3 text-text-inverse">
            <div className="flex items-center gap-2">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.12em]">
                Signals Live
              </h3>
              <span className="relative flex h-2.5 w-2.5">
                {configured && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                )}
                <span
                  className="relative inline-flex h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: configured ? "var(--color-accent)" : "#9ca3af" }}
                />
              </span>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-text-inverse/70">
              <Wifi size={12} />
              {syncedAt
                ? `synced ${Math.max(0, Math.round((now - syncedAt) / 1000))}s ago`
                : "syncing…"}
              <button
                onClick={() => setOpen(false)}
                className="ml-2 cursor-pointer p-0.5 text-text-inverse/80 hover:text-text-inverse"
                aria-label="Close Signals panel"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="flex-1 space-y-5 overflow-y-auto p-4 text-sm">
            {!configured ? (
              <div className="flex flex-col items-center py-8 text-text-muted">
                <Activity className="mb-3 h-10 w-10 opacity-50" />
                <p className="font-medium">Signals not configured</p>
                <p className="mt-1 text-center text-xs">
                  Set SIGNALS_API_URL and SNOWPLOW_CONSOLE_API_KEY* in your environment.
                </p>
              </div>
            ) : loading && !hasData ? (
              <div className="animate-pulse space-y-3">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="h-4 rounded-sm bg-surface-alt" />
                ))}
              </div>
            ) : !hasData ? (
              <div className="flex flex-col items-center py-8 text-text-muted">
                <Activity className="mb-3 h-10 w-10 opacity-50" />
                <p className="font-medium">No data yet</p>
                <p className="mt-1 text-center text-xs">
                  Browse a few vehicles and Signals attributes will appear here.
                </p>
              </div>
            ) : (
              <section>
                <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-text-secondary">
                  Live attributes
                </h4>
                <div className="space-y-2.5">
                  {rows.map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between gap-3">
                      <code className="truncate font-mono text-xs text-text-secondary">{key}</code>
                      <span className="truncate font-semibold text-ink">{fmtValue(value)}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}
            <p className="pt-2 text-center text-[10px] text-text-muted/70">
              This panel is visible to demo presenters only
            </p>
          </div>
        </div>
      )}

      {/* Floating button */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 left-6 z-[60] flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-ink text-text-inverse shadow-lg transition-all hover:scale-105"
        aria-label={open ? "Close Signals panel" : "Open Signals panel"}
      >
        {open ? <X className="h-5 w-5" /> : <Activity className="h-5 w-5" />}
      </button>
    </>
  )
}
