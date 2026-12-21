// ============================================================================
// File Path: src/app/fa/(public)/blog/[slug]/page.tsx
// Why: One article written in Persian. Drafts answer 404, and a slug that
//      belongs to an English post goes to /blog/[slug]: this path used to show
//      English posts, and those URLs are still in search indexes.
// Env / Identity: React Server Component
// ============================================================================

import { cache } from "react"
import type { Metadata } from "next"
import { notFound, permanentRedirect } from "next/navigation"
import { getPost } from "@/app/actions/posts"
import { postLocale, postPath } from "@/lib/blog"
import { SITE_URL, absoluteUrl, canonicalOnly } from "@/lib/seo"
import { BlogPost } from "@/components/v3/pages/blog-post"

interface PageProps {
    params: Promise<{ slug: string }>
}

const loadPost = cache(async (slug: string) => {
    const post = await getPost(slug)
    if (!post) notFound()
    if (postLocale(post) === "en") permanentRedirect(postPath(post))
    if (post.status !== "PUBLISHED") notFound()
    return post
})

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const post = await loadPost((await params).slug)
    const title = post.seoTitle || post.title
    const description = post.seoDescription || post.excerpt || undefined
    return {
        title: { absolute: `${title} | فرجاد` },
        description,
        alternates: canonicalOnly(postPath(post)),
        openGraph: {
            type: "article",
            url: absoluteUrl(postPath(post)),
            siteName: "Farjad",
            locale: "fa_IR",
            title,
            description,
            publishedTime: (post.publishedAt ?? post.createdAt).toISOString(),
            modifiedTime: post.updatedAt.toISOString(),
            authors: [`${SITE_URL}/fa/about`],
        },
        twitter: { card: "summary_large_image", title, description },
    }
}

export default async function PersianBlogPostPage({ params }: PageProps) {
    const post = await loadPost((await params).slug)
    const url = absoluteUrl(postPath(post))

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.seoDescription || post.excerpt || "",
        ...(post.coverImage ? { image: [post.coverImage] } : {}),
        datePublished: (post.publishedAt ?? post.createdAt).toISOString(),
        dateModified: post.updatedAt.toISOString(),
        url,
        inLanguage: "fa",
        author: { "@type": "Person", name: "فرجاد", url: `${SITE_URL}/fa/about` },
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
    }

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
            />
            <BlogPost post={post} locale="fa" />
        </>
    )
}
