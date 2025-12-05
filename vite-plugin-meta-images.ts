export function metaImagesPlugin() {
  return {
    name: "vite-plugin-meta-images",
    transformIndexHtml(html) {
      return html;
    },
  };
}
