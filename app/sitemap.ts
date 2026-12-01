export const baseUrl = "https://gisellegarcia.link";

export default async function sitemap() {
  return [
    {
      url: baseUrl,
      lastModified: new Date().toISOString().split("T")[0],
      changeFrequency: "monthly" as const,
      priority: 1.0,
    },
  ];
}
