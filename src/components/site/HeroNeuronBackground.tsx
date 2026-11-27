/** Neural mesh behind the home hero banner — animates on hero hover */

const NODES: { x: number; y: number; r: number }[] = [
  { x: 88, y: 58, r: 3.2 },
  { x: 198, y: 42, r: 2.8 },
  { x: 318, y: 72, r: 3.1 },
  { x: 438, y: 48, r: 3.4 },
  { x: 558, y: 86, r: 2.9 },
  { x: 678, y: 52, r: 3.2 },
  { x: 798, y: 78, r: 2.7 },
  { x: 912, y: 62, r: 3.1 },
  { x: 1028, y: 92, r: 2.8 },
  { x: 148, y: 188, r: 2.6 },
  { x: 268, y: 168, r: 3 },
  { x: 388, y: 212, r: 2.8 },
  { x: 508, y: 182, r: 3.2 },
  { x: 628, y: 228, r: 2.7 },
  { x: 748, y: 198, r: 3.1 },
  { x: 868, y: 242, r: 2.6 },
  { x: 988, y: 208, r: 2.9 },
  { x: 228, y: 298, r: 2.5 },
  { x: 448, y: 328, r: 2.7 },
  { x: 668, y: 288, r: 3 },
  { x: 868, y: 318, r: 2.5 },
  { x: 338, y: 385, r: 2.4 },
  { x: 558, y: 408, r: 2.6 },
  { x: 778, y: 372, r: 2.5 },
  { x: 168, y: 418, r: 2.3 },
  { x: 448, y: 432, r: 2.4 },
  { x: 888, y: 425, r: 2.3 },
];

const EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8],
  [0, 9], [1, 10], [2, 11], [3, 12], [4, 13], [5, 14], [6, 15], [7, 16], [8, 16],
  [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16],
  [9, 17], [10, 17], [11, 18], [12, 18], [13, 19], [14, 19], [15, 20], [16, 20],
  [17, 18], [18, 19], [19, 20],
  [17, 21], [18, 21], [19, 22], [20, 23], [21, 22], [22, 23],
  [17, 24], [21, 24], [22, 25], [23, 25], [24, 25], [25, 26],
  [3, 13], [5, 14], [2, 10], [6, 15],
];

export function HeroNeuronBackground() {
  return (
    <div className="av-hero__neuron" aria-hidden>
      <svg className="av-hero__neuron-svg" viewBox="0 0 1120 460" preserveAspectRatio="xMidYMid slice">
        <g className="av-hero__neuron-links">
          {EDGES.map(([a, b], i) => {
            const n0 = NODES[a];
            const n1 = NODES[b];
            if (!n0 || !n1) return null;
            return (
              <line
                key={`${a}-${b}-${i}`}
                className="av-hero__neuron-link"
                x1={n0.x}
                y1={n0.y}
                x2={n1.x}
                y2={n1.y}
                style={{ animationDelay: `${(i % 8) * 0.16}s` }}
              />
            );
          })}
        </g>
        <g className="av-hero__neuron-nodes">
          {NODES.map((node, i) => (
            <circle
              key={i}
              className="av-hero__neuron-node"
              cx={node.x}
              cy={node.y}
              r={node.r}
              style={{ animationDelay: `${(i % 6) * 0.2}s` }}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}