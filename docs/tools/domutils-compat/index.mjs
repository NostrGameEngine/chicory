// Cheerio and css-select still expect the node predicates removed in domutils 4.
export * from "domutils-current";
export { isTag, isCDATA, isText, isComment, isDocument, hasChildren } from "domhandler";
