import { blogPosts } from "@/lib/blog";
import { absoluteSiteUrl, serializeJsonLd } from "@/lib/seo";

export function BlogArticleStructuredData({ slug }: { slug: string }) {
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) throw new Error(`Unknown blog post slug: ${slug}`);

  const url = absoluteSiteUrl(`/blog/${post.slug}`);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Organization", name: "Celo-HaiTi" },
    publisher: {
      "@type": "Organization",
      name: "Celo-HaiTi",
      alternateName: "CeloHT",
      url: absoluteSiteUrl("/"),
      logo: {
        "@type": "ImageObject",
        url: absoluteSiteUrl("/celoht-logo.png", false),
      },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
    />
  );
}
