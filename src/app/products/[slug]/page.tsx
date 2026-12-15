import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  PRODUCTS,
  getProductBySlug,
  getRelatedProducts,
} from "@/data/products";
import { SITE_CONFIG } from "@/lib/site";
import { ProductDetailClient } from "@/components/ProductDetailClient";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Formulation Not Found",
    };
  }

  const canonicalUrl = `${SITE_CONFIG.url}/products/${product.slug}`;

  return {
    title: `${product.name} — ${product.subtitle}`,
    description: product.shortDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      title: `${product.name} | Galderi`,
      description: product.shortDescription,
      siteName: SITE_CONFIG.name,
      images: [
        {
          url: product.images.primary,
          width: 900,
          height: 1200,
          alt: product.images.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | Galderi`,
      description: product.shortDescription,
      images: [product.images.primary],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product.slug, 3);
  const canonicalUrl = `${SITE_CONFIG.url}/products/${product.slug}`;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.editorialStory,
    image: [
      `${SITE_CONFIG.url}${product.images.primary}`,
      `${SITE_CONFIG.url}${product.images.secondary}`,
    ],
    sku: product.sizes[0].sku,
    brand: {
      "@type": "Brand",
      name: SITE_CONFIG.name,
    },
    category: product.category,
    offers: {
      "@type": "Offer",
      url: canonicalUrl,
      priceCurrency: SITE_CONFIG.currency,
      price: product.price,
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: SITE_CONFIG.legalName,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd),
        }}
      />
      <ProductDetailClient
        product={product}
        relatedProducts={relatedProducts}
      />
    </>
  );
}
