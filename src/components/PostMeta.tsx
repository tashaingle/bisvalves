import { formatDate } from "@/lib/posts";

export function PostMeta({ tag, date, minutes }: { tag: string; date: string; minutes: number }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-night/55">
      <span className="label">{tag}</span>
      <span aria-hidden>·</span>
      <time dateTime={date}>{formatDate(date)}</time>
      <span aria-hidden>·</span>
      <span>{minutes} min read</span>
    </p>
  );
}
