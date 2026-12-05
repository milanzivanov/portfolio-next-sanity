import { PROJECT_QUERYResult } from "@/sanity/types";
import dayjs from "dayjs";

type PublishedAtProps = {
  publishedAt: NonNullable<PROJECT_QUERYResult>["publishedAt"];
};

export function PublishedAt({ publishedAt }: PublishedAtProps) {
  return publishedAt ? (
    <p className="label-mono text-black/65 dark:text-white/65">
      {dayjs(publishedAt).format("D MMMM YYYY")}
    </p>
  ) : null;
}
