import { useEffect, useState } from 'react';

export default function AuroraBackground() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mobile =
      window.matchMedia('(max-width: 900px)').matches ||
      window.matchMedia('(pointer: coarse)').matches;
    setEnabled(!mobile);
  }, []);

  if (!enabled) return null;

  return (
    <div className="aurora" aria-hidden="true">
      <div className="aurora__blob aurora__blob--1" />
      <div className="aurora__blob aurora__blob--2" />
      <div className="aurora__blob aurora__blob--3" />
      <div className="aurora__grid" />
      <div className="aurora__vignette" />
      <div className="aurora__noise" />
    </div>
  );
}
