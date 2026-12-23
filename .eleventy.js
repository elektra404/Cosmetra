const path = require("node:path");

module.exports = function (eleventyConfig) {
  eleventyConfig.addFilter("htmlDateString", (date) => new Date(date).toISOString().slice(0, 10));
  eleventyConfig.addFilter("isoDate", (date) => new Date(date).toISOString());
  eleventyConfig.addFilter("utcTime", (date) => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "UTC" }).format(new Date(date)) + " UTC");
  eleventyConfig.addFilter("reportsGeoJson", (reports) => JSON.stringify({
    type: "FeatureCollection",
    features: reports.map((report) => ({
      type: "Feature",
      geometry: { type: "Point", coordinates: [Number(report.data.longitude), Number(report.data.latitude)] },
      properties: { title: report.data.title, url: report.url },
    })),
  }));
  eleventyConfig.addFilter("readableDate", (date) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(date)));
  eleventyConfig.addFilter("relativeAssetUrl", (assetUrl, pageUrl) => {
    if (typeof assetUrl !== "string" || !assetUrl.startsWith("/") || assetUrl.startsWith("//")) {
      return assetUrl;
    }

    return path.posix.relative(pageUrl, assetUrl);
  });
  eleventyConfig.addFilter("youtubeEmbedUrl", (value) => {
    let url;
    try {
      url = new URL(value);
    } catch {
      throw new Error("youtubeUrl must be a valid YouTube video URL.");
    }

    const hostname = url.hostname.toLowerCase();
    const allowedHosts = ["youtube.com", "www.youtube.com", "m.youtube.com", "youtu.be"];
    if (url.protocol !== "https:" || !allowedHosts.includes(hostname) || url.username || url.password) {
      throw new Error("youtubeUrl must use a supported HTTPS YouTube URL.");
    }

    let videoId;
    if (hostname === "youtu.be") {
      videoId = url.pathname.split("/").filter(Boolean)[0];
    } else if (url.pathname === "/watch") {
      videoId = url.searchParams.get("v");
    } else {
      videoId = url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)\/?$/)?.[1];
    }

    if (!videoId || !/^[\w-]{11}$/.test(videoId)) {
      throw new Error("youtubeUrl must identify a valid YouTube video.");
    }

    return `https://www.youtube-nocookie.com/embed/${videoId}`;
  });
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy("images");
  eleventyConfig.addCollection("reports", (collectionApi) =>
    collectionApi.getFilteredByGlob("reports/*.md").sort((a, b) => b.date - a.date),
  );

  return {
  pathPrefix: "/Cosmetra/",
  dir: {
    input: ".",
    includes: "_includes",
    output: "_site",
  },
    templateFormats: ["html", "njk", "md"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
};