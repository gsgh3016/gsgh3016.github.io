// Markdown images are bundled by Astro. Literal MDX attributes and ordinary
// file links, however, would be resolved against the published article URL.
export function rehypePostAssets() {
  return (tree, file) => {
    function check(node) {
      const element = node.tagName ?? node.name;
      if (element === "pre" || element === "code") return;

      const attr = element === "a" ? "href" : "src";
      const literal = node.attributes?.find((item) => item.name === attr)?.value;
      const value = typeof literal === "object"
        ? literal?.data?.estree?.body[0]?.expression?.value
        : literal;
      const url = value ?? node.properties?.[attr];
      if (
        typeof url === "string" &&
        !(node.tagName === "img" && file.data.astro?.localImagePaths?.includes(decodeURI(url))) &&
        /^(?:\.{1,2}\/)*(?:images|audio|files)\//.test(url.trim())
      ) {
        file.fail(`첨부 파일은 import한 URL을 사용하세요: ${url}`, node);
      }

      node.children?.forEach(check);
    }
    check(tree);
  };
}
