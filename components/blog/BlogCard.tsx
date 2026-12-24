import Link from "next/link";
import Image from "next/image";
import { TagBadge } from "./TagBadge";
import type { BlogPost } from "@/types/blog";

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-background transition-colors hover:border-accent/60"
    >
      {post.image && (
        <div className="relative aspect-[16/9] overflow-hidden border-b border-border">
          <Image
            src={post.image}
            alt=""
            fill
            className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
            sizes="(min-width: 1200px) 365px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap gap-1.5 mb-3">
          {post.tags.slice(0, 3).map((tag) => (
            <TagBadge key={tag} tag={tag} linked={false} />
          ))}
        </div>

        <h2 className="mb-2 text-lg font-semibold leading-snug tracking-tight transition-colors group-hover:text-accent">
          {post.title}
        </h2>

        <p className="text-sm text-muted leading-relaxed mb-5 line-clamp-3">
          {post.description}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-border pt-4 text-xs text-muted font-mono">
          <span>{formattedDate}</span>
          <span>{post.readingTime}</span>
        </div>
      </div>
    </Link>
  );
}
