// SPDX-License-Identifier: Apache-2.0
import React from "react";
import { AbsoluteFill, Easing, OffthreadVideo, interpolate, staticFile, useCurrentFrame } from "remotion";
import timeline from "./timeline.json";

export const { fps, width, height, shots } = timeline;
export const duration = (shots.at(-1)!.start + shots.at(-1)!.duration) * fps;

const ink = "#0d1024";
const white = "#f8f6ff";
const lavender = "#c5b6ff";
const mint = "#9ff4d9";
const cyan = "#9bdbff";
const pink = "#ffafd9";
const muted = "#b6bad7";
const face = "'Sirocco Display', 'Segoe UI', sans-serif";
const out = Easing.bezier(.22, .73, .24, 1);
const settle = Easing.bezier(.34, 1.4, .44, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
type Ease = (value: number) => number;
type Point = readonly [number, number];
type ShotProps = { title: string };

function ramp(frame: number, from: number, span: number, easing: Ease = out) {
  return interpolate(frame, [from, from + span], [0, 1], { ...clamp, easing });
}

function mix(from: number, to: number, ratio: number) {
  return from + (to - from) * ratio;
}

const label = { fontFamily: face, fontWeight: 700, lineHeight: 1.11 } as const;

function Mark({ size = 110, draw = 1 }: { size?: number; draw?: number }) {
  return <svg width={size} height={size} viewBox="0 0 64 64" role="presentation">
    <rect width="64" height="64" rx="16" fill="#34236b" />
    <path d="M15 24h27a6.5 6.5 0 1 0-6.4-7.5M12 32h39M49 40H22a6.5 6.5 0 1 0 6.4 7.5" fill="none" stroke={mint} strokeLinecap="round" strokeWidth="4.5" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - draw}/>
    <path d="M27 24h15a6.5 6.5 0 0 0 0-13" fill="none" stroke={lavender} strokeLinecap="round" strokeWidth="4.5" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - draw}/>
  </svg>;
}

const iconPaths = {
  school: "M2 9l10-5 10 5-10 5-10-5Zm4 2v5c4 4 8 4 12 0v-5m4-2v7",
  eco: "M20 4C9 3 3 8 5 15c2 7 16 4 15-11ZM5 20c2-4 5-8 10-12",
  identity: "M8 8a4 4 0 1 1 8 0 4 4 0 0 1-8 0Zm-3 12v-1a7 7 0 0 1 14 0v1",
  flow: "M3 3h6v6H3zm12 12h6v6h-6zM9 6h6a3 3 0 0 1 3 3v6",
  record: "M4 6a8 3 0 1 0 16 0A8 3 0 1 0 4 6Zm0 0v12a8 3 0 1 0 16 0V6M4 12a8 3 0 0 0 16 0",
  file: "M6 3h8l4 4v14H6zM14 3v5h4M9.5 15l1.8 1.8 3.4-3.5",
  scan: "M9 3H4v5m11-5h5v5M9 21H4v-5m11 5h5v-5M7 12h10",
  lock: "M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 4v3",
  check: "m4 12 5 5L20 6",
  journal: "M6 3h13v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm2 5h7m-7 4h7m-7 4h5",
};
type IconName = keyof typeof iconPaths;

function Icon({ name, size, color }: { name: IconName; size: number; color: string }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" role="presentation"><path d={iconPaths[name]} /></svg>;
}

function Stage({ children, light = lavender }: React.PropsWithChildren<{ light?: string }>) {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ overflow: "hidden", backgroundColor: ink, color: white, fontFamily: "'Segoe UI', sans-serif" }}>
    <style>{`@font-face{font-family:'Sirocco Display';src:url('${staticFile("be-vietnam-pro-bold.ttf")}') format('truetype');font-weight:700;font-display:block}`}</style>
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 62% 36%, ${light}20, transparent 53%), radial-gradient(ellipse at 25% 85%, #1c355b, transparent 62%), linear-gradient(145deg,#101229,#0a0d1e 80%)` }} />
    <div style={{ position: "absolute", inset: "-100% -40% -70%", opacity: .25, backgroundImage: "linear-gradient(#b8baff32 1px,transparent 1px),linear-gradient(90deg,#b8baff32 1px,transparent 1px)", backgroundSize: "92px 92px", transform: `perspective(940px) rotateX(65deg) translateY(${35 + frame * .43}px)`, maskImage: "radial-gradient(ellipse at 53% 55%, black, transparent 66%)" }} />
    {children}
  </AbsoluteFill>;
}

