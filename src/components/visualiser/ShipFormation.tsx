import { assetUrl } from '@/data/loader';

interface ShipFormationProps {
  texture: string;
  name: string;
  cols: number;
  rows: number;
  rotationDeg: number;
  scaleX: number;
  scaleY: number;
  cellWidth: number;
  cellHeight: number;
}

/** Renders a cols x rows ship formation inside a GridTile */
export function ShipFormation({
  texture,
  name,
  cols,
  rows,
  rotationDeg,
  scaleX,
  scaleY,
  cellWidth,
  cellHeight,
}: ShipFormationProps) {
  const totalShips = cols * rows;
  const imgSrc = assetUrl(texture);
  return (
    <div
      className="pointer-events-none grid"
      style={{
        gridTemplateColumns: `repeat(${cols}, ${cellWidth}px)`,
        gridTemplateRows: `repeat(${rows}, ${cellHeight}px)`,
      }}
    >
      {Array.from({ length: totalShips }, (_, index) => (
        <div key={index} className="relative flex items-center justify-center">
          <img
            src={imgSrc}
            alt={name}
            draggable={false}
            className="absolute max-w-none"
            style={{
              transform: `scale(${scaleX}, ${scaleY}) rotate(${rotationDeg}deg)`,
            }}
          />
        </div>
      ))}
    </div>
  );
}
