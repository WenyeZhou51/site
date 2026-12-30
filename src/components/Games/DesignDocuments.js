import React, { useState } from 'react';
import './DesignDocuments.css';

export default function DesignDocuments({ files }) {
  const [zoomed, setZoomed] = useState(false);

  return (
    <section className="game-files-section design-documents">
      <h3 className="game-subtitle">Design Documentation</h3>
      <div className="document-toolbar">
        <span>{files.pages.length} pages</span>
        <button type="button" onClick={() => setZoomed(!zoomed)}>{zoomed ? 'Fit width' : 'Zoom in'}</button>
      </div>
      <div className={'protected-pdf-viewer shell-document-preview design-pages' + (zoomed ? ' enlarged' : '')}
        role="region" aria-label="Design documentation preview" tabIndex={0}>
        {files.pages.map(({ src, caption }, index) => (
          <img key={src} src={src} alt={'Page ' + (index + 1) + ': ' + caption}
            width="1469" height="1900" loading="lazy" />
        ))}
      </div>
      <div className="rules-actions">
        <a className="btn-game" href={files.pdf} target="_blank" rel="noopener noreferrer">View Design Document (PDF)</a>
        <a className="btn-game" href={files.pdf} download>Download PDF</a>
      </div>
    </section>
  );
}
