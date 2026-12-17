import { cn } from "cn"

export type NumberedItem = { title: string; body: string }

const sizes = {
  // Home "Services"
  lg: { row: "py-6 md:py-[30px]", title: "text-[26px] md:text-[32px]", body: "mt-2 leading-normal" },
  // How we work "What to expect"
  md: { row: "py-6 md:py-7", title: "text-[26px] md:text-[30px]", body: "mt-1.5 leading-[1.5]" },
} as const

/** Ruled, numbered list (01, 02…) with a mono number column, title and body. */
export function NumberedList({
  items,
  size = "lg",
  className,
}: {
  items: readonly NumberedItem[]
  size?: keyof typeof sizes
  className?: string
}) {
  const s = sizes[size]
  return (
    <ol className={cn("border-b border-line-grey", className)}>
      {items.map((item, i) => (
        <li
          key={item.title}
          className={cn("grid grid-cols-[48px_1fr] gap-5 border-t border-line-grey md:grid-cols-[72px_1fr]", s.row)}
        >
          <span className="label-mono pt-2 text-teal">{String(i + 1).padStart(2, "0")}</span>{" "}
          <div>
            <h3 className={cn("font-normal tracking-[-0.025em]", s.title)}>{item.title}</h3>{" "}
            <p className={cn("text-[17px] text-soft", s.body)}>{item.body}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
