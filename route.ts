export function route(venues: number[], target: number): number[] {
  const seen = new Map<number, number>();

  for (let i = 0; i < venues.length; i++) {
    const shares = venues[i];
    const needed = target - shares;

    const matchIndex = seen.get(needed);
    if (matchIndex !== undefined) {
      return [matchIndex, i];
    }

    seen.set(shares, i);
  }

  return [];
}
