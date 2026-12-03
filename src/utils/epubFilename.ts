export function epubFilename(filename: string): string {
  const name = filename.replace(/\.[^/.]+$/, '').replace(/[/:\u0000-\u001f]/g, '_').trim() || 'Doc2EPUB';
  return `${name}.epub`;
}
