"use client";

import { type ReactNode, useState } from "react";
import { type Certification, certifications, site, type Value, values } from "@/lib/site";
import { TextButton } from "./Button";
import { CertificateViewer } from "./CertificateCard";
import { EdgePlate, IronDefs, shadesOf } from "./Iron";
import Title from "./Title";
import { useGlide } from "./use-glide";

// Her gym, set up for a session. Each plate that goes on the bar brings what it stands for into the room, and everything
// in it acts like the real thing: a towel swings, a bottle is set down. Sizes are in the drawing's own units.

const ROOM = { width: 1120, height: 800, floor: 690 };
const BAR = { x: 620, y: 362, hook: 150, sleeve: 184, half: 292, plate: 94, thick: 19, gap: 21 };
const BAR_POUNDS = 45;
const PAIR_POUNDS = 90;
const DEGREES_A_PAIR = 2;
const SIDES = [-1, 1] as const;

const FRAMES = [112, 372];
const TOWELS = { yours: 966, hers: 1054 };
const BOTTLES = { yours: 968, hers: 1036 };
const FEET = [568, 672];

/** Where in the room each value's part is, for the round window its plate leaves behind. */
const WINDOWS: Record<Value["key"], string> = { you: "630 306 170 170", experience: "26 69 276 276", form: "535 630 170 170", together: "914 448 176 176" };

const share = (part: number, of: number) => `${(part / of) * 100}%`;
const place = (x: number, y: number, width: number, height: number) => ({ left: share(x, ROOM.width), top: share(y, ROOM.height), width: share(width, ROOM.width), height: share(height, ROOM.height) });

