/**
 * Fixed full-screen animated background: three blurred colour blobs drifting
 * slowly over a faint grid, with a vignette so text stays readable.
 */
export default function Aurora() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-void">
      <div
        className="aurora-blob"
        style={{
          width: "46vw",
          height: "46vw",
          left: "-8vw",
          top: "-14vw",
          background: "#4f46e5",
          animation: "drift-a 26s ease-in-out infinite",
        }}
      />
      <div
        className="aurora-blob"
        style={{
          width: "40vw",
          height: "40vw",
          right: "-10vw",
          top: "8vh",
          background: "#06b6d4",
          animation: "drift-b 32s ease-in-out infinite",
        }}
      />
      <div
        className="aurora-blob"
        style={{
          width: "34vw",
          height: "34vw",
          left: "30vw",
          bottom: "-16vw",
          background: "#c026d3",
          opacity: 0.32,
          animation: "drift-c 38s ease-in-out infinite",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse at center, transparent 40%, #07080d 95%)" }}
      />
    </div>
  );
}
