/** 恢复会话归属。保留宿主已登记的位置，归属冲突时不猜测、不改名单。 */
export function restoreMembership(workspaces, { sessionId, workspaceId, order }) {
  const target = workspaceId ? workspaces[workspaceId] : null
  let listed = false
  for (const ws of Object.values(workspaces)) {
    if (!Array.isArray(ws.sessionIds)) continue
    const at = ws.sessionIds.indexOf(sessionId)
    if (at < 0) continue
    if (ws !== target || ws.sessionIds.includes(sessionId, at + 1)) return false
    listed = true
  }
  if (target && !listed) {
    if (!Array.isArray(target.sessionIds)) target.sessionIds = []
    target.sessionIds.splice(order >= 0 ? order : target.sessionIds.length, 0, sessionId)
  }
  return true
}
