// The Load Plan: a removal van drawn from the side with its body cut away.
// The visitor picks the size of their home and the van is loaded on the page,
// the way a crew loads one — heavy and square at the front (the cab end), soft
// and light on top, boxes labelled by room — and spills into a second van
// when a home is larger than one load. The items that change a quotation (a
// piano, a big fridge-freezer, glass…) can be added. The card says what that
// size of move usually involves and opens the request with the size and the
// items chosen. It is an illustration, never a volume estimate: the drawing
// carries no figures, and the small print says every move is quoted after a
// survey. Size and item ids are the request form's option ids (niche.ts).
import { useState, type ReactNode } from 'react';
import { useHref, useSite } from '../site/context';
import { paragraphs, text } from '../site/model';
import { COLS, FLOOR, HOME_SIZES, IN_X, loadFor, ROOMS, ROWS, SHAPES, SPECIAL_ITEMS, U, type HomeSize, type Kind, type Placed, type SpecialItem } from '../site/load-plan';

export { HOME_SIZES, SPECIAL_ITEMS } from '../site/load-plan';

// ---- Drawing --------------------------------------------------------------------

/** One piece of the load, drawn in a w × h box from its top-left corner. */
function PieceShape({ kind, w, h, room }: { kind: Kind; w: number; h: number; room: number }) {
  const r = 2;
  const blanket = (extra?: ReactNode) => (
    <>
      <rect x="1" y="1" width={w - 2} height={h - 2} rx={r * 2} className="ink-blanket" />
      <rect x="1" y="1" width={w - 2} height={h - 2} rx={r * 2} fill="url(#lp-quilt)" />
      {h > 50 ? <line x1="1" x2={w - 1} y1={h * 0.3} y2={h * 0.3} className="ink-strap" /> : null}
      <line x1="1" x2={w - 1} y1={h * 0.72} y2={h * 0.72} className="ink-strap" />
      {extra}
    </>
  );
  switch (kind) {
    case 'box':
    case 'book-box':
      return (
        <>
          <rect x="1" y="1" width={w - 2} height={h - 2} rx="1.5" className="ink-kraft" />
          <rect x={w / 2 - 3} y="1" width="6" height={h - 2} className="ink-tape" />
          <rect x="5" y={h - 13} width={kind === 'box' ? 16 : 11} height="8" className={`room room--${ROOMS[room]?.id ?? 'kitchen'}`} />
        </>
      );
    case 'fridge':
    case 'american-fridge':
    case 'washer':
      return (
        <>
          <rect x="1" y="1" width={w - 2} height={h - 2} rx="4" className="ink-white" />
          {kind === 'washer' ? (
            <circle cx={w / 2} cy={h / 2 + 4} r={Math.min(w, h) / 3.4} className="ink-line" />
          ) : kind === 'american-fridge' ? (
            <>
              <line x1={w / 2} x2={w / 2} y1="4" y2={h - 4} className="ink-line" />
              <line x1={w / 2 - 6} x2={w / 2 - 6} y1="30" y2="70" className="ink-line" />
              <line x1={w / 2 + 6} x2={w / 2 + 6} y1="30" y2="70" className="ink-line" />
            </>
          ) : (
            <>
              <line x1="1" x2={w - 1} y1={h * 0.38} y2={h * 0.38} className="ink-line" />
              <line x1={w - 9} x2={w - 9} y1="12" y2="40" className="ink-line" />
            </>
          )}
        </>
      );
    case 'mattress':
      return (
        <>
          <rect x="1" y="1" width={w - 2} height={h - 2} rx="6" className="ink-mattress" />
          <line x1={w / 2} x2={w / 2} y1="10" y2={h - 10} className="ink-stitch" />
        </>
      );
    case 'table':
      return <rect x="2" y="1" width={w - 4} height={h - 2} rx="2" className="ink-wood" />;
    case 'glass':
      return (
        <>
          <rect x="1" y="1" width={w - 2} height={h - 2} rx="1" className="ink-kraft" />
          <path d={`M3 6 L${w - 3} ${h - 6}`} className="ink-line" />
        </>
      );
    case 'lamp':
      return (
        <>
          <path d={`M${w / 2 - 9} 22 L${w / 2 - 5} 4 L${w / 2 + 5} 4 L${w / 2 + 9} 22 Z`} className="ink-yellow" />
          <line x1={w / 2} x2={w / 2} y1="22" y2={h - 4} className="ink-line" />
          <line x1={w / 2 - 7} x2={w / 2 + 7} y1={h - 3} y2={h - 3} className="ink-line" />
        </>
      );
    case 'plant':
      return (
        <>
          <path d={`M${w / 2} ${h * 0.55} C ${w * 0.1} ${h * 0.4}, ${w * 0.05} ${h * 0.1}, ${w * 0.3} 4 C ${w * 0.45} ${h * 0.2}, ${w * 0.5} ${h * 0.35}, ${w / 2} ${h * 0.55} C ${w * 0.55} ${h * 0.25}, ${w * 0.7} 6, ${w * 0.9} 8 C ${w} ${h * 0.3}, ${w * 0.8} ${h * 0.45}, ${w / 2} ${h * 0.55} Z`} className="ink-leaf" />
          <path d={`M${w * 0.22} ${h * 0.55} H${w * 0.78} L${w * 0.7} ${h - 2} H${w * 0.3} Z`} className="ink-pot" />
        </>
      );
    case 'piano':
      return (
        <>
          <rect x="1" y="1" width={w - 2} height={h - 2} rx="3" className="ink-piano" />
          <rect x="6" y={h * 0.46} width={w - 12} height="9" className="ink-white" />
          {Array.from({ length: Math.floor((w - 16) / 7) }, (_, i) => (
            <rect key={i} x={10 + i * 7} y={h * 0.46} width="3" height="5" className="ink-keys" />
          ))}
          <rect x="1" y="1" width={w - 2} height={h * 0.4} rx="3" fill="url(#lp-quilt)" />
        </>
      );
    case 'treadmill':
      return (
        <>
          <path d={`M4 ${h - 6} H${w - 4} L${w - 10} ${h - 16} H16 Z`} className="ink-dark" />
          <path d={`M12 ${h - 14} L22 6 H34`} className="ink-thick" />
        </>
      );
    case 'garden':
      return (
        <>
          <path d={`M6 ${h - 2} V${h * 0.45} H${w - 8} M${w - 8} ${h - 2} V${h * 0.45} M6 ${h * 0.45} V6 M6 ${h * 0.25} H${w * 0.45}`} className="ink-thick" />
        </>
      );
    case 'bike':
      return (
        <>
          <circle cx={w * 0.22} cy={h - 16} r="14" className="ink-line" />
          <circle cx={w * 0.78} cy={h - 16} r="14" className="ink-line" />
          <path d={`M${w * 0.22} ${h - 16} L${w * 0.42} ${h * 0.35} H${w * 0.68} L${w * 0.78} ${h - 16} M${w * 0.42} ${h * 0.35} L${w * 0.5} ${h - 16} L${w * 0.68} ${h * 0.35} M${w * 0.65} ${h * 0.2} H${w * 0.75}`} className="ink-line" />
        </>
      );
    case 'sofa':
      return blanket(<path d={`M1 ${h * 0.35} H8 M${w - 8} ${h * 0.35} H${w - 1}`} className="ink-strap" />);
    case 'bookcase':
      return (
        <>
          <rect x="1" y="1" width={w - 2} height={h - 2} rx="2" className="ink-wood" />
          {[0.25, 0.5, 0.75].map((f) => (
            <line key={f} x1="4" x2={w - 4} y1={h * f} y2={h * f} className="ink-line" />
          ))}
        </>
      );
    case 'chest':
    case 'desk':
      return (
        <>
          <rect x="1" y="1" width={w - 2} height={h - 2} rx="2" className="ink-wood" />
          {(kind === 'chest' ? [0.34, 0.67] : [0.4]).map((f) => (
            <line key={f} x1="4" x2={w - 4} y1={h * f} y2={h * f} className="ink-line" />
          ))}
          {kind === 'chest' ? [0.17, 0.5, 0.83].map((f) => <circle key={f} cx={w / 2} cy={h * f} r="2.5" className="ink-keys" />) : null}
        </>
      );
    case 'chairs':
      return <path d={`M8 ${h - 2} V${h * 0.5} H${w - 8} V${h - 2} M8 ${h * 0.5} V6 M${w * 0.35} ${h * 0.5} V12 M8 ${h * 0.3} H${w * 0.6}`} className="ink-thick" />;
    case 'armchair':
      return (
        <>
          <rect x="1" y="1" width={w - 2} height={h - 2} rx={r * 3} className="ink-blanket ink-blanket--grey" />
          <rect x="1" y="1" width={w - 2} height={h - 2} rx={r * 3} fill="url(#lp-quilt)" />
          <line x1="1" x2={w - 1} y1={h * 0.6} y2={h * 0.6} className="ink-strap" />
        </>
      );
    case 'wardrobe':
    case 'dresser':
    default:
      return blanket();
  }
}

