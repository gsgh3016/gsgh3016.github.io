// Run before Astro assigns heading ids and collects the table of contents.
export function rehypePostLayout() {
  return (tree, file) => {
    const headings = [];
    function visit(node) {
      const tag = node.tagName ?? node.name;
      if (tag === "pre" || tag === "code") return node;
      if (/^h[1-6]$/.test(tag)) headings.push(node);
      if (node.children) node.children = node.children.map(visit);
      if (tag === "table" || tag === "math") {
        const table = tag === "table";
        return {
          type: "element",
          tagName: table ? "div" : "span",
          properties: { className: [table ? "article-table" : "article-formula"] },
          children: [node],
        };
      }
      return node;
    }
    visit(tree);

    // The article title already occupies h1. Keep the relative order of
    // headings, including legacy articles that start at h3 or h4.
    const depth = (node) => Number((node.tagName ?? node.name)[1]);
    // Save Markdown levels before h5 and h6 can both become h6. Astro
    // collects headings from element nodes, excluding literal JSX.
    file.data.astro.frontmatter.tocDepths = headings
      .filter((node) => node.type === "element")
      .map(depth);
    const offset = 2 - Math.min(...headings.map(depth));
    for (const node of headings) {
      node[node.tagName ? "tagName" : "name"] = "h" + Math.min(6, depth(node) + offset);
    }
  };
}
