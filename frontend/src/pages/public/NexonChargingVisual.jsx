import { useEffect, useRef, useState } from 'react';
import { Logo } from '../../components/Logo';
import { StoryImage } from './storytelling/StoryImage';

export function NexonChargingVisual() {
  const overlay = useRef(null);
  const [paused, setPaused] = useState(false);
  // Server markup and the first browser render are identical; motion starts in an effect.
  const [visible, setVisible] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const updateHidden = () => setHidden(document.hidden);
    updateHidden();
    document.addEventListener('visibilitychange', updateHidden);
    let observer;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
      if (overlay.current) observer.observe(overlay.current);
    } else {
      setVisible(true);
    }
    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', updateHidden);
    };
  }, []);

  return (
    <div className="rx-nexon-charging-visual" data-flow-active={visible && !hidden && !paused}>
      <StoryImage asset="nexon" priority caption="Image: Tata Motors. RushX logo and charging animation added; not a RushX repair photograph." />
      <svg ref={overlay} className="rx-nexon-charging-overlay" viewBox="0 0 1020 555" width="1020" height="555" aria-hidden="true" focusable="false">
        {/* Photo-space geometry follows the cable; it is illustrative, not live telemetry. */}
        <path className="rx-nexon-charge-path" pathLength="1000" d="M935 239 C935 281 913 306 918 352 C920 372 928 386 910 390 C861 405 815 403 785 380 C757 355 748 306 731 271 L718 256" />
      </svg>
      <div className="rx-nexon-photo-brand" aria-hidden="true"><Logo /></div>
      <button className="rx-text-link rx-nexon-charge-control" type="button" onClick={() => setPaused(current => !current)}>
        {paused ? 'Play charging animation' : 'Pause charging animation'}
      </button>
    </div>
  );
}
