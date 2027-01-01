import { useEffect, useRef, useState } from 'react';
import { Logo } from '../../components/Logo';
import { StoryImage, storyAssets } from './storytelling/StoryImage';

// Coordinates are in the original image space, shared by all responsive sizes.
const scenes = {
  nexon: {
    caption: "Image: Tata Motors. RushX logo and charging animation added; not a RushX repair photograph.",
    cable: "M935 239 C935 281 913 306 918 352 C920 372 928 386 910 390 C861 405 815 403 785 380 C757 355 748 306 731 271 L718 256",
  },
  tiago: {
    caption: "Tiago EV with an illustrative charging animation. Equipment may vary.",
    cable: "M901 228 C900 272 903 300 902 314 C902 340 969 389 949 396 C927 404 892 409 862 407 C837 406 836 379 832 352 C826 307 835 248 792 252",
    led: [908, 198],
  },
  punch: {
    caption: "AI illustration of a Punch EV charging at home. Equipment may vary.",
    cable: "M1503 376 C1503 507 1513 663 1489 720 C1445 821 1208 859 1010 874 C861 885 745 888 686 840 C625 790 598 634 614 541",
    led: [1500, 326],
  },
  windsor: {
    caption: "AI illustration of a Windsor EV and wall charger. The animated light is illustrative.",
    cable: "M1547 435 C1547 545 1550 664 1544 710 C1539 810 1394 865 1243 869 C1126 873 1091 815 1066 743 C1044 675 1039 586 1001 525",
    led: [1546, 329],
  },
};

export function ChargingVisual({ asset = 'nexon' }) {
  const { width, height } = storyAssets[asset];
  const { caption, cable, led } = scenes[asset];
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
      <StoryImage asset={asset} priority caption={caption} />
      <svg ref={overlay} className="rx-nexon-charging-overlay" viewBox={`0 0 ${width} ${height}`}
        width={width} height={height} aria-hidden="true" focusable="false">
        {led ? <>
          <path className="rx-wire" pathLength="1000" d={cable} />
          <path className="rx-wire rx-wire-core" pathLength="1000" d={cable} />
          <g transform={`translate(${led[0]} ${led[1]}) scale(${width / 1691})`}>
            <rect className="rx-charge-led" x="-8" y="-3" width="16" height="6" rx="3" />
          </g>
        </> : <path className="rx-nexon-charge-path" pathLength="1000" d={cable} />}
      </svg>
      <div className="rx-nexon-photo-brand" aria-hidden="true"><Logo /></div>
      <button className="rx-text-link rx-nexon-charge-control" type="button" onClick={() => setPaused(current => !current)}>
        {paused ? 'Play charging animation' : 'Pause charging animation'}
      </button>
    </div>
  );
}
