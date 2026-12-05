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
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addCollection("reports", (collectionApi) =>
    collectionApi.getFilteredByGlob("reports/*.md").sort((a, b) => b.date - a.date),
  );

  return {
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
