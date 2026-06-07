/** Tiny classNames helper — joins truthy class strings (and flattens arrays). */
export function cn(...args) {
  return args
    .flat(Infinity)
    .filter(Boolean)
    .join(" ")
}
