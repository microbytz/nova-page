import { useEffect, useRef } from 'react';
// Screenshots inline into the bundle (data URIs — zero extra requests).
import heroShot from './assets/shots/hero.webp';
import sculptShot from './assets/shots/sculpt-tools.webp';
import topoShot from './assets/shots/topology-tools.webp';
import paintShot from './assets/shots/paint.webp';
import sceneShot from './assets/shots/scene.webp';

/* Scroll-reveal wrapper: fades + rises children once when they enter the
   viewport. `delay` (ms) staggers siblings. Disabled by reduced-motion CSS. */
function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('in');
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`rv ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

const PLAY_URL =
  'https://play.google.com/store/apps/details?id=xyz.microbytz.nova';
const GITHUB_URL = 'https://github.com/microbytz/3D-studio-version-2';
const PRIVACY_URL = 'https://novaprivacy.microbytz.xyz';

/* ------------------------------------------------------------------ */
/*  bits                                                               */
/* ------------------------------------------------------------------ */

function PlayGlyph({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#34d399"
        d="M3.6 1.8 13.7 12 3.6 22.2c-.4-.2-.6-.7-.6-1.2V3c0-.5.2-1 .6-1.2z"
      />
      <path fill="#fbbf24" d="m17.4 8.3-3.7 3.7L3.6 1.8l.7-.4 13.1 6.9z" />
      <path fill="#f87171" d="m17.4 15.7-13.1 6.9-.7-.4 10.1-10.2 3.7 3.7z" />
      <path fill="#60a5fa" d="m21 10.2-3.6-1.9-3 3.7 3 3.7 3.6-1.9c1.3-.7 1.3-2.9 0-3.6z" />
    </svg>
  );
}

function PlayBadge({ compact = false }) {
  return (
    <a
      href={PLAY_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-3 rounded-xl bg-fg text-ink font-display transition-transform hover:-translate-y-0.5 ${
        compact ? 'px-4 py-2' : 'px-5 py-3'
      }`}
    >
      <PlayGlyph size={compact ? 16 : 22} />
      <span className="leading-tight text-left">
        <span
          className={`block uppercase tracking-wide opacity-70 ${
            compact ? 'text-[9px]' : 'text-[10px]'
          }`}
        >
          Get it on
        </span>
        <span className={`block font-semibold ${compact ? 'text-sm' : 'text-base'}`}>
          Google Play
        </span>
      </span>
    </a>
  );
}

function Wordmark() {
  return (
    <a href="#top" className="flex items-center gap-2.5">
      <img
        src="./nova-icon.png"
        alt=""
        className="h-7 w-7 rounded-md"
        width="28"
        height="28"
      />
      <span className="font-display font-semibold tracking-tight text-[15px]">
        Nova&nbsp;3D
      </span>
      <span className="mono-tag hidden sm:inline text-faint">/ microbytz</span>
    </a>
  );
}

