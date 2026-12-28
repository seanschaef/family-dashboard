import { useCallback, useEffect, useRef, useState } from 'react'
import { supabase, isSupabaseConfigured } from './supabase.js'
import { readCache, writeCache, isOutage, reportDb } from './offlineCache.js'

// Generic family-scoped table hook. RLS already limits rows to the signed-in
// user's family. When Supabase is not configured (public demo / local dev
// without keys), it returns the provided sample array unchanged.
//
// Keeping every screen current, three ways (live updates alone proved
// unreliable on the always-on wall: when they stopped, a tick saved but the
// screen never changed):
//   1. this screen's own writes (insertRow / updateRow / deleteRow /
//      deleteWhere) reload that table straight away;
//   2. live database updates, one shared channel per table (not one per
//      hook), so other phones' changes arrive within a second or two;
//   3. a fallback re-check every 30 seconds and whenever the screen wakes or
//      comes back online.

const listeners = new Map() // table -> Set(reload fn)
const channels = new Map() // table -> realtime channel
const POLL_MS = 30 * 1000

// Only share identical reads in this dispatch. A later write / live event
// always gets a fresh request, even if a previous read is still pending.
function notify(table, stamp) {
  const batch = new Map()
  for (const fn of listeners.get(table) || []) fn(batch, stamp)
}

// Check every 30s even when Realtime silently stalls. An unavailable RPC,
// unknown table or failed read always falls back to fetching full rows.
async function poll() {
  if (!listeners.size || document.visibilityState !== 'visible') return
  let stamps
  try {
    const { data, error } = await supabase.rpc('dashboard_versions_v1')
    if (!error) stamps = data
  } catch {
    // Old databases and offline clients still use the normal refresh.
  }
  listeners.forEach((_, table) => notify(table, stamps?.[table]))
}

function subscribe(table, fn) {
  if (!listeners.has(table)) listeners.set(table, new Set())
  listeners.get(table).add(fn)
  if (!channels.has(table)) {
    const ch = supabase
      .channel(`rt-${table}`)
      .on('postgres_changes', { event: '*', schema: 'public', table }, () => notify(table))
      .subscribe()
    channels.set(table, ch)
  }
  return () => {
    const set = listeners.get(table)
    set?.delete(fn)
    if (set && !set.size) {
      listeners.delete(table)
      const ch = channels.get(table)
      channels.delete(table)
      if (ch) supabase.removeChannel(ch)
    }
  }
}

// Wake-ups and reconnects: reload everything that's on screen.
if (typeof window !== 'undefined') {
  const all = () => listeners.forEach((_, t) => notify(t))
  window.addEventListener('online', all)
  document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && all())
  setInterval(poll, POLL_MS)
}

export function useFamilyTable(table, { select = '*', order, sample = [] } = {}) {
  const orderCol = order?.column
  const orderAsc = order?.ascending ?? true
  const cacheKey = `${table}|${select}|${orderCol || ''}|${orderAsc}`
  const [rows, setRows] = useState(() => (isSupabaseConfigured ? readCache(cacheKey) ?? [] : sample))
  const [loading, setLoading] = useState(isSupabaseConfigured)

  // Stamps belong to a successful read of this exact query, never to a
  // saved offline copy. Discard older responses after a newer reload.
  const version = useRef(null)
  const sequence = useRef(0)
  const refresh = useCallback(async (batch, stamp) => {
    if (!isSupabaseConfigured) return
    if (typeof stamp === 'string' && stamp && stamp === version.current) return
    version.current = null
    const request = ++sequence.current
    if (!batch.has(cacheKey)) {
      let q = supabase.from(table).select(select)
      if (orderCol) q = q.order(orderCol, { ascending: orderAsc })
      // PostgREST builders are thenables: resolve once per batch.
      batch.set(cacheKey, Promise.resolve(q))
    }
    let res
    try {
      res = await batch.get(cacheKey)
    } catch (error) {
      res = { error, status: 0 }
    }
    if (request !== sequence.current) return
    if (!res.error) {
      version.current = stamp ?? null
      setRows(res.data ?? [])
      writeCache(cacheKey, res.data ?? [])
      reportDb(true)
    } else if (isOutage(res)) reportDb(false)
    setLoading(false)
  }, [table, select, orderCol, orderAsc, cacheKey])
  const load = useCallback(() => refresh(new Map()), [refresh])

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false)
      return undefined
    }
    load()
    const unsubscribe = subscribe(table, refresh)
    return () => {
      sequence.current++
      version.current = null
      unsubscribe()
    }
  }, [table, load, refresh])

  return { rows, loading, reload: load }
}

export async function insertRow(table, values) {
  const { data, error } = await supabase.from(table).insert(values).select().single()
  notify(table) // refresh even on a duplicate, so the screen catches up
  if (error) throw error
  return data
}
export async function updateRow(table, id, values) {
  const { error } = await supabase.from(table).update(values).eq('id', id)
  notify(table)
  if (error) throw error
}
export async function deleteRow(table, id) {
  const { error } = await supabase.from(table).delete().eq('id', id)
  notify(table)
  if (error) throw error
}
export async function deleteWhere(table, match) {
  const { error } = await supabase.from(table).delete().match(match)
  notify(table)
  if (error) throw error
}

// Edmonton "today" as a YYYY-MM-DD string (matches the DB date defaults).
export function todayISO() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Edmonton' }).format(new Date())
}
