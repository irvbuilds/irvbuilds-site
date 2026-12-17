/** 7x7 pixel-art icons from the retro mockup. Decorative: hidden from screen readers. */
function PixelSvg({ rows }: { rows: readonly string[] }) {
  const rects = rows.flatMap((row, y) =>
    [...row].flatMap((c, x) => (c === "#" ? [<rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} />] : [])),
  );
  return (
    <svg viewBox="0 0 7 7" aria-hidden="true" shapeRendering="crispEdges">
      {rects}
    </svg>
  );
}

const X_ROWS = ["##...##", "##...##", ".##.##.", "..###..", ".##.##.", "##...##", "##...##"];
const PLAY_ROWS = ["#......", "###....", "#####..", "#######", "#####..", "###....", "#......"];

export function XIcon() {
  return <PixelSvg rows={X_ROWS} />;
}

export function PlayIcon() {
  return <PixelSvg rows={PLAY_ROWS} />;
}

/** Pixel robot: antenna, head with two eyes, body and arms. */
const BOT_ROWS = ["...#...", ".#####.", ".#.#.#.", ".#####.", "#######", ".#####.", ".#...#."];

export function BotIcon() {
  return <PixelSvg rows={BOT_ROWS} />;
}
