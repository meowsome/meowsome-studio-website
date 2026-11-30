module.exports = async function (eleventyConfig) {
    const Image = await import("@11ty/eleventy-img").then(mod => mod.default || mod);

    eleventyConfig.addPassthroughCopy('assets');
    eleventyConfig.addCollection("projects", function (collection) {
        // Turn all markdown files in projects folder into an object to access in front end, and sort it by date
        return collection.getFilteredByGlob("projects/*.md").sort(function(a, b) {
            return new Date(b.data.dates.updated).getTime() - new Date(a.data.dates.updated).getTime();
        });
    });
    eleventyConfig.setLiquidOptions({
		dynamicPartials: false,
		strictFilters: false
	});
    eleventyConfig.addShortcode("imageUrl", async function (src, alt) {
        // Cache all remote images to be served under local directories when using imageUrl shortcode 

        if (src) {
            let metadata = await Image(src, {
                formats: ["png"],
                returnType: "json",
                cacheOptions: {
                    duration: "30d",
                    directory: ".cache"
                },
                outputDir: "./_site/img/",
                urlPath: "/img/"
            });

            let data = metadata.png[metadata.png.length - 1];
            return data.url;
        }
	});
}