function Letters({ text, frame, start, size, delay = 2.15 }: { text: string; frame: number; start: number; size: number; delay?: number }) {
  return <div style={{ ...label, display: "inline-flex", fontSize: size, whiteSpace: "pre", letterSpacing: "-.035em" }}>
    {Array.from(text).map((letter, index) => {
      const press = ramp(frame, start + index * delay, 13);
      return <span key={index} style={{ opacity: press, transform: `translateY(${(1 - press) * -23}px) scale(${1 + .44 * (1 - press)})`, transformOrigin: "bottom center", filter: press === 1 ? undefined : `blur(${(1 - press) * 5}px)` }}>{letter}</span>;
    })}
  </div>;
}

function SceneHeading({ title, text, frame, x = 124, y = 101, start = 6 }: { title: string; text: string; frame: number; x?: number; y?: number; start?: number }) {
  const p = ramp(frame, start, 19);
  return <div style={{ position: "absolute", left: x, top: y, opacity: p, transform: `translateY(${(1 - p) * 23}px)` }}>
    <div style={{ ...label, fontSize: 72, letterSpacing: "-.04em" }}>{title}</div>
    <div style={{ color: muted, fontSize: 36, marginTop: 12 }}>{text}</div>
  </div>;
}

function Line({ d, amount, color = mint, width = 4, opacity = 1 }: { d: string; amount: number; color?: string; width?: number; opacity?: number }) {
  return <path d={d} fill="none" stroke={color} strokeWidth={width} opacity={opacity} strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - amount} />;
}

function Opening({ title }: ShotProps) {
  const f = useCurrentFrame();
  const unveil = ramp(f, 3, 44);
  const focus = ramp(f, 15, 35);
  const leave = ramp(f, 104, 16, Easing.in(Easing.cubic));
  const rings = [106, 156, 218, 303, 389];
  return <Stage light={cyan}>
    <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", transform: `scale(${mix(.88, 1.03, unveil) + leave * 1.5}) translateY(${leave * 45}px)` }}>
      {rings.map((radius, index) => <ellipse key={radius} cx="960" cy="444" rx={radius * 1.65} ry={radius * .56}
        transform={`rotate(${-18 + index * 7 + f * .10}, 960, 444)`} fill="none" stroke={index % 2 ? lavender : mint} strokeWidth={index === 1 ? 2.7 : 1.2} opacity={.47 - index * .068}
        pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - ramp(f, index * 2, 35))} />)}
    </svg>
    <div style={{ position: "absolute", left: 0, right: 0, top: 265, textAlign: "center", opacity: 1 - leave, transform: `translateY(${-45 * leave}px) scale(${1 - .11 * leave})` }}>
      <div style={{ display: "inline-block", opacity: focus, transform: `perspective(880px) rotateY(${(1 - focus) * -36}deg) scale(${mix(.66, 1, focus)})`, boxShadow: "0 25px 65px #0007", borderRadius: 37 }}>
        <Mark size={158} draw={ramp(f, 10, 30)} />
      </div>
      <div style={{ marginTop: 24 }}><Letters text={title} frame={f} start={34} size={136} /></div>
      <div style={{ color: mint, fontSize: 35, marginTop: 19, opacity: ramp(f, 57, 18) }}>Một lõi, nhiều ứng dụng.</div>
    </div>
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 46%, #ddf6ff 0%, #9e9cf5 24%, transparent 68%)", opacity: .44 * leave, pointerEvents: "none" }} />
  </Stage>;
}

