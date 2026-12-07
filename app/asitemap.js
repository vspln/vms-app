export default function sitemap() {
  const baseUrl = "https://www.velocis.in";

  const routes = [
    "",
    "/about",
    "/what-we-do",
    "/digital-platforms",
    "/ai-data",
    "/solutions",
    "/solutions/enterprise-it",
    "/solutions/cloud-devops",
    "/solutions/cybersecurity",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
