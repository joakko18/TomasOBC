export default function sitemap() {
  const base = "https://www.obctomas.com";
  return ["", "/about", "/services", "/coverage", "/insights", "/contact"].map((p) => ({
    url: base + p,
    lastModified: new Date(),
  }));
}