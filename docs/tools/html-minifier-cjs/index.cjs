// Docusaurus and html-webpack-plugin require a CommonJS entry point.
exports.minify = async (html, options) => {
  const { minify } = await import("html-minifier");
  const { sortClassName, removeScriptTypeAttributes, removeStyleLinkTypeAttributes, ...current } = options;
  return minify(html, { sortClassNames: sortClassName, ...current });
};
