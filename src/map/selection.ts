export function clusterMembers<T extends { id: string }>(points: readonly T[], ids: readonly string[]) {
  if (ids.length < 2) return [];
  const byId = new Map(points.map((point) => [point.id, point]));
  const members = ids.map((id) => byId.get(id));
  return members.every((member) => member !== undefined) ? members : [];
}

export function missionMapCounts(
  catalog: readonly { id: string }[],
  linked: readonly { missionId?: string }[],
  visible: readonly { missionId?: string }[],
  done: readonly string[],
) {
  const ids = new Set(catalog.map(({ id }) => id));
  const located = new Set(linked.flatMap(({ missionId }) => missionId && ids.has(missionId) ? [missionId] : []));
  return {
    catalogued: ids.size,
    located: located.size,
    pending: ids.size - located.size,
    completed: new Set(done.filter((id) => ids.has(id))).size,
    visible: new Set(visible.flatMap(({ missionId }) => missionId && located.has(missionId) ? [missionId] : [])).size,
  };
}