// Framed screenshot — same chrome as everywhere else, static and instant.
function Shot({ src, alt, label = 'nova — android & web', className = '', delay = 0, eager = false }) {
  return (
    <div
      className={`shot-frame ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="flex h-9 items-center gap-2 border-b border-line bg-[#0d0e12] px-3.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#3a3d45]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#3a3d45]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#3a3d45]" />
        <span className="mono-tag mx-auto rounded-md border border-line bg-panel px-2.5 py-1 normal-case tracking-normal text-[11px]">
          {label}
        </span>
      </div>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        decoding="async"
        className="block w-full"
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  nav                                                                */
/* ------------------------------------------------------------------ */

function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/80 backdrop-blur-md">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">
        <Wordmark />
        <div className="hidden items-center gap-7 md:flex">
          <a href="#toolbox" className="text-sm text-mute transition-colors hover:text-fg">
            Toolbox
          </a>
          <a href="#features" className="text-sm text-mute transition-colors hover:text-fg">
            In depth
          </a>
          <a href="#privacy" className="text-sm text-mute transition-colors hover:text-fg">
            Privacy
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-mute transition-colors hover:text-fg"
          >
            GitHub
          </a>
        </div>
        <PlayBadge compact />
      </nav>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/*  hero + stats                                                       */
/* ------------------------------------------------------------------ */

const STATS = [
  ['25+', 'brushes & tools'],
  ['0', 'data collected'],
  ['GLB·OBJ·STL·USDZ', 'export formats'],
  ['~0', 'GPU cost while idle'],
];

function Hero() {
  return (
    <section id="top" className="hero-glow relative overflow-hidden pt-14">
      <div className="blueprint pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-14 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:pb-24 lg:pt-20">
        <div>
          <p className="mono-tag hero-in mb-6 flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-ember" />
            sculpting studio · android &amp; web
          </p>
          <h1 className="hero-in font-display text-[42px] font-bold leading-[1.04] tracking-tight sm:text-6xl lg:text-[64px]" style={{ animationDelay: '90ms' }}>
            Sculpt like clay.
            <br />
            <span className="grad-text">Ship like software.</span>
          </h1>
          <p className="hero-in mt-6 max-w-md text-lg leading-relaxed text-mute" style={{ animationDelay: '180ms' }}>
            Nova 3D is a full digital-sculpt pipeline — brushes, dynamic
            topology, PBR paint, production rendering — running entirely on
            your device. Mouse, touch, or stylus.
          </p>
          <div className="hero-in mt-8 flex flex-wrap items-center gap-4" style={{ animationDelay: '270ms' }}>
            <PlayBadge />
            <a
              href="#toolbox"
              className="inline-flex items-center gap-2 rounded-xl border border-line px-5 py-3 text-sm font-medium text-fg transition-colors hover:border-white/25"
            >
              See the toolbox
              <span aria-hidden="true">↓</span>
            </a>
          </div>
          <p className="hero-in mono-tag mt-5 text-faint" style={{ animationDelay: '350ms' }}>
            no account · no upload · no telemetry
          </p>
        </div>
        <div className="hero-in" style={{ animationDelay: '220ms' }}>
        <Shot
          src={heroShot}
          eager
          alt="Nova 3D sculpting viewport — a sphere mid-sculpt with tool chrome"
          label="nova — sculpt tab"
        />
        </div>
      </div>

      {/* stats strip */}
      <div className="relative border-t border-line">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-line px-5 sm:grid-cols-4 sm:divide-x">
          {STATS.map(([v, k]) => (
            <div key={k} className="px-2 py-6 text-center sm:px-4">
              <div className="font-mono text-lg font-semibold tracking-tight sm:text-xl">
                {v}
              </div>
              <div className="mono-tag mt-1.5">{k}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  horizontal feature rail                                            */
/* ------------------------------------------------------------------ */

const RAIL = [
  ['topology', 'Dynamic remesh', 'Refine & decimate retopologize right under the stroke — resolution follows the work.'],
  ['boolean', 'Real booleans', 'Surface CSG + voxel ops with a live preview. UVs, color and masks transfer to the result.'],
  ['subdiv', 'Multires', 'Stored subdivision levels: step down to reshape coarse form, step up and detail returns.'],
  ['layers', 'Deform layers', 'Non-destructive stacks with groups, weights and locks — vertex paint records into the leaf.'],
  ['paint', 'Tri-channel paint', 'Albedo, roughness and metalness in a single dab, with real blend modes and seam-safe UVs.'],
  ['material', 'Matcaps & glass', 'Five baked matcap presets, custom sphere images, real refraction or zero-cost lite glass.'],
  ['shader', 'Fake SSS', 'Wrap-diffuse + back-scatter per light. Skin, wax and jade presets, painted per mesh.'],
  ['bake', 'On-device baking', 'Normals, AO, curvature and thickness maps baked onto your own UVs — no desktop round-trip.'],
  ['remesh', 'Quad & voxel remesh', 'Watertight uniform tris or quad-dominant layouts, plus shape-aware QEM decimation.'],
  ['mask', 'Procedural masks', 'Cavity, height band, facing, boundary, noise — plus grow/shrink/blur post-ops.'],
  ['light', 'HDRI environments', '22 procedural environments or your own .hdr/.exr — the raw bytes persist in the save.'],
  ['post', 'Post pipeline', 'GTAO ambient occlusion, bokeh DOF and one-bounce SSGI on a lazy composer — zero cost when off.'],
  ['export', 'Export anywhere', 'GLB · OBJ · STL · USDZ · PLY meshes, 4× stills, turntable GIF / WebM / MP4.'],
  ['deform', 'Lattice & arrays', 'FFD cages, linear/radial repeaters — live-linked or baked to real meshes.'],
  ['input', 'Built for gestures', 'Two-finger tap undoes, stylus pressure drives radius, barrel button navigates.'],
  ['edit', 'Face groups', 'Auto + island polygroups with per-group hide/mask/solo and group-wise UV unwrap.'],
];

function FeatureRail() {
  const railRef = useRef(null);

  const nudge = (dir) =>
    railRef.current?.scrollBy({ left: dir * 560, behavior: 'smooth' });

  return (
    <section id="toolbox" className="py-20 lg:py-24">
      <Reveal className="mx-auto flex max-w-6xl items-end justify-between px-5">
        <div>
          <p className="mono-tag mb-4">01 — the toolbox</p>
          <h2 className="max-w-xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Sixteen tools deep.
            <br />
            None of them decorative.
          </h2>
        </div>
        <div className="hidden gap-2 sm:flex">
          <button
            onClick={() => nudge(-1)}
            aria-label="Scroll features left"
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-mute transition-colors hover:border-white/25 hover:text-fg"
          >
            ←
          </button>
          <button
            onClick={() => nudge(1)}
            aria-label="Scroll features right"
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-mute transition-colors hover:border-white/25 hover:text-fg"
          >
            →
          </button>
        </div>
      </Reveal>

      <Reveal delay={120}>
      <div ref={railRef} className="rail mt-10">
        <div className="rail-track">
          {[...RAIL, ...RAIL].map(([tag, title, body], i) => (
            <article
              key={i}
              aria-hidden={i >= RAIL.length ? 'true' : undefined}
              className="rail-card card"
            >
              <p className="mono-tag">{tag}</p>
              <h3 className="mt-3 font-display text-lg font-semibold tracking-tight">
                {title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-mute">{body}</p>
            </article>
          ))}
        </div>
      </div>
      </Reveal>
      <p className="mono-tag mt-2 px-5 text-center text-faint sm:hidden">
        drag sideways →
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  deep dives                                                         */
/* ------------------------------------------------------------------ */

const DIVES = [
  {
    tag: 'sculpt engine',
    title: 'Brushes that rebuild the mesh as they go',
    copy: 'The stroke is the unit of work. Every dab marches at quarter-radius spacing, pressure scales strength, and topology ops run in a worker so the stroke never stalls.',
    img: sculptShot,
    alt: 'Sculpt mode — brush shelf and stroke controls',
    bullets: [
      ['25+ brushes', 'Inflate, Snake, VDM, IMM, Crease, Layer, Stamp — plus a drag-to-draw lathe and tube path'],
      ['Dynamic topology', 'Refine and Decimate brushes retopologize under the footprint; Auto-remesh watches every stroke'],
      ['Multires', 'Catmull-Clark / Loop / flat subdivision with stored levels — reshape coarse, keep the detail'],
      ['Guide curves', 'Draw a path on the surface and strokes snap to it — clean long lines on a touchscreen'],
    ],
  },
  {
    tag: 'topology lab',
    title: 'Booleans and remeshing that survive the paint',
    copy: 'The unglamorous ops are where sculptors get burned — so they’re done properly: watertight output, attribute transfer, and undo that restores the exact geometry.',
    img: topoShot,
    alt: 'Edit mode — topology and visibility tools',
    bullets: [
      ['Surface CSG + voxel booleans', 'Low-res live preview follows the cutter; uv/color/mask transfer back onto the result'],
      ['Quad-dominant remesh', 'Tris→quads pass with a live wireframe; crease marks stay on quad boundaries'],
      ['Smart decimate', 'QEM edge-collapse thins flat areas first and holds silhouettes, creases and dense detail'],
      ['The rest of the toolbox', 'Project-onto, split-to-object, FFD lattice, face groups, shell extraction, edge ops'],
    ],
  },
  {
    tag: 'paint & material',
    title: 'A PBR studio, not a vertex-color afterthought',
    copy: 'Paint writes three material channels at once, composites with real blend modes, and bakes utility maps straight onto your own UVs.',
    img: paintShot,
    alt: 'Paint mode — color, channel and material controls',
    bullets: [
      ['Tri-channel strokes', 'Albedo + roughness + metalness in one dab; emissive is a fourth channel when you want it'],
      ['Matcaps, glass, fake SSS', 'Five baked matcaps or your own image; real transmission or zero-cost lite; wrap-diffuse skin/wax/jade'],
      ['Self-baking maps', 'AO, curvature and thickness bake onto the active mesh — plus cross-mesh normal baking'],
      ['AutoUV & clone', 'Box-projected atlas in one undoable step; clone brush stamps patches across meshes'],
    ],
  },
  {
    tag: 'render pipeline',
    title: 'Presentation-grade output, on a phone',
    copy: 'Render-on-demand keeps the GPU asleep until something changes — then a real post chain and export path make the result look like a desktop render.',
    img: sceneShot,
    alt: 'Scene mode — environment, display and export controls',
    bullets: [
      ['22 procedural HDRIs', 'Or load your own .hdr/.exr — the raw bytes persist inside the project save'],
      ['SSAO · DOF · SSGI', 'GTAO occlusion, bokeh depth-of-field and one-bounce diffuse GI on a lazy composer chain'],
      ['Lens grade', 'Vignette, animated film grain, chromatic aberration, warmth and tint'],
      ['Real exports', '4× supersampled stills, turntable GIF/WebM/MP4, and GLB/OBJ/STL/USDZ/PLY out'],
    ],
  },
];

function DeepDives() {
  return (
    <section id="features" className="mx-auto max-w-6xl space-y-24 px-5 pb-24 lg:space-y-32">
      <div>
        <p className="mono-tag mb-4">02 — in depth</p>
        <h2 className="max-w-xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
          The pipeline is the product.
        </h2>
        <p className="mt-4 max-w-xl text-mute">
          Every stage a desktop sculpting suite has — rebuilt for WebGL2,
          tuned for fingers and pens, fast enough for a phone.
        </p>
      </div>

      {DIVES.map((d, i) => (
        <div
          key={d.tag}
          className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14"
        >
          <Reveal className={i % 2 ? 'lg:order-2' : ''}>
          <div>
            <p className="mono-tag">{d.tag}</p>
            <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-[28px]">
              {d.title}
            </h3>
            <p className="mt-3 leading-relaxed text-mute">{d.copy}</p>
            <ul className="mt-6 space-y-3">
              {d.bullets.map(([b, rest]) => (
                <li key={b} className="feature-li">
                  <span>
                    <strong>{b}</strong>
                    {rest ? ` — ${rest}` : ''}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          </Reveal>
          <Reveal delay={140} className={i % 2 ? 'lg:order-1' : ''}>
          <Shot
            src={d.img}
            alt={d.alt}
            label={`nova — ${d.tag}`}
            delay={i * 1.4}
          />
          </Reveal>
        </div>
      ))}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  made for hands                                                     */
/* ------------------------------------------------------------------ */

const INPUTS = [
  {
    tag: 'mouse',
    title: 'Desktop',
    rows: [
      ['Sculpt', 'LMB on the mesh'],
      ['Orbit', 'LMB on empty space'],
      ['Pan', 'MMB or RMB drag'],
      ['Dolly', 'Wheel — zooms to the cursor'],
      ['Undo / redo', 'Ctrl+Z · Ctrl+Shift+Z'],
      ['Frame', 'F · arcball/turntable on A'],
    ],
  },
  {
    tag: 'touch',
    title: 'Tablet & phone',
    rows: [
      ['Sculpt', 'One finger on the mesh'],
      ['Orbit', 'One finger on empty space'],
      ['Pan + pinch', 'Two fingers · twist-roll opt-in'],
      ['Undo / redo', '2-finger tap · 3-finger tap'],
      ['Sheet tools', 'Bottom panel, collapsible'],
      ['Nav cube', 'Tap a face to snap to an axis'],
    ],
  },
  {
    tag: 'stylus',
    title: 'Pen',
    rows: [
      ['Pressure', 'Drives strength — and radius with P⌀ on'],
      ['Sculpt', 'Tip on the mesh'],
      ['Navigate', 'Barrel button + tip, anywhere'],
      ['Pen mode', 'Reserve the tip for strokes off-mesh'],
      ['Hover', 'Coalesced events keep fast strokes smooth'],
      ['Gestures', 'Same taps as touch — nothing relearned'],
    ],
  },
];

function Hands() {
  return (
    <section className="border-y border-line bg-panel/40">
      <div className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
        <p className="mono-tag mb-4">03 — made for hands</p>
        <h2 className="max-w-xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
          One engine. Three ways in.
        </h2>
        <p className="mt-4 max-w-xl text-mute">
          Most sculpt apps were built for a mouse and retrofitted for touch.
          Nova was built for all three at once — the pointer that lands on the
          mesh sculpts, everything else navigates.
        </p>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {INPUTS.map((g, i) => (
            <Reveal key={g.tag} delay={i * 90}>
            <div className="card p-6 h-full">
              <p className="mono-tag">{g.tag}</p>
              <h3 className="mt-2 font-display text-lg font-semibold">{g.title}</h3>
              <dl className="mt-5 space-y-3">
                {g.rows.map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-4 text-sm">
                    <dt className="shrink-0 font-medium text-fg">{k}</dt>
                    <dd className="text-right text-mute">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            </Reveal>
          ))}
        </div>
        <p className="mono-tag mt-8 text-faint">
          viewport flip mirrors the canvas — every tool, raycast and gesture remaps with it
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  privacy / cta / footer                                             */
/* ------------------------------------------------------------------ */

function Privacy() {
  return (
    <section id="privacy" className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
      <div className="grid gap-10 lg:grid-cols-2">
        <Reveal>
        <div>
          <p className="mono-tag mb-4">04 — local-first</p>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Your work never leaves
            <br />
            the device.
          </h2>
        </div>
        </Reveal>
        <Reveal delay={140}>
        <div className="space-y-5 text-[15px] leading-relaxed text-mute">
          <p>
            <strong className="font-medium text-fg">Zero collection.</strong> No
            accounts, no analytics, no tracking, no ad SDKs. The app makes no
            network calls to application servers — full stop.
          </p>
          <p>
            <strong className="font-medium text-fg">Everything in IndexedDB.</strong>{' '}
            Meshes, paint layers, materials, camera bookmarks, autosaves —
            stored locally in your browser. Clearing site data is the only
            delete button, and it’s yours.
          </p>
          <p>
            <strong className="font-medium text-fg">Exports go to you.</strong>{' '}
            GLB, OBJ, STL, USDZ, PNG, WebM — files land straight in your
            downloads folder and nowhere else.
          </p>
          <a
            href={PRIVACY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-fg underline decoration-line underline-offset-4 transition-colors hover:decoration-fg"
          >
            Read the full privacy policy
            <span aria-hidden="true">↗</span>
          </a>
        </div>
        </Reveal>
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className="hero-glow relative overflow-hidden">
      <div className="blueprint pointer-events-none absolute inset-0 rotate-180" aria-hidden="true" />
      <Reveal className="relative mx-auto max-w-6xl px-5 py-24 text-center lg:py-32">
        <p className="mono-tag mb-4">05 — get it</p>
        <h2 className="mx-auto max-w-2xl font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Start sculpting <span className="grad-text">tonight.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-md text-mute">
          Free on Android. Or open it in a browser tab and keep your elbows on
          the desk.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <PlayBadge />
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-line px-5 py-3 text-sm font-medium transition-colors hover:border-white/25"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .5A11.5 11.5 0 0 0 .5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.53-1.32-1.28-1.68-1.28-1.68-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.05.78 2.13v3.16c0 .3.2.67.8.55A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5z" />
            </svg>
            View source
          </a>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row">
        <div className="flex items-center gap-2.5">
          <img src="./nova-icon.png" alt="" className="h-5 w-5 rounded" width="20" height="20" />
          <span className="text-sm text-mute">Nova 3D — a microbytz project</span>
        </div>
        <div className="mono-tag flex items-center gap-5">
          <a href="https://microbytz.xyz" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-fg">
            microbytz
          </a>
          <a href="https://microbytz-d3662.web.app/?app=nova" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-fg">
            feedback
          </a>
          <a href={PRIVACY_URL} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-fg">
            privacy
          </a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-fg">
            github
          </a>
          <span className="text-faint">© 2026</span>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <FeatureRail />
        <DeepDives />
        <Hands />
        <Privacy />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