function Van({ load, index, animate, total }: { load: Placed[]; index: number; animate: boolean; total: number }) {
  return (
    <svg className="van" viewBox="0 0 1000 420" aria-hidden="true" focusable="false">
      {/* Ground and shadow */}
      <line x1="10" x2="990" y1="392" y2="392" className="ground" />
      <ellipse cx="500" cy="394" rx="440" ry="7" className="shadow" />
      {/* Cab */}
      <path d="M232 334 V96 Q232 84 220 84 H128 Q110 84 100 98 L52 178 Q44 190 44 206 V318 Q44 334 60 334 Z" className="cab" />
      <path d="M118 104 H212 V184 H72 Z" className="cab-window" />
      <path d="M150 196 V318" className="cab-seam" />
      <rect x="160" y="200" width="14" height="5" rx="2" className="cab-handle" />
      <rect x="40" y="268" width="14" height="30" rx="3" className="cab-light" />
      <path d="M44 304 H232 V334 H60 Q44 334 44 318 Z" className="cab-skirt" />
      {/* Body, cut away */}
      <rect x="238" y="58" width="690" height="276" rx="8" className="body" />
      <rect x={IN_X} y={FLOOR - ROWS * U} width={COLS * U} height={ROWS * U} className="hold" />
      <rect x={IN_X} y={FLOOR - ROWS * U} width={COLS * U} height={ROWS * U} fill="url(#lp-ply)" />
      <line x1={IN_X} x2={IN_X + COLS * U} y1={FLOOR - ROWS * U + 34} y2={FLOOR - ROWS * U + 34} className="tie-rail" />
      <rect x={IN_X} y={FLOOR} width={COLS * U} height="8" className="hold-floor" />
      {/* Open back door, tail lift */}
      <path d="M928 66 L968 80 V318 L928 330 Z" className="door" />
      <path d="M928 334 H986 L992 344 H928 Z" className="lift" />
      {/* Chassis and wheels */}
      <rect x="40" y="334" width="900" height="16" rx="4" className="chassis" />
      {[150, 780, 850].map((x) => (
        <g key={x}>
          <circle cx={x} cy="356" r="34" className="tyre" />
          <circle cx={x} cy="356" r="14" className="hub" />
        </g>
      ))}
      {/* The load */}
      <g className={animate ? 'load is-loading' : 'load'}>
        {load.map((p, i) => {
          const s = SHAPES[p.kind];
          const x = IN_X + p.col * U;
          const y = FLOOR - (p.row + s.h) * U;
          return (
            <g key={`${p.kind}-${i}`} transform={`translate(${x} ${y})`}>
              <g className={`piece piece--${p.kind}`} style={{ ['--i' as string]: i }}>
                <PieceShape kind={p.kind} w={s.w * U} h={s.h * U} room={p.room} />
              </g>
            </g>
          );
        })}
      </g>
      {total > 1 ? (
        <text x="590" y="44" className="van-tag" textAnchor="middle">
          {index === 0 ? 'Load one' : index === 1 ? 'Load two — a second van or a second trip' : `Load ${index + 1}`}
        </text>
      ) : null}
    </svg>
  );
}

