const DEFAULT_TITLE = "Sheriff Falana | MEVN Full-Stack Developer"
const DEFAULT_DESCRIPTION =
  "Sheriff Falana is a MEVN full-stack developer building scalable web applications with Vue.js, Node.js, Express, MongoDB, and modern frontend tooling."
const DEFAULT_IMAGE_PATH = "/project-images/sync-web.png"
const SITE_NAME = "Sheriff Portfolio"

const getSiteUrl = () => {
  const configuredUrl = import.meta.env.VITE_SITE_URL
  if (configuredUrl) {
    return configuredUrl.replace(/\/$/, "")
  }
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin
  }
  return ""
}

const upsertMetaTag = (selector, attributes) => {
  let tag = document.querySelector(selector)
  if (!tag) {
    tag = document.createElement("meta")
    document.head.appendChild(tag)
  }
  Object.entries(attributes).forEach(([key, value]) => {
    tag.setAttribute(key, value)
  })
}

const upsertLinkTag = (selector, attributes) => {
  let tag = document.querySelector(selector)
  if (!tag) {
    tag = document.createElement("link")
    document.head.appendChild(tag)
  }
  Object.entries(attributes).forEach(([key, value]) => {
    tag.setAttribute(key, value)
  })
}

const upsertStructuredData = (data) => {
  const selector = "script[data-seo='structured-data']"
  const existing = document.querySelector(selector)

  if (!data) {
    if (existing) {
      existing.remove()
    }
    return
  }

  const script = existing || document.createElement("script")
  script.type = "application/ld+json"
  script.setAttribute("data-seo", "structured-data")
  script.textContent = JSON.stringify(data)

  if (!existing) {
    document.head.appendChild(script)
  }
}

export const applyRouteSeo = (meta = {}) => {
  const siteUrl = getSiteUrl()
  const title = meta.title || DEFAULT_TITLE
  const description = meta.description || DEFAULT_DESCRIPTION
  const keywords = meta.keywords || "Sheriff Falana, MEVN developer, Vue.js developer, Node.js developer, portfolio"
  const routePath = meta.canonicalPath || "/"
  const canonicalUrl = siteUrl ? `${siteUrl}${routePath}` : routePath
  const imageUrl = meta.image || (siteUrl ? `${siteUrl}${DEFAULT_IMAGE_PATH}` : DEFAULT_IMAGE_PATH)

  document.title = title

  upsertMetaTag("meta[name='description']", { name: "description", content: description })
  upsertMetaTag("meta[name='keywords']", { name: "keywords", content: keywords })
  upsertMetaTag("meta[name='robots']", { name: "robots", content: "index, follow" })
  upsertMetaTag("meta[property='og:type']", { property: "og:type", content: "website" })
  upsertMetaTag("meta[property='og:site_name']", { property: "og:site_name", content: SITE_NAME })
  upsertMetaTag("meta[property='og:title']", { property: "og:title", content: title })
  upsertMetaTag("meta[property='og:description']", { property: "og:description", content: description })
  upsertMetaTag("meta[property='og:url']", { property: "og:url", content: canonicalUrl })
  upsertMetaTag("meta[property='og:image']", { property: "og:image", content: imageUrl })
  upsertMetaTag("meta[name='twitter:card']", { name: "twitter:card", content: "summary_large_image" })
  upsertMetaTag("meta[name='twitter:title']", { name: "twitter:title", content: title })
  upsertMetaTag("meta[name='twitter:description']", { name: "twitter:description", content: description })
  upsertMetaTag("meta[name='twitter:image']", { name: "twitter:image", content: imageUrl })
  upsertLinkTag("link[rel='canonical']", { rel: "canonical", href: canonicalUrl })

  upsertStructuredData(meta.structuredData)
}
