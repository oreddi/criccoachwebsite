/* Device frames. Everything inside a frame is sized in em, so a screen scales cleanly with the frame.
   To use a real screenshot later, pass <img className="shot-img" src="..." alt="" /> as the child. */

export function IPhone({ children, label, width = 300, landscape = false, className }: {
  children: React.ReactNode; label: string; width?: number; landscape?: boolean; className?: string;
}) {
  return (
    <figure className={`iphone${landscape ? ' land' : ''}${className ? ' ' + className : ''}`} style={{ '--w': `${width}px` } as React.CSSProperties} role="img" aria-label={label}>
      <span className="island" aria-hidden="true" />
      <div className="iscreen">{children}</div>
    </figure>
  );
}

export function Browser({ children, label, url = 'CricCoach coach website' }: { children: React.ReactNode; label: string; url?: string }) {
  return (
    <figure className="browser" role="img" aria-label={label}>
      <div className="bbar" aria-hidden="true"><i /><i /><i /><span>{url}</span></div>
      <div className="bscreen">{children}</div>
    </figure>
  );
}

export function SampleTag({ className }: { className?: string }) {
  return <span className={className ? `sample-tag ${className}` : 'sample-tag'}>Sample</span>;
}
