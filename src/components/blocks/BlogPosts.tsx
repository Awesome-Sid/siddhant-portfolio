"use client";

import { motion } from "framer-motion";
import { Calendar, Clock } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { asset } from "@/lib/config";
import { blogPosts } from "@/data/blog";
import { springPresets, useReducedMotion } from "@/lib/animations";

interface BlogPostsProps {
  limit?: number;
}

export default function BlogPosts({ limit = 5 }: BlogPostsProps) {
  const displayed = blogPosts.slice(0, limit);
  const reduced = useReducedMotion();

  return (
    <section className="space-y-6">
      <div className="space-y-0">
        <h2 className="text-5xl font-extrabold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          TECHNICAL
        </h2>
        <h2 className="text-5xl font-extrabold tracking-tight text-muted-foreground sm:text-6xl lg:text-7xl">
          WRITING
        </h2>
      </div>

      <div className="space-y-4">
        {displayed.map((post, index) => (
          <motion.article
            key={post.id}
            initial={reduced ? {} : { opacity: 0, y: 16 }}
            whileInView={reduced ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ ...springPresets.gentle, delay: index * 0.05 }}
            whileHover={reduced ? {} : { y: -3, scale: 1.005 }}
            className={cn(
              "group flex flex-col gap-4 overflow-hidden rounded-xl bg-card ring-1 ring-foreground/5 transition-all sm:flex-row",
              "hover:bg-muted hover:ring-foreground/10",
            )}
          >
            <div className="relative h-44 w-full shrink-0 overflow-hidden sm:h-auto sm:w-44">
              <motion.div
                className="relative h-full w-full"
                whileHover={reduced ? {} : { scale: 1.05 }}
                transition={springPresets.slow}
              >
                <Image
                  src={asset(post.image)}
                  alt={post.title}
                  fill
                  className="object-cover"
                />
              </motion.div>
            </div>

            <div className="flex flex-1 flex-col justify-center gap-2 px-4 pb-4 pt-0 sm:px-0 sm:py-4 sm:pr-4">
              <h3 className="text-sm font-bold leading-snug text-foreground sm:text-base">
                {post.title}
              </h3>
              <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {post.excerpt}
              </p>
              <div className="flex items-center gap-4 text-xs text-muted-foreground/70">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="size-3" />
                  {post.date}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="size-3" />
                  {post.readTime}
                </span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
