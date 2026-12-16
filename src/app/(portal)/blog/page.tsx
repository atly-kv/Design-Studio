import type { Metadata } from "next"
import { BlogHub } from "@/components/blog/blog-hub"

export const metadata: Metadata = { title: "Blog" }

export default function BlogPage() {
  return <BlogHub />
}
