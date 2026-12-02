import { Twinkles } from './Petals';

/** Fixed, layered background: ivory paper, soft glows, grain and stars. */
export default function Atmosphere({ warm }: { warm: boolean }) {
  return (
    <div className={`atmo ${warm ? 'is-warm' : ''}`} aria-hidden="true">
      <div className="atmo-layer atmo-base" />
      <div className="atmo-layer atmo-warm" />
      <div className="atmo-layer atmo-grain" />
      <div className="atmo-layer atmo-vignette" />
      <Twinkles count={9} seed={21} className="atmo-stars" />
    </div>
  );
}