/** A sentence a screen reader hears instead of the drawing. */
function describe(size: HomeSize, items: SpecialItem[], vans: Placed[][]): string {
  const sizeLabel = HOME_SIZES.find((s) => s.id === size)!.label.toLowerCase();
  const boxes = vans.flat().filter((p) => p.kind === 'box' || p.kind === 'book-box').length;
  const furniture = [...new Set(vans.flat().filter((p) => p.kind !== 'box' && p.kind !== 'book-box').map((p) => SHAPES[p.kind].name))];
  const added = items.length ? ` Added: ${items.map((i) => SPECIAL_ITEMS.find((s) => s.id === i)!.label.toLowerCase()).join(', ')}.` : '';
  return `A removal van drawn from the side, cut away to show the load of a home with ${sizeLabel}: ${boxes} boxes labelled by room, ${furniture.join(', ')}${vans.length > 1 ? `, in ${vans.length} loads` : ''}.${added}`;
}

export function LoadPlan() {
  const { data } = useSite();
  const href = useHref();
  const v = data.values;
  const [size, setSize] = useState<HomeSize>('2-bed');
  const [items, setItems] = useState<SpecialItem[]>([]);
  const [changes, setChanges] = useState(0);
  const offered = SPECIAL_ITEMS.filter((i) => text(v, `load.item.${i.id}`).trim());
  const vans = loadFor(size, items);
  const current = HOME_SIZES.find((s) => s.id === size)!;
  const note = text(v, `load.size.${size}`);
  const homes = data.services.some((s) => s.slug === 'home-removals');
  const quote = homes ? `/quote/?service=home-removals&size=${size}${items.length ? `&items=${items.join(',')}` : ''}` : '/quote/';
  const pick = (next: HomeSize) => {
    setSize(next);
    setChanges((n) => n + 1);
  };
  const toggle = (item: SpecialItem) => {
    setItems((now) => (now.includes(item) ? now.filter((x) => x !== item) : SPECIAL_ITEMS.map((s) => s.id).filter((id) => id === item || now.includes(id))));
    setChanges((n) => n + 1);
  };
  return (
    <section className="load-plan" id="load-plan" aria-labelledby="load-plan-title">
      <div className="load-plan-inner">
        <div className="load-plan-head">
          <p className="stencil load-plan-kicker">The load plan</p>
          <h2 id="load-plan-title" className="display load-plan-title">
            {text(v, 'load.title') || 'Load the van'}
          </h2>
          {text(v, 'load.intro') ? <p className="load-plan-intro">{text(v, 'load.intro')}</p> : null}
        </div>

        <div className="load-plan-controls js-only">
          <div className="size-picker" role="group" aria-label="Size of your home">
            {HOME_SIZES.map((s) => (
              <button key={s.id} type="button" className="size-button" aria-pressed={size === s.id} onClick={() => pick(s.id)}>
                <span aria-hidden="true">{s.short}</span>
                <span className="visually-hidden">{s.label}</span>
              </button>
            ))}
          </div>
          {offered.length ? (
            <div className="item-picker" role="group" aria-label="Anything that needs special handling">
              {offered.map((i) => (
                <button key={i.id} type="button" className="item-chip" aria-pressed={items.includes(i.id)} onClick={() => toggle(i.id)}>
                  <span className="item-chip-mark" aria-hidden="true" />
                  {i.label}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="load-plan-stage">
          <figure className={`vans vans--${vans.length}`}>
            <div className="vans-drawings" role="img" aria-label={describe(size, items, vans)}>
              <svg className="van-defs" width="0" height="0" aria-hidden="true" focusable="false">
                <defs>
                  <pattern id="lp-quilt" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                    <path d="M0 0H14M0 0V14" className="quilt-line" />
                  </pattern>
                  <pattern id="lp-ply" width="66" height="240" patternUnits="userSpaceOnUse" x={IN_X}>
                    <path d="M0 0V240" className="ply-line" />
                  </pattern>
                </defs>
              </svg>
              {vans.map((load, i) => (
                <Van key={`${size}-${items.join('-')}-${i}`} load={load} index={i} total={vans.length} animate={changes > 0} />
              ))}
            </div>
            <figcaption className="vans-caption">
              <ul className="room-legend" aria-label="Box labels by room">
                {ROOMS.map((r) => (
                  <li key={r.id}>
                    <span className={`room-swatch room--${r.id}`} aria-hidden="true" />
                    {r.label}
                  </li>
                ))}
              </ul>
              {text(v, 'load.disclaimer') ? <p className="vans-disclaimer">{text(v, 'load.disclaimer')}</p> : null}
            </figcaption>
          </figure>

          <aside className="load-card" aria-live="polite">
            <p className="stencil load-card-kicker">Your move</p>
            <h3 className="load-card-title">{current.label}</h3>
            {note ? <p>{note}</p> : null}
            {items.length ? (
              <ul className="load-card-items">
                {items.map((i) => (
                  <li key={i}>
                    <strong>{SPECIAL_ITEMS.find((s) => s.id === i)!.label}.</strong> {text(v, `load.item.${i}`)}
                  </li>
                ))}
              </ul>
            ) : null}
            <a className="button button--sticker" href={href(quote)}>
              Ask for a quote for this move
            </a>
          </aside>
        </div>

        <div className="load-plan-notes nojs-only">
          <h3 className="load-card-title">What each size of move usually involves</h3>
          <dl className="size-notes">
            {HOME_SIZES.filter((s) => text(v, `load.size.${s.id}`).trim()).map((s) => (
              <div key={s.id}>
                <dt>{s.label}</dt>
                {paragraphs(text(v, `load.size.${s.id}`)).map((p, i) => (
                  <dd key={i}>{p}</dd>
                ))}
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
