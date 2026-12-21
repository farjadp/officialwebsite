// ============================================================================
// File Path: src/app/fa/(public)/blog/page.tsx
// Why: The list of articles written in Persian (Post.locale = "fa"). The page
//      itself is the shared components/v3/pages/blog-index.tsx.
// Env / Identity: React Server Component
// ============================================================================

import type { Metadata } from "next"
import { localeAlternates } from "@/lib/seo"
import { BlogIndex } from "@/components/v3/pages/blog-index"

export const metadata: Metadata = {
    alternates: localeAlternates("/blog", "fa"),
    title: { absolute: "یادداشت‌ها | فرجاد" },
    description: "نوشته‌های فارسی فرجاد: تجربه‌ها، اشتباه‌ها و چیزهایی که یاد گرفته است.",
}

export const dynamic = "force-dynamic"

export default async function PersianBlogPage(props: { searchParams: Promise<{ [key: string]: string | undefined }> }) {
    return <BlogIndex searchParams={await props.searchParams} locale="fa" />
}
