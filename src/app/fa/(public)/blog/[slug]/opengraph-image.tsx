// ============================================================================
// File Path: src/app/fa/(public)/blog/[slug]/opengraph-image.tsx
// Why: A share card per Persian article, drawn by the reports' og-card.
// Env / Identity: Route handler rendered with next/og (Satori)
// ============================================================================

import { ImageResponse } from "next/og"
import { getPost } from "@/app/actions/posts"
import { formatPostDateFa, postLocale } from "@/lib/blog"
import { OG_SIZE, OgArticleCard, ogFonts } from "@/components/v3/reports/og-card"

export const size = OG_SIZE
export const contentType = "image/png"
export const alt = "یادداشتی از فرجاد"

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
    const post = await getPost((await params).slug)
    if (!post || postLocale(post) !== "fa" || post.status !== "PUBLISHED") {
        return new Response("Not found", { status: 404 })
    }
    return new ImageResponse(
        <OgArticleCard locale="fa" title={post.title} date={formatPostDateFa(post.publishedAt ?? post.createdAt)} />,
        { ...OG_SIZE, fonts: await ogFonts("fa") },
    )
}
