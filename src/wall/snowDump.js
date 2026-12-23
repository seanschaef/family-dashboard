// The daily snow dump: a person's first chore of the day buries most of the
// wall, and they have to shovel out. Once per person per day.

const LATE_MS = 3 * 60000 // ticks that reach the wall later than this don't count

// Who gets buried, given all chore_logs, the ones that just arrived, who has
// been buried already ({ date, keys }) and today's date. A log with nobody's
// name on it buries no one.
export function buriedBy(logs, fresh, done, today, now = Date.now()) {
  const already = done?.date === today ? done.keys : []
  const isNew = new Set(fresh.map((l) => l.id))
  const out = []
  fresh.forEach((l) => {
    const key = l.member_key
    if (!key || l.log_date !== today || already.includes(key) || out.includes(key)) return
    if (l.created_at && now - new Date(l.created_at).getTime() > LATE_MS) return
    // Not their first today if the wall knew of an earlier one.
    if (logs.some((o) => o.member_key === key && o.log_date === today && !isNew.has(o.id))) return
    out.push(key)
  })
  return out
}
