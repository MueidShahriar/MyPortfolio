export const thumbFor = (path) => /^\/(designs|certificates)\/[^/]+\.(png|jpe?g|webp)$/i.test(path || "") ? path.replace(/^\/(designs|certificates)\/([^/]+)\.\w+$/, "/$1/thumbs/$2.webp") : path;
