function toggleItem<T>(arr: T[], item: T): T[] {
  return arr.includes(item) ? arr.filter((t) => t !== item) : [...arr, item];
}

export { toggleItem };