const pieces = [
  { name: "SchoolOps", tech: "Vận hành trường", icon: "school", color: lavender, x: 125, y: 386 },
  { name: "Eco-Track", tech: "Chất lượng không khí", icon: "eco", color: mint, x: 125, y: 570 },
  { name: "Định danh", tech: "Keycloak", icon: "identity", color: lavender, x: 1420, y: 280 },
  { name: "Workflow BPMN", tech: "Flowable", icon: "flow", color: cyan, x: 1420, y: 424 },
  { name: "Bản ghi", tech: "PostgreSQL", icon: "record", color: pink, x: 1420, y: 568 },
  { name: "Kiểm dịch tệp", tech: "SeaweedFS · ClamAV", icon: "file", color: mint, x: 1420, y: 712 },
] as const;

function Tile({ name, tech, icon, color }: typeof pieces[number]) {
  return <div style={{ height: "100%", width: "100%", boxSizing: "border-box", display: "flex", alignItems: "center", gap: 17, padding: "20px 15px", borderRadius: 22, border: `1px solid ${color}a0`, background: `linear-gradient(145deg,${color}25,#181c37 67%)`, boxShadow: "0 13px 23px #0305149c,inset 0 1px 1px #ffffff2e" }}>
    <div style={{ flex: "0 0 auto", display: "grid", placeItems: "center", width: 58, height: 58, borderRadius: 15, background: `${color}23` }}><Icon name={icon} size={39} color={color} /></div>
    <div><div style={{ ...label, fontSize: 31, whiteSpace: "nowrap" }}>{name}</div><div style={{ fontSize: 24, color: muted, marginTop: 5, whiteSpace: "nowrap" }}>{tech}</div></div>
  </div>;
}

function Architecture({ title }: ShotProps) {
  const f = useCurrentFrame();
  const shift = ramp(f, 32, 63, Easing.inOut(Easing.cubic));
  const orbit = ramp(f, 0, 39, Easing.inOut(Easing.sin));
  const anticipation = ramp(f, 29, 17, Easing.out(Easing.quad)) * (1 - ramp(f, 46, 9));
  const lines = ramp(f, 89, 44, Easing.inOut(Easing.cubic));
  const moduleIn = ramp(f, 44, 33, settle);
  const placements = [46, 63, 78, 91, 101, 109];
  return <Stage>
    <AbsoluteFill style={{ transformStyle: "preserve-3d", transform: `perspective(1850px) translateY(${68 * (1 - shift)}px) rotateX(${(32 - orbit * 10) * (1 - shift)}deg) rotateY(${(-22 + 40 * orbit) * (1 - shift)}deg) scale(${mix(1.48, 1, shift)})` }}>
      <div style={{ position: "absolute", left: 94, top: 237, width: 1730, height: 636, borderRadius: 37, background: "linear-gradient(135deg,#29284d,#151a32 67%)", opacity: ramp(f, 20, 53), border: "1px solid #7e83af74", boxShadow: "0 30px 80px #05061899" }} />
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Line d="M485 447H560Q615 447 615 500V529H737" amount={lines} color={lavender} />
        <Line d="M485 631H560Q615 631 615 585V529" amount={lines} />
        <Line d="M1170 529H1305V341H1420M1305 485H1420M1305 529V773H1420M1305 629H1420" amount={lines} color={cyan} />
      </svg>
      <div style={{ position: "absolute", left: 737, top: 424, width: 433, height: 210, borderRadius: 29, border: "2px solid #c5b6ff96", background: "linear-gradient(150deg,#403071,#1f2d50)", boxShadow: "0 20px 50px #0b0d23a0", display: "grid", alignContent: "center", justifyItems: "center", gap: 10, opacity: Math.min(1, moduleIn), transform: `translateZ(${(1 - moduleIn) * 110}px) scale(${.8 + .2 * moduleIn})` }}>
        <Mark size={56} /><strong style={{ ...label, fontSize: 38 }}>Sirocco Core</strong><span style={{ color: lavender, fontSize: 29 }}>APISIX · Connector v2</span>
      </div>
      {pieces.map((item, index) => {
        const cue = placements[index];
        const air = ramp(f, cue, 18, Easing.bezier(.3, 0, .2, 1));
        const press = ramp(f, cue + 18, 5);
        const z = (1 - air) * ((pieces.length - index) * 12 - anticipation * 35) + Math.sin(Math.PI * air) * 160;
        const x = mix(842 + (index - 2) * 3 - anticipation * 28, item.x, air);
        const y = mix(467 + index * 4 + anticipation * 22, item.y, air);
        return <div key={item.name} style={{ position: "absolute", width: 360, height: 122, left: x, top: y, transform: `translateZ(${z}px) rotateZ(${(1 - air) * (12 - index * 3)}deg) scale(${air < 1 ? 1 + Math.sin(Math.PI * air) * .08 : 1 - .014 * (1 - press)})`, zIndex: 12 + index }}>
          <Tile {...item} />
        </div>;
      })}
    </AbsoluteFill>
    <SceneHeading title={title} text="Mỗi ứng dụng giữ dữ liệu và nghiệp vụ riêng." frame={f} start={92} />
    <div style={{ position: "absolute", bottom: 93, left: 125, color: mint, fontSize: 31, opacity: ramp(f, 125, 18) }}>Connector v2 kiểm tra quyền của từng ứng dụng.</div>
  </Stage>;
}

