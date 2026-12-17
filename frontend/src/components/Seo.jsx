import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://azzunique.com";
const DEFAULT_IMAGE = SITE_URL + "/images/og-image.jpg";

export default function Seo({
  title,
  description,
  image,
  canonicalPath,
  breadcrumb,
  noindex = false,
}) {
  const { pathname } = useLocation();

  const cleanPath = (canonicalPath || pathname)
    .toLowerCase()
    .replace(/\/+$/, "");

  const url = SITE_URL + (cleanPath || "/");

  return (
    <Helmet>
      <title>{title}</title>

      {description ? <meta name="description" content={description} /> : null}

      {noindex ? (
        <meta name="robots" content="noindex, follow" />
      ) : (
        <link rel="canonical" href={url} />
      )}

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Azzunique" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />

      {description ? (
        <meta property="og:description" content={description} />
      ) : null}

      <meta property="og:image" content={image || DEFAULT_IMAGE} />

      <meta name="twitter:card" content="summary_large_image" />

      {breadcrumb && (
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: SITE_URL + "/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: breadcrumb,
                item: url,
              },
            ],
          })}
        </script>
      )}
    </Helmet>
  );
}
