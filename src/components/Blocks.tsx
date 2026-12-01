import { useState, type ReactNode } from 'react';
import { currencyExponent, formatMoney, type Business, type ProjectImage, type ProjectSummary, type Service } from '@profitstudio/service-business-engine';
import { useHref, useMounted, useSite } from '../site/context';
import { coverImage, imagePairs, list, monthLabel, paragraphs, serviceCode, text } from '../site/model';
import type { PhotoId } from '../site/photos.generated';
import { BundledPicture, MediaPicture } from './Picture';

/** The bundled photograph for each of the six default services (used until the owner uploads one). */
export const SERVICE_PHOTOS: Record<string, PhotoId> = {
  'home-removals': 'van',
  'small-moves': 'attic',
  'packing-service': 'wrapping',
  storage: 'storage',
  'office-moves': 'labels',
  'specialist-items': 'piano',
};

export function ServiceImage({ service, sizes, priority, className }: { service: Service; sizes: string; priority?: boolean; className?: string }) {
  if (service.image) return <MediaPicture image={service.image} sizes={sizes} priority={priority} className={className} />;
  const bundled = SERVICE_PHOTOS[service.slug];
  return bundled ? <BundledPicture id={bundled} sizes={sizes} priority={priority} className={className} /> : <div className={`${className ?? ''} picture-blank`} aria-hidden="true" />;
}

/** "From £450", or null without a price or a currency. */
export function priceOf(service: Service, business: Business): string | null {
  if (service.startingPriceMinor === null || !business.currency) return null;
  const major = service.startingPriceMinor / 10 ** currencyExponent(business.currency);
  // A whole amount reads as "£450", not "£450.00"; anything else as the engine formats it.
  const label = Number.isInteger(major)
    ? new Intl.NumberFormat(business.locale || 'en-GB', { style: 'currency', currency: business.currency, maximumFractionDigits: 0 }).format(major)
    : formatMoney(service.startingPriceMinor, business.currency, business.locale);
  return `From ${label}`;
}

/** A box label: the stencilled word and "box 2 of 6". */
export function BoxLabel({ slug, index, total }: { slug: string; index: number; total: number }) {
  return (
    <span className="box-label" aria-hidden="true">
      <span className="box-label-word">{serviceCode(slug)}</span>
      <span className="box-label-count">
        {index + 1} / {total}
      </span>
    </span>
  );
}

/** A service as a taped box in the stack: tape across the lid, a label, the photograph inside. */
function ServiceBox({ service, headingLevel, index, total }: { service: Service; headingLevel: 2 | 3; index: number; total: number }) {
  const { data } = useSite();
  const href = useHref();
  const price = priceOf(service, data.business);
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <li className={`service-box service-box--${(index % 6) + 1}`}>
      <a href={href(`/services/${service.slug}/`)} className="service-box-link">
        <span className="service-box-tape" aria-hidden="true" />
        <ServiceImage service={service} sizes="(min-width: 75em) 380px, (min-width: 48em) 45vw, 100vw" className="service-box-image" />
        <span className="service-box-body">
          <BoxLabel slug={service.slug} index={index} total={total} />
          <Heading className="service-box-name">{service.name}</Heading>
          {service.summary ? <span className="service-box-summary">{service.summary}</span> : null}
          <span className="service-box-price">{price ?? service.priceNote ?? 'Ask for a quotation'}</span>
        </span>
      </a>
    </li>
  );
}

export function ServiceIndex({ services, headingLevel = 3 }: { services: Service[]; headingLevel?: 2 | 3 }) {
  if (!services.length) return <p className="empty">Services will appear here once they are published.</p>;
  return (
    <ul className={`box-stack box-stack--${Math.min(services.length, 6)}`}>
      {services.map((s, i) => (
        <ServiceBox key={s.slug} service={s} headingLevel={headingLevel} index={i} total={services.length} />
      ))}
    </ul>
  );
}

export function ProjectMeta({ project }: { project: ProjectSummary }) {
  const { data } = useSite();
  const month = monthLabel(project.completedMonth, data.business.locale);
  const parts = [project.place, month].filter(Boolean);
  return parts.length ? <p className="meta">{parts.join(' · ')}</p> : null;
}

export function ProjectTile({ project, sizes, large = false, headingLevel = 3 }: { project: ProjectSummary; sizes: string; large?: boolean; headingLevel?: 2 | 3 }) {
  const { data } = useSite();
  const href = useHref();
  const cover = coverImage(project);
  const hasPair = imagePairs(project.images).pairs.length > 0;
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <article className={`project-tile${large ? ' project-tile--large' : ''}`}>
      <a href={href(`/projects/${project.slug}/`)} className="project-tile-link">
        <div className="project-tile-image">
          {cover ? <MediaPicture image={cover} sizes={sizes} alt="" /> : <div className="picture-blank" aria-hidden="true" />}
          <span className="project-tile-tags" aria-hidden="true">
            {hasPair ? <span className="tag">Before / after</span> : null}
            {data.mode !== 'live' ? <span className="tag tag--quiet">Demonstration</span> : null}
          </span>
        </div>
        <Heading className="project-tile-title">{project.title}</Heading>
      </a>
      <ProjectMeta project={project} />
      {project.services.length ? <p className="project-tile-services">{project.services.map((s) => s.name).join(', ')}</p> : null}
    </article>
  );
}

/**
 * Before and after, side by side as built. Once the page is interactive it
 * becomes one frame with a slider (a native range input: keyboard and
 * screen reader friendly).
 */