const gates = [
  { x: 294, title: "Cách ly", note: "SeaweedFS", icon: "lock", color: lavender },
  { x: 745, title: "Kiểm dịch", note: "ClamAV", icon: "scan", color: cyan },
  { x: 1196, title: "Vùng sạch", note: "Xác minh lại tệp", icon: "check", color: mint },
  { x: 1647, title: "Biên nhận quét", note: "Mã băm SHA-256", icon: "journal", color: mint },
] as const;

function FilePacket({ x, y, color, size = 91, opacity = 1, rotation = 0 }: { x: number; y: number; color: string; size?: number; opacity?: number; rotation?: number }) {
  return <div style={{ position: "absolute", left: x, top: y, width: size, height: size + 18, display: "grid", placeItems: "center", opacity, transform: `translate(-50%,-50%) rotate(${rotation}deg)`, borderRadius: size / 5, border: `2px solid ${color}`, background: `linear-gradient(155deg,${color}5c,#1d2850)`, boxShadow: "0 16px 30px #0008" }}>
    <Icon name="file" size={size * .55} color={color} />
  </div>;
}

function Quarantine({ title }: ShotProps) {
  const f = useCurrentFrame();
  const rail = ramp(f, 4, 43, Easing.inOut(Easing.cubic));
  const x = interpolate(f, [0, 23, 57, 83, 114, 145, 176], [72, 294, 745, 745, 1196, 1647, 1647], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const y = 515 - Math.sin(Math.PI * Math.min(1, f / 146)) * 12;
  const beam = ramp(f, 56, 25, Easing.linear);
  const seal = ramp(f, 147, 17, settle);
  return <Stage light={mint}>
    <SceneHeading title={title} text="Tệp sạch mới được cấp biên nhận quét." frame={f} />
    <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
      <path d="M30 515H1890" stroke="#6d79b052" strokeWidth="8" />
      <Line d="M30 515H1890" amount={rail} color={lavender} width={4} opacity={.79} />
      {gates.map((gate, i) => <g key={gate.title} opacity={ramp(f, 6 + i * 7, 31)}>
        <ellipse cx={gate.x} cy="570" rx="111" ry="44" fill="none" stroke={`${gate.color}44`} strokeWidth="2" />
        <path d={`M${gate.x - 112} 559V449Q${gate.x - 112} 394 ${gate.x - 56} 394H${gate.x + 56}Q${gate.x + 112} 394 ${gate.x + 112} 449V559`} fill="none" stroke={gate.color} strokeWidth={x > gate.x - 30 ? 4 : 2} opacity={x > gate.x - 30 ? .8 : .39}/>
      </g>)}
    </svg>
    {gates.map((gate, i) => {
      const show = ramp(f, 10 + i * 9, 22);
      return <div key={gate.title} style={{ position: "absolute", left: gate.x - 188, top: 648, width: 376, textAlign: "center", opacity: show, transform: `translateY(${(1 - show) * 24}px)` }}>
        <div style={{ ...label, fontSize: 43, color: gate.color }}>{gate.title}</div>
        <div style={{ marginTop: 8, color: muted, fontSize: 30 }}>{gate.note}</div>
      </div>;
    })}
    <FilePacket x={x} y={y} color={f >= 105 ? mint : lavender} rotation={Math.sin(f * .11) * (f > 145 ? 0 : 7)} opacity={1 - ramp(f, 146, 13)} />
    {f >= 56 && f <= 88 && <div style={{ position: "absolute", left: 652, top: 446 + 150 * beam, width: 185, height: 4, background: cyan, boxShadow: "0 0 24px #9bdbff", opacity: Math.sin(Math.PI * ramp(f, 56, 32)) }} />}
    <div style={{ position: "absolute", left: 1588, top: 453, width: 118, height: 118, borderRadius: 27, background: "#244c4b", border: `2px solid ${mint}`, display: "grid", placeItems: "center", transform: `scale(${seal})`, opacity: Math.min(1, seal) }}><Icon name="journal" size={68} color={mint} /></div>
    <div style={{ position: "absolute", top: 868, left: 0, right: 0, textAlign: "center", color: mint, fontSize: 34, opacity: ramp(f, 151, 19) }}>VerifiedScanReceipt</div>
  </Stage>;
}

function Recovery({ title }: ShotProps) {
  const f = useCurrentFrame();
  const disconnect = ramp(f, 27, 12);
  const retry = ramp(f, 50, 46, Easing.inOut(Easing.cubic));
  const confirm = ramp(f, 94, 15, settle);
  const first = ramp(f, 8, 20, Easing.inOut(Easing.cubic));
  return <Stage light={pink}>
    <SceneHeading title={title} text="Eco-Track tra journal bằng cùng operationId." frame={f} />
    <div style={{ position: "absolute", inset: "315px 110px 240px", borderRadius: 34, border: "1px solid #9f91d66f", background: "linear-gradient(135deg,#23213c,#16192fe6)", boxShadow: "0 30px 80px #05061899" }} />
    <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
      <Line d="M525 495H1388" amount={ramp(f, 4, 28)} color={pink} opacity={.7 - disconnect * .56} />
      <Line d="M525 508Q650 508 650 620Q650 672 743 672H1180Q1270 672 1270 620Q1270 508 1386 508" amount={retry} color={mint} />
      <path d="M941 467l40 53m0-53-40 53" fill="none" stroke={pink} strokeWidth="7" strokeLinecap="round" opacity={disconnect * (1 - confirm * .7)} />
      <circle cx={mix(516, 948, first)} cy="495" r={13 - disconnect * 9} fill={pink} opacity={1 - disconnect} />
    </svg>
    {[{ x: 183, text: "Eco-Track", sub: "Yêu cầu đã lưu", color: mint, icon: "eco" }, { x: 1392, text: "Core", sub: "Journal thao tác", color: lavender, icon: "journal" }].map((item) =>
      <div key={item.text} style={{ position: "absolute", left: item.x, top: 428, width: 343, height: 140, padding: 20, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 15, border: `1px solid ${item.color}8e`, borderRadius: 23, background: "#212342" }}>
        <Icon name={item.icon as IconName} size={56} color={item.color} /><div><div style={{ ...label, fontSize: 38 }}>{item.text}</div><div style={{ fontSize: 26, color: muted }}>{item.sub}</div></div>
      </div>
    )}
    <div style={{ position: "absolute", top: 555, left: 0, right: 0, textAlign: "center", fontSize: 32, color: pink, opacity: disconnect * (1 - ramp(f, 48, 12)) }}>Phản hồi bị gián đoạn</div>
      <div style={{ position: "absolute", top: 640, left: 651, width: 618, textAlign: "center", fontSize: 32, color: mint, background: "#1b2940", paddingBlock: 10, opacity: ramp(f, 60, 13) }}>Tra trạng thái bằng operationId</div>
    <div style={{ position: "absolute", top: 795, left: 0, right: 0, textAlign: "center", ...label, fontSize: 43, opacity: Math.min(1, confirm), color: mint, transform: `translateY(${(1 - confirm) * 30}px)` }}>Khôi phục kết quả đã ghi.</div>
  </Stage>;
}

function Onboarding({ title }: ShotProps) {
  const f = useCurrentFrame();
  const arrive = ramp(f, 0, 29, Easing.bezier(.3, 0, .2, 1));
  const pan = ramp(f, 31, 141, Easing.inOut(Easing.sin));
  const steps = [
    { text: "Chọn dịch vụ cần dùng", cue: 19 },
    { text: "Nhận client và quyền", cue: 66 },
    { text: "Xác minh kết nối", cue: 135 },
  ];
  return <Stage light={cyan}>
    <div style={{ position: "absolute", left: 119, top: 243, width: 580, ...label, fontSize: 70, letterSpacing: "-.035em", opacity: arrive }}>{title}</div>
    <div style={{ position: "absolute", left: 119, top: 446, width: 540, display: "grid", gap: 13 }}>
      {steps.map((step, index) => {
        const land = ramp(f, step.cue, 13, Easing.bezier(.5, 0, .8, .75));
        const press = ramp(f, step.cue + 13, 4);
        const seam = ramp(f, step.cue + 13, 6) * (1 - ramp(f, step.cue + 16, 9));
        return <div key={step.text} style={{ height: 78, borderRadius: 15, border: "1px dashed #8e95bc70", position: "relative" }}>
          <div style={{ position: "absolute", inset: 0, overflow: "hidden", borderRadius: 14, display: "flex", alignItems: "center", gap: 17, paddingInline: 13, opacity: ramp(f, step.cue, 5), color: white, background: "linear-gradient(110deg,#31315c,#232d4d)", transform: `perspective(900px) translateY(${(1 - land) * -95}px) rotateX(${(1 - land) * 16}deg) scale(${1 + .06 * (1 - land) - .005 * (1 - press)})` }}>
            <span style={{ width: 46, height: 46, flex: "none", borderRadius: 12, background: "#a4dff526", color: mint, display: "grid", placeItems: "center", fontSize: 31, fontWeight: 700 }}>{index + 1}</span>
            <span style={{ ...label, fontSize: 31 }}>{step.text}</span>
            {seam > 0 && <span style={{ position: "absolute", bottom: 0, left: `${50 * (1 - seam)}%`, width: `${100 * seam}%`, height: 3, background: mint, opacity: seam }} />}
          </div>
        </div>;
      })}
    </div>
    <div style={{ position: "absolute", width: 1146, height: 656, left: 680, top: 188, padding: 14, boxSizing: "border-box", borderRadius: 30, background: "#251e49", border: "2px solid #c4b7f89e", boxShadow: "0 30px 90px #080a1ccc", overflow: "hidden", transform: `perspective(1800px) translateX(${(1 - arrive) * 740}px) rotateY(${(1 - arrive) * -27 + 3 * (1 - pan)}deg) rotateX(${4 * (1 - pan)}deg) scale(${mix(.94, 1, ramp(f, 0, 153, Easing.inOut(Easing.sin)))})` }}>
      <div style={{ position: "absolute", inset: 13, borderRadius: 18, overflow: "hidden", background: "#171a34" }}>
        <OffthreadVideo src={staticFile("generated/onboarding-motion.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.015 + pan * .047}) translateY(${-12 * pan}px)` }} />
      </div>
    </div>
    <div style={{ position: "absolute", left: 706, top: 877, color: muted, fontSize: 31, opacity: ramp(f, 23, 17) }}>Ghi hình trực tiếp công cụ tích hợp của Sirocco Core</div>
  </Stage>;
}

const ensemble = [
  { name: "SchoolOps", icon: "school", color: lavender, to: [292, 319], from: [-270, 20], turn: -7 },
  { name: "Eco-Track", icon: "eco", color: mint, to: [1601, 319], from: [2220, -5], turn: 8 },
  { name: "Định danh", icon: "identity", color: lavender, to: [283, 773], from: [-450, 1130], turn: 8 },
  { name: "Workflow BPMN", icon: "flow", color: cyan, to: [621, 902], from: [345, 1360], turn: -4 },
  { name: "Bản ghi", icon: "record", color: pink, to: [1287, 902], from: [1480, 1390], turn: 5 },
  { name: "Kiểm dịch tệp", icon: "file", color: mint, to: [1627, 773], from: [2190, 1130], turn: -5 },
] satisfies { name: string; icon: IconName; color: string; to: Point; from: Point; turn: number }[];

function Closing({ title }: ShotProps) {
  const f = useCurrentFrame();
  const crane = ramp(f, 0, 44, Easing.bezier(.3, 0, .2, 1));
  const pull = ramp(f, 62, 88, Easing.inOut(Easing.sin));
  const stepBack = ramp(f, 49, 15);
  const brand = ramp(f, 41, 18, settle);
  const rule = ramp(f, 77, 18);
  const sweep = ramp(f, 2, 26, Easing.inOut(Easing.cubic));
  return <Stage light={lavender}>
    <AbsoluteFill style={{ transform: `perspective(1400px) rotateX(${4 * (1 - crane)}deg) scale(${1.06 - .06 * crane + .025 * pull})` }}>
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: .45 }}>
        <ellipse cx="960" cy="561" rx="775" ry="359" fill="none" stroke={lavender} strokeWidth="1.7" transform="rotate(-9 960 561)" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - ramp(f, 13, 53)}/>
        <ellipse cx="960" cy="561" rx="815" ry="382" fill="none" stroke={mint} strokeWidth="1.2" transform="rotate(8 960 561)" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - ramp(f, 22, 49)}/>
      </svg>
      {ensemble.map((item, index) => {
        const cue = 4 + index * 5;
        const land = ramp(f, cue, 18, settle);
        return <div key={item.name} style={{ position: "absolute", display: "flex", alignItems: "center", gap: 13, width: 278, height: 78, justifyContent: "center", left: mix(item.from[0], item.to[0], land), top: mix(item.from[1], item.to[1], land), opacity: ramp(f, cue, 8) * (1 - .12 * stepBack), transform: `translate(-50%,-50%) rotate(${item.turn * (2 - land) / 2}deg) scale(${1 + (1 - land) * .16})`, borderRadius: 19, border: `1px solid ${item.color}9e`, background: `linear-gradient(135deg,${item.color}35,#1b2344)`, boxShadow: "0 18px 30px #04051593" }}>
          <Icon name={item.icon} size={35} color={item.color}/><span style={{ ...label, fontSize: 28 }}>{item.name}</span>
        </div>;
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 291, textAlign: "center" }}>
        <div style={{ opacity: Math.min(1, brand), transform: `scale(${brand})` }}><Mark size={119} /></div>
        <div style={{ marginTop: 18 }}><Letters text={title} frame={f} start={46} size={126} delay={1.9} /></div>
        <div style={{ width: `${600 * rule}px`, height: 2, margin: "28px auto 0", background: "linear-gradient(90deg,transparent,#9ff4d9,transparent)" }} />
        <div style={{ marginTop: 24, fontSize: 38, opacity: ramp(f, 80, 18), color: mint }}>Khám phá kiến trúc. Chạy thử từ mã nguồn.</div>
        <div style={{ marginTop: 17, color: muted, fontSize: 31, opacity: ramp(f, 96, 18) }}>OLP Phần mềm nguồn mở 2026 · Apache-2.0</div>
      </div>
    </AbsoluteFill>
    <AbsoluteFill style={{ background: `linear-gradient(112deg,transparent ${sweep * 145 - 35}%, #c9b7ff ${sweep * 145 - 17}%, transparent ${sweep * 145}%)`, opacity: .17 * Math.sin(Math.PI * sweep), pointerEvents: "none" }} />
  </Stage>;
}

export const scenes = { opening: Opening, routing: Architecture, quarantine: Quarantine, journal: Recovery, onboarding: Onboarding, closing: Closing };
