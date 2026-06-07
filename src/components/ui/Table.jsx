import { cn } from "../../lib/cn.js"

export function Table({ className, children }) {
  return (
    <div className="w-full overflow-x-auto">
      <table className={cn("w-full border-collapse text-sm", className)}>
        {children}
      </table>
    </div>
  )
}

export function Th({ className, children, ...props }) {
  return (
    <th
      className={cn(
        "whitespace-nowrap border-b border-border px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-text-3",
        className,
      )}
      {...props}
    >
      {children}
    </th>
  )
}

export function Td({ className, children, ...props }) {
  return (
    <td
      className={cn("border-b border-border px-4 py-3 align-middle", className)}
      {...props}
    >
      {children}
    </td>
  )
}

export function Tr({ className, children, ...props }) {
  return (
    <tr className={cn("transition hover:bg-bg-2", className)} {...props}>
      {children}
    </tr>
  )
}