export function Gym() {
  // It opens standing still, with the first plate on. Only what's pressed moves.
  const [loaded, setLoaded] = useState([values[0].key]);
  const [pressed, setPressed] = useState<Value["key"][]>([]);
  const [told, setTold] = useState(values[0].key);
  const [nudged, setNudged] = useState({ towels: 0, bottles: 0, feet: 0 });
  const [reading, setReading] = useState<Certification>();
  const has = (key: Value["key"]) => loaded.includes(key);
  const nudge = (thing: keyof typeof nudged) => setNudged((n) => ({ ...n, [thing]: n[thing] + 1 }));

  function press(key: Value["key"]) {
    const left = loaded.filter((k) => k !== key);
    const isGoingOn = left.length === loaded.length;
    setLoaded(isGoingOn ? [...loaded, key] : left);
    setPressed([...pressed, key]);
    setTold(isGoingOn ? key : (left.at(-1) ?? key));
  }

  return (
    <div className="gym">
      <Title as="h2" look="section">
        What my coaching is built on
      </Title>

      <div className="gym-room">
        <svg viewBox={`0 0 ${ROOM.width} ${ROOM.height}`} className="block w-full" aria-hidden="true">
          <IronDefs />
          <g id="gym-room">
            <Walls />
            {has("experience") && certifications.map((cert, i) => <Frame key={cert.key} cert={cert} y={FRAMES[i]} after={i} />)}
            <Rack />
            {has("form") && FEET.map((x, i) => <Foot key={`${x}-${nudged.feet}`} x={x} isLeft={i === 0} after={i} />)}
            <Barbell loaded={loaded} pressed={pressed} />
            <Bench />
            <Towel key={`yours-${nudged.towels}`} x={TOWELS.yours} color="coral" swings={nudged.towels > 0} />
            {has("together") && <Towel key={`hers-${nudged.towels}`} x={TOWELS.hers} color="deep" swings drops={nudged.towels === 0} />}
            <Bottle key={`your-bottle-${nudged.bottles}`} x={BOTTLES.yours} color="coral" lands={nudged.bottles > 0} />
            {has("together") && <Bottle key={`her-bottle-${nudged.bottles}`} x={BOTTLES.hers} color="deep" lands />}
          </g>
        </svg>
        {has("experience") && certifications.map((cert, i) => <button key={cert.key} type="button" className="gym-spot" style={place(24, FRAMES[i] - 26, 280, 222)} aria-label={`Read the certificate: ${cert.title}`} onClick={() => setReading(cert)} />)}
        {has("form") && <button type="button" className="gym-spot" style={place(530, 690, 180, 96)} aria-label="Foot marks" onClick={() => nudge("feet")} />}
        <button type="button" className="gym-spot" style={place(916, 190, 188, 224)} aria-label="Towels" onClick={() => nudge("towels")} />
        <button type="button" className="gym-spot" style={place(930, 446, 146, 146)} aria-label="Water bottles" onClick={() => nudge("bottles")} />
        <p className="gym-pounds" aria-live="polite">
          <b>{BAR_POUNDS + PAIR_POUNDS * loaded.length}</b> lb
        </p>
      </div>

      <div>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-5">
          {values.map((value) => (
            <li key={value.key} className="text-center">
              <PlateButton value={value} isOn={has(value.key)} onPress={() => press(value.key)} />
              <p aria-hidden="true" className="mt-2.5 font-heading leading-tight font-extrabold">
                {value.title}
              </p>
            </li>
          ))}
        </ul>
        {/* All of them stand in the same place, so it's as tall as the longest and nothing under it moves. */}
        <div className="mt-5 grid leading-relaxed text-slate" aria-live="polite">
          {values.map((value) => (
            <div key={value.key} id={`built-on-${value.key}`} className={`col-start-1 row-start-1 ${told === value.key && loaded.length ? "" : "invisible"}`}>
              <p>{value.body}</p>
              {value.key === "experience" && (
                <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-sky-deep">
                  {certifications.map((cert) => (
                    <TextButton key={cert.key} look="underlined" onClick={() => setReading(cert)}>
                      {cert.title}
                    </TextButton>
                  ))}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {reading && <CertificateViewer cert={reading} onClose={() => setReading(undefined)} />}
    </div>
  );
}

/** The plate itself. Once it's on the bar, its place is a window onto what it brought into the room. */
function PlateButton({ value, isOn, onPress }: { value: Value; isOn: boolean; onPress: () => void }) {
  const { face, words } = shadesOf(value.accent);
  return (
    <button type="button" className="gym-plate" style={{ "--plate": face, "--plate-words": words }} aria-pressed={isOn} aria-label={value.title} aria-describedby={`built-on-${value.key}`} onClick={onPress}>
      <span className="gym-window">
        {isOn && (
          <svg viewBox={WINDOWS[value.key]} aria-hidden="true">
            <use href="#gym-room" />
          </svg>
        )}
      </span>
      <span className="gym-disc">
        <svg viewBox="0 0 200 200" aria-hidden="true">
          <path id={`over-${value.key}`} d="M34 100a66 66 0 0 1 132 0" fill="none" />
          <path id={`under-${value.key}`} d="M24 100a76 76 0 0 0 152 0" fill="none" />
          <text fontSize={14.5} letterSpacing={1.6} textAnchor="middle">
            <textPath href={`#over-${value.key}`} startOffset="50%">
              {value.title.toUpperCase()}
            </textPath>
          </text>
          <text fontSize={10.5} letterSpacing={2.4} textAnchor="middle">
            <textPath href={`#under-${value.key}`} startOffset="50%">
              FITNESS INSPIRED
            </textPath>
          </text>
          <text x={33} y={109} fontSize={20} textAnchor="middle">
            45
          </text>
          <text x={167} y={109} fontSize={18} textAnchor="middle">
            LB
          </text>
        </svg>
      </span>
    </button>
  );
}

const SPECKS = Array.from({ length: 150 }, (_, i) => ({ x: (i * 137.5) % ROOM.width, y: 694 + ((i * 61) % 104), r: 1 + (i % 3) / 2 }));
const PLANKS = Array.from({ length: 7 }, (_, i) => ({ far: 450 + i * 48, near: 382 + i * 68 }));

/** The walls with her logo's line painted on them, and the floor. */
function Walls() {
  return (
    <>
      <linearGradient id="gym-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="var(--wall)" />
        <stop offset="1" stopColor="var(--wall-low)" />
      </linearGradient>
      <linearGradient id="gym-light" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="var(--paper)" stopOpacity={0.5} />
        <stop offset="1" stopColor="var(--paper)" stopOpacity={0} />
      </linearGradient>
      <mask id="gym-slogan" style={{ maskType: "alpha" }}>
        <image href="/FIT-Slogan.webp" x={410} y={26} width={420} height={88} />
      </mask>
      <rect width={ROOM.width} height={ROOM.floor} fill="url(#gym-wall)" />
      <path d="M0 0H330L90 690H0Z" fill="url(#gym-light)" />
      <path d="M420 0H560L330 690H190Z" fill="url(#gym-light)" opacity={0.7} />
      <rect x={410} y={26} width={420} height={88} fill="var(--sky-shade)" mask="url(#gym-slogan)" />
      <rect y={650} width={ROOM.width} height={40} fill="var(--cream)" />
      <rect y={650} width={ROOM.width} height={3} fill="var(--wall-low)" />
      <rect y={ROOM.floor} width={ROOM.width} height={ROOM.height - ROOM.floor} fill="var(--rack)" />
      <g fill="var(--sky-light)" opacity={0.4}>
        {SPECKS.map((s) => (
          <circle key={`${s.x}-${s.y}`} cx={s.x} cy={s.y} r={s.r} />
        ))}
      </g>
      {PLANKS.map(({ far, near }, i) => (
        <path key={far} d={`M${far} 690L${near} 790H${near + 68}L${far + 48} 690Z`} fill="var(--wood)" stroke="var(--wood-dark)" strokeOpacity={0.5} opacity={i % 2 ? 0.94 : 1} />
      ))}
    </>
  );
}

function Rack() {
  const top = 150;
  return (
    <>
      <ellipse cx={BAR.x} cy={700} rx={235} ry={9} opacity={0.28} />
      <rect x={BAR.x - BAR.hook - 18} y={140} width={BAR.hook * 2 + 36} height={44} rx={5} fill="var(--rack-shade)" />
      <text x={BAR.x} y={169} textAnchor="middle" className="font-slab font-bold" fontSize={19} letterSpacing={4} fill="var(--paper)">
        FITNESS INSPIRED
      </text>
      {SIDES.map((side) => {
        const x = BAR.x + side * BAR.hook;
        return (
          <g key={side}>
            <rect x={x - 18} y={top} width={36} height={ROOM.floor - top} rx={3} fill="url(#rack)" />
            {Array.from({ length: 15 }, (_, hole) => (
              <circle key={hole} cx={x} cy={top + 26 + hole * 34} r={5} fill="var(--ink)" />
            ))}
            <rect x={x - 40} y={686} width={80} height={14} rx={4} fill="var(--ink)" />
          </g>
        );
      })}
    </>
  );
}

/** The bar with its plates, in the rack's hooks, which are at your height once that plate is on. `pressed`: what may move. */
function Barbell({ loaded, pressed }: { loaded: Value["key"][]; pressed: Value["key"][] }) {
  const isSet = loaded.includes("you");
  const degrees = useGlide(loaded.length * DEGREES_A_PAIR);
  const rise = Math.tan((degrees * Math.PI) / 180) * BAR.hook;
  const shaft = (up: number) => `M${-BAR.hook} ${-up}Q0 ${-rise - up} ${BAR.hook} ${-up}`;
  const onBar = loaded.map((key, slot) => ({ ...values.find((v) => v.key === key)!, slot })).reverse();
  return (
    <>
      <g transform={`translate(${BAR.x} ${BAR.y})`}>
        <g className="gym-hooks" data-set={isSet}>
          {SIDES.map((side) => (
            <g key={side} transform={`rotate(${degrees * side} ${BAR.hook * side} 0)`}>
              <rect x={side > 0 ? BAR.sleeve - 4 : -BAR.half} y={-11} width={BAR.half - BAR.sleeve + 4} height={22} rx={4} fill="url(#steel)" />
              {onBar.map((value) => (
                <g key={value.key} className="gym-slot" style={{ transform: `translateX(${side * value.slot * BAR.gap}px)` }}>
                  <g className={pressed.includes(value.key) ? "gym-slides" : undefined} style={{ "--from": `${side * (BAR.half - BAR.sleeve)}px` }}>
                    <EdgePlate color={value.accent} side={side} at={side * BAR.sleeve} radius={BAR.plate} thick={BAR.thick} />
                  </g>
                </g>
              ))}
              <rect x={side > 0 ? BAR.hook - 2 : -BAR.sleeve} y={-7} width={BAR.sleeve - BAR.hook + 2} height={14} fill="url(#steel)" />
              <rect x={side * (BAR.sleeve - 9) - 7} y={-15} width={14} height={30} rx={3} fill="url(#steel)" />
            </g>
          ))}
          <g fill="none">
            <path d={shaft(0)} stroke="var(--steel-shade)" strokeWidth={15} />
            <path d={shaft(1)} stroke="var(--steel)" strokeWidth={10} />
            <path d={shaft(3.5)} stroke="var(--paper)" strokeOpacity={0.75} strokeWidth={2.5} />
            <path d={shaft(0)} stroke="url(#grip)" strokeWidth={13} />
          </g>
          {SIDES.map((side) => (
            <path key={side} d={`M${side * BAR.hook - 21} -16v28q0 8 8 8h26q8 0 8-8v-20h-8v12h-26v-20z`} fill="var(--amber)" stroke="var(--amber-ink)" strokeWidth={1.5} />
          ))}
        </g>
      </g>
      {isSet && <TapeMeasure isPulled={pressed.includes("you")} />}
    </>
  );
}

/** From the floor up to the bar: it's set to fit whoever lifts it. `isPulled`: it's coming out of its case now. */
function TapeMeasure({ isPulled }: { isPulled: boolean }) {
  const [left, top, mouth] = [700, BAR.y - 10, 648];
  return (
    <>
      <clipPath id="gym-tape-out">
        <rect x={left - 8} y={top - 12} width={42} height={mouth - top + 12} />
      </clipPath>
      <g clipPath="url(#gym-tape-out)">
        <g className={isPulled ? "gym-pulls" : undefined}>
          <rect x={left} y={top} width={26} height={mouth - top} fill="var(--amber)" stroke="var(--amber-ink)" strokeWidth={1.5} />
          {Array.from({ length: 23 }, (_, i) => (
            <path key={i} d={`M${left} ${top + 20 + i * 12}h${i % 4 ? 9 : 18}`} stroke={i % 4 ? "var(--ink)" : "var(--coral-ink)"} strokeWidth={i % 4 ? 2 : 3.5} />
          ))}
          <path d={`M${left - 4} ${top - 8}h34v14h-34z`} fill="url(#steel)" stroke="var(--steel-shade)" />
        </g>
      </g>
      <rect x={left - 20} y={mouth - 6} width={62} height={50} rx={12} fill="var(--coral)" stroke="var(--coral-shade)" strokeWidth={2} />
      <circle cx={left + 11} cy={mouth + 20} r={14} fill="var(--coral-light)" stroke="var(--coral-shade)" strokeWidth={2} />
      <rect x={left - 4} y={mouth - 9} width={34} height={7} rx={2} fill="var(--ink)" />
    </>
  );
}

/** One of her certificates on the wall, with only what can be read from across the room. `after`: how many were hung before it. */
function Frame({ cert, y, after }: { cert: Certification; y: number; after: number }) {
  const middle = 164;
  return (
    <g className="gym-hangs gym-swings" style={{ "--swing": after ? "-5deg" : "6deg", "--after": `${after * 0.38}s`, transformOrigin: `${middle}px ${y - 22}px` }}>
      <path d={`M70 ${y + 4}L${middle} ${y - 22}L258 ${y + 4}`} fill="none" stroke="var(--stone)" strokeWidth={2.5} />
      <rect x={28} y={y} width={272} height={190} rx={4} fill="var(--coral-shade)" />
      <rect x={30} y={y + 2} width={268} height={186} rx={3} fill="none" stroke="var(--coral)" strokeWidth={2} />
      <rect x={40} y={y + 12} width={248} height={166} fill="var(--paper)" />
      <g transform={`translate(${middle} ${y + 56})`}>{SEALS[cert.icon]}</g>
      <g textAnchor="middle" className="font-heading font-black">
        <text x={middle} y={y + 124} fontSize={22} fill="var(--ink)">
          {site.trainerFullName}
        </text>
        <text x={middle} y={y + 153} fontSize={18} fill="var(--coral-ink)">
          {cert.title}
        </text>
      </g>
      <circle cx={middle} cy={y - 22} r={5} fill="url(#steel)" />
    </g>
  );
}

/** What stands over her name on each. */
const SEALS: Record<Certification["icon"], ReactNode> = {
  medal: (
    <>
      <path d="M-14 8L-20 36L-8 29L0 38L8 29L20 36L14 8Z" fill="var(--sky-deep)" />
      <circle r={25} fill="var(--amber)" stroke="var(--amber-ink)" strokeWidth={2} />
      <circle r={18} fill="var(--amber-light)" />
      <path d="M-9 0l6 7L10-7" fill="none" stroke="var(--amber-ink)" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  heart: (
    <>
      <path d="M0 32C-42 6-34-28-14-28C-6-28 0-22 0-16C0-22 6-28 14-28C34-28 42 6 0 32Z" fill="var(--coral)" stroke="var(--coral-shade)" strokeWidth={2} />
      <path d="M-26 0H-10L-4-12L4 12L9 0H26" fill="none" stroke="var(--paper)" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
};

/** Where a foot goes, pressed down in chalk. */
function Foot({ x, isLeft, after }: { x: number; isLeft: boolean; after: number }) {
  return (
    <g className="gym-steps" style={{ "--after": `${after * 0.42}s` }}>
      <g transform={`translate(${x} 742) scale(${isLeft ? 1 : -1} 1) skewX(-8)`} fill="none" stroke="var(--paper)" strokeLinecap="round">
        <path d="M-17-22Q-22-46 0-46T19-20Q20-6 14 2T12 20Q12 32-1 32T-15 20Q-15 8-16-4Z" strokeWidth={5} strokeDasharray="13 4 21 3" />
        <path d="M-9-30h18M-11-20h22M-11-10h21M-8 16h14" strokeWidth={3.4} strokeOpacity={0.85} />
      </g>
    </g>
  );
}

const Bench = () => (
  <>
    <rect x={922} y={199} width={176} height={14} rx={4} fill="var(--wood)" />
    <path d="M932 610h20l-6 92h-16ZM1070 610h20l4 92h-16Z" fill="var(--rack)" />
    <rect x={916} y={590} width={188} height={20} rx={4} fill="var(--wood)" />
    <rect x={916} y={604} width={188} height={6} fill="var(--wood-dark)" />
  </>
);

type Owned = { x: number; color: "coral" | "deep" };

/** A towel on its peg. `drops`: it's being hung up now. */
function Towel({ x, color, swings, drops = false }: Owned & { swings: boolean; drops?: boolean }) {
  const { face, side, shade } = shadesOf(color);
  const peg = 206;
  return (
    <>
      <g className={drops ? "gym-drops" : undefined}>
        <g className={swings ? "gym-swings" : undefined} style={{ "--swing": "15deg", transformOrigin: `${x}px ${peg}px` }}>
          <path d={`M${x - 30} 214Q${x} 198 ${x + 30} 214L${x + 35} 398Q${x + 18} 404 ${x} 399T${x - 34} 400Z`} fill={face} />
          <path d={`M${x - 30} 214Q${x - 22} 204 ${x - 12} 206Q${x - 18} 300 ${x - 14} 400L${x - 34} 400ZM${x + 30} 214Q${x + 22} 204 ${x + 13} 206Q${x + 18} 310 ${x + 14} 400L${x + 35} 398Z`} fill={side} />
          <path d={`M${x - 12} 208Q${x - 18} 300 ${x - 14} 399M${x + 13} 208Q${x + 18} 310 ${x + 14} 400`} stroke={shade} strokeOpacity={0.35} strokeWidth={3} fill="none" />
          <path d={`M${x - 33} 366Q${x} 372 ${x + 34} 365M${x - 33} 376Q${x} 382 ${x + 34} 375`} stroke="var(--paper)" strokeOpacity={0.85} strokeWidth={4} fill="none" />
        </g>
      </g>
      <circle cx={x} cy={peg} r={9} fill="url(#steel)" />
    </>
  );
}

/** A bottle on the bench. `lands`: it's being set down now, and its water sloshes until it's level. */
function Bottle({ x, color, lands }: Owned & { lands: boolean }) {
  const { face, side, shade } = shadesOf(color);
  const shape = `M${x - 22} 500Q${x - 22} 486 ${x - 12} 482H${x + 12}Q${x + 22} 486 ${x + 22} 500V582Q${x + 22} 590 ${x + 14} 590H${x - 14}Q${x - 22} 590 ${x - 22} 582Z`;
  return (
    <g className={lands ? "gym-lands" : undefined}>
      <clipPath id={`bottle-${color}`}>
        <path d={shape} />
      </clipPath>
      <g clipPath={`url(#bottle-${color})`}>
        <rect x={x - 24} y={480} width={48} height={112} fill="var(--sky-glow)" />
        <rect x={x - 50} y={514} width={100} height={110} fill={face} opacity={0.78} className={lands ? "gym-sloshes" : undefined} style={{ transformOrigin: `${x}px 514px` }} />
        <rect x={x - 16} y={486} width={7} height={98} rx={3} fill="var(--paper)" opacity={0.65} />
      </g>
      <path d={shape} fill="none" stroke={shade} strokeWidth={2.5} />
      <rect x={x - 14} y={466} width={28} height={17} rx={4} fill={side} />
      <path d={`M${x - 6} 466v-8h12v8`} fill={shade} />
    </g>
  );
}
