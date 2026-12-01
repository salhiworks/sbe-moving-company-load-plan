import { useHref, useSite } from '../site/context';
import { image, text } from '../site/model';
import { BundledPicture, MediaPicture } from './Picture';
import { HOME_SIZES } from './LoadPlan';

/** "Up sticks. *We’ll carry the rest.*" → the asterisked words set apart. */
export function Headline({ text: value }: { text: string }) {
  const parts = value.split(/(\*[^*]+\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('*') && part.endsWith('*') && part.length > 2 ? <em key={i}>{part.slice(1, -1)}</em> : <span key={i}>{part}</span>,
      )}
    </>
  );
}

/**
 * The parcel label: From, To and the size of the home, written on a kraft
 * shipping label pinned to the photograph. A plain GET form to /quote/ — it
 * works without JavaScript; the request form picks the answers up from the
 * address. Areas and postcode districts only: no street address.
 */
function ParcelLabel() {
  const { data } = useSite();
  const href = useHref();
  const title = text(data.values, 'home.labelTitle') || 'Start with the label';
  const offersHomes = data.services.some((s) => s.slug === 'home-removals');
  return (
    <form className="parcel-label" action={href('/quote/')} method="get" aria-labelledby="parcel-title">
      <div className="parcel-head" aria-hidden="true">
        <span className="parcel-stencil">This way up</span>
        <span className="parcel-code">
          {Array.from({ length: 22 }, (_, i) => (
            <i key={i} style={{ width: `${[2, 1, 3, 1, 2, 1, 1, 3][i % 8]}px` }} />
          ))}
        </span>
      </div>
      <h2 id="parcel-title" className="parcel-title">
        {title}
      </h2>
      {offersHomes ? <input type="hidden" name="service" value="home-removals" /> : null}
      <div className="parcel-row">
        <label className="parcel-field">
          <span className="parcel-key">From</span>
          <input name="from" type="text" autoComplete="off" maxLength={60} placeholder="Area or district" />
        </label>
        <label className="parcel-field">
          <span className="parcel-key">To</span>
          <input name="to" type="text" autoComplete="off" maxLength={60} placeholder="Area or district" />
        </label>
      </div>
      <label className="parcel-field parcel-field--select">
        <span className="parcel-key">Home</span>
        <select name="size" defaultValue="">
          <option value="">Size of the home</option>
          {HOME_SIZES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
      </label>
      <div className="parcel-foot">
        <button type="submit" className="button button--accent">
          Start my quote
        </button>
        <p className="parcel-note">No street address needed.</p>
      </div>
    </form>
  );
}

export function Hero() {
  const { data } = useSite();
  const href = useHref();
  const v = data.values;
  const own = image(v, 'home.heroImage');
  const secondary = text(v, 'home.secondaryLabel');
  const secondaryLink = text(v, 'home.secondaryLink');
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-text">
        {text(v, 'home.eyebrow') ? <p className="eyebrow hero-eyebrow">{text(v, 'home.eyebrow')}</p> : null}
        <h1 id="hero-title" className="display hero-title">
          <Headline text={text(v, 'home.headline')} />
        </h1>
        {text(v, 'home.intro') ? <p className="hero-intro">{text(v, 'home.intro')}</p> : null}
        <div className="hero-actions">
          <a className="button button--accent button--large" href={href('/quote/')}>
            {text(v, 'home.primaryCta') || 'Get a moving quote'}
          </a>
          {secondary && secondaryLink ? (
            <a className="link-arrow" href={secondaryLink.startsWith('#') ? secondaryLink : href(secondaryLink)}>
              {secondary}
            </a>
          ) : null}
        </div>
        <ul className="hero-marks" aria-label="How every move is handled">
          <li>Surveyed first</li>
          <li>Wrapped in the room</li>
          <li>Labelled by room</li>
        </ul>
      </div>
      <div className="hero-figure">
        <div className="hero-photo">
          {own ? <MediaPicture image={own} sizes="(min-width: 64em) 520px, 100vw" priority /> : <BundledPicture id="hero" sizes="(min-width: 80em) 520px, (min-width: 64em) 40vw, 100vw" priority />}
          {!own ? <span className="hero-caption">Demonstration photograph</span> : null}
        </div>
        <ParcelLabel />
      </div>
    </section>
  );
}
