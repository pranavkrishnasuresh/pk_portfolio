import Link from "next/link"
import { getPublishedExplorations } from "@/lib/explorations"

export function ExplorationsList() {
  const essays = getPublishedExplorations()

  return (
    <ul>
      {essays.map((item, index) => {
        const href = `/essays/${item.slug}`
        const firstOfYear =
          index === 0 || essays[index - 1].year !== item.year

        return (
          <li key={item.slug} className="group">
            <Link href={href} prefetch className="block">
              <span
                className={`flex items-baseline py-2 ${
                  firstOfYear ? "" : "ml-10 sm:ml-14"
                }`}
              >
                {firstOfYear && (
                  <span className="mt-0.5 inline-block w-10 shrink-0 self-start text-xs tabular-nums text-[#666] sm:w-14">
                    {item.year}
                  </span>
                )}
                <span className="min-w-0 grow pr-3 text-sm leading-snug text-black">
                  <span className="rounded-xl px-1.5 py-0.5 transition-colors duration-200 ease-in-out group-hover:bg-neutral-200 group-active:bg-neutral-200">
                    {item.title}
                  </span>
                </span>
                <span className="mt-0.5 shrink-0 self-start text-xs tabular-nums text-[#666]">
                  {item.date}
                </span>
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