export function BeforeAfter({ before, after, sizes }: { before: ProjectImage; after: ProjectImage; sizes: string }) {
  const mounted = useMounted();
  const [split, setSplit] = useState(50);
  if (!mounted) {
    return (
      <div className="before-after before-after--static">
        <figure>
          <MediaPicture image={before} sizes={sizes} />
          <figcaption>Before</figcaption>
        </figure>
        <figure>
          <MediaPicture image={after} sizes={sizes} />
          <figcaption>After</figcaption>
        </figure>
      </div>
    );
  }
  return (
    <figure className="before-after before-after--slider" style={{ ['--split' as string]: `${split}%` }}>
      <div className="before-after-frame">
        <MediaPicture image={after} sizes={sizes} className="before-after-after" />
        <MediaPicture image={before} sizes={sizes} className="before-after-before" />
        <span className="before-after-label before-after-label--before" aria-hidden="true">
          Before
        </span>
        <span className="before-after-label before-after-label--after" aria-hidden="true">
          After
        </span>
        <span className="before-after-handle" aria-hidden="true" />
      </div>
      <label className="before-after-control">
        <span className="visually-hidden">Compare before and after: percentage of the before photo shown</span>
        <input type="range" min={0} max={100} step={1} value={split} onChange={(e) => setSplit(Number(e.target.value))} aria-valuetext={`${split}% before, ${100 - split}% after`} />
      </label>
      <figcaption className="visually-hidden">
        Before: {before.alt}. After: {after.alt}.
      </figcaption>
    </figure>
  );
}

/** The process as a roll of parcel tape: each step a printed stretch of it. */
export function Process() {
  const { data } = useSite();
  const steps = list<{ title?: string; body?: string }>(data.values, 'process.steps').filter((s) => (s.title ?? '').trim());
  if (!steps.length) return null;
  return (
    <section className="section process" aria-labelledby="process-title">
      <div className="section-head">
        <p className="stencil section-kicker">How it works</p>
        <h2 id="process-title" className="section-title">
          {text(data.values, 'process.title') || 'From a request to the last box'}
        </h2>
      </div>
      <ol className="process-steps">
        {steps.map((s, i) => (
          <li key={i} className="process-step">
            <span className="process-number" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3>{s.title}</h3>
            {s.body ? <p>{s.body}</p> : null}
          </li>
        ))}
      </ol>
    </section>
  );
}

/** What the business will never ask: the honest counterpart of the request form. */
export function NeverAsk({ compact = false }: { compact?: boolean }) {
  const { data } = useSite();
  const items = list<{ text?: string }>(data.values, 'home.privacyItems').filter((i) => (i.text ?? '').trim());
  if (!items.length) return null;
  const Heading = compact ? 'h2' : 'h2';
  return (
    <section className={`never-ask${compact ? ' never-ask--compact' : ''}`} aria-labelledby={compact ? 'never-ask-aside' : 'never-ask-title'}>
      <Heading id={compact ? 'never-ask-aside' : 'never-ask-title'} className={compact ? 'aside-title' : 'display never-ask-title'}>
        {text(data.values, 'home.privacyTitle') || 'What we will never ask you'}
      </Heading>
      <ul className="never-ask-list">
        {items.map((i, n) => (
          <li key={n}>{i.text}</li>
        ))}
      </ul>
    </section>
  );
}

export function Faq({ headingId = 'faq-title' }: { headingId?: string }) {
  const { data } = useSite();
  const items = list<{ question?: string; answer?: string }>(data.values, 'faq.items').filter((q) => (q.question ?? '').trim());
  if (!items.length) return null;
  return (
    <section className="section faq" aria-labelledby={headingId}>
      <div className="section-head">
        <h2 id={headingId} className="section-title">
          {text(data.values, 'faq.title') || 'Questions'}
        </h2>
      </div>
      <div className="faq-list">
        {items.map((q, i) => (
          <details key={i} className="faq-item">
            <summary>{q.question}</summary>
            {paragraphs(q.answer ?? '').map((p, j) => (
              <p key={j}>{p}</p>
            ))}
          </details>
        ))}
      </div>
    </section>
  );
}

export function ClosingBand({ title, body, service }: { title?: string; body?: string; service?: string }) {
  const { data } = useSite();
  const href = useHref();
  const heading = title ?? text(data.values, 'home.closingTitle');
  const text_ = body ?? text(data.values, 'home.closingBody');
  return (
    <section className="closing" aria-labelledby="closing-title">
      <div className="closing-inner">
        <p className="stencil closing-kicker" aria-hidden="true">
          Fragile · this way up · handle with care
        </p>
        <h2 id="closing-title" className="display closing-title">
          {heading || 'Where are you moving to?'}
        </h2>
        <div className="closing-side">
          {text_ ? <p>{text_}</p> : null}
          <a className="button button--sticker button--large" href={href(service ? `/quote/?service=${encodeURIComponent(service)}` : '/quote/')}>
            {text(data.values, 'home.primaryCta') || 'Get a moving quote'}
          </a>
        </div>
      </div>
    </section>
  );
}

export function PageHead({ eyebrow, title, intro, children }: { eyebrow?: ReactNode; title: ReactNode; intro?: string; children?: ReactNode }) {
  return (
    <header className="page-head">
      {eyebrow ? <div className="eyebrow">{eyebrow}</div> : null}
      <h1 className="display page-title">{title}</h1>
      {intro ? <p className="page-intro">{intro}</p> : null}
      {children}
    </header>
  );
}
