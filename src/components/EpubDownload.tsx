import { useEffect, useState } from 'react';
import { epubFilename } from '../utils/epubFilename';

interface EpubDownloadProps {
  blob: Blob;
  filename: string;
  label: string;
  ariaLabel?: string;
  className: string;
}

export function EpubDownload({ blob, filename, label, ariaLabel, className }: EpubDownloadProps) {
  const [url, setUrl] = useState('');

  useEffect(() => {
    const nextUrl = URL.createObjectURL(blob);
    setUrl(nextUrl);
    return () => URL.revokeObjectURL(nextUrl);
  }, [blob]);

  return url ? <a href={url} download={epubFilename(filename)} aria-label={ariaLabel} className={className}>
    {label}
  </a> : null;
}
