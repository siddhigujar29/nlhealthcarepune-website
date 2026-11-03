export default function imageLoader({ src }: { src: string; width?: number; quality?: number }) {
  const basePath = "/nlhealthcarepune";
  if (src.startsWith(basePath)) {
    return src;
  }
  if (src.startsWith("http://") || src.startsWith("https://")) {
    return src;
  }
  return `${basePath}${src.startsWith("/") ? "" : "/"}${src}`;
}

