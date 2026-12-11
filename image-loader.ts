export default function imageLoader({ src }: { src: string; width?: number; quality?: number }) {
  const encodedSrc = src.replace(/ /g, "%20");
  if (encodedSrc.startsWith("http://") || encodedSrc.startsWith("https://")) {
    return encodedSrc;
  }
  return encodedSrc.startsWith("/") ? encodedSrc : `/${encodedSrc}`;
}

