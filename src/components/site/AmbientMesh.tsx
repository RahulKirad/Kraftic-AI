export function AmbientMesh() {
  return (
    <div aria-hidden className="ambient-mesh pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="ambient-blob ambient-blob-a" />
      <div className="ambient-blob ambient-blob-b" />
      <div className="ambient-blob ambient-blob-c" />
      <div className="ambient-grid absolute inset-0 opacity-60" />
    </div>
  );
}