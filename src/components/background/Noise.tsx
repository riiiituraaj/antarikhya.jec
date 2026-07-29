export default function Noise() {
  return (
    <div
      className="
      pointer-events-none
      absolute
      inset-0
      opacity-[0.02]
      mix-blend-soft-light
      "
      style={{
        backgroundImage:
          "url('/textures/noise.png')",
      }}
    />
  );
}