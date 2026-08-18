export function absolutizeSocialImages(documentValue: Document, origin: string): void {
  for (const meta of documentValue.querySelectorAll<HTMLMetaElement>("meta[data-absolute-social-image]")) {
    meta.content=new URL(meta.content,origin).href;
  }
}
