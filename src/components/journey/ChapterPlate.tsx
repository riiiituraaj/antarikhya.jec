const images = {
  moon: "/textures/moon/lunar-disc.webp",
  saturn: "/textures/saturn/saturn-disc.webp",
  horizon: "/textures/sky/event-horizon.webp",
};

// Desktop composes these bodies in its persistent scene. A one-pixel transparent
// source keeps narrow-screen artwork out of the desktop request waterfall.
export default function ChapterPlate({ body }: { body: keyof typeof images }) {
  return (
    <picture className={`chapter-plate chapter-plate--${body}`}>
      <source media="(max-width: 760px)" srcSet={images[body]} />
      <img
        src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
        width={700}
        height={700}
        alt=""
        loading="lazy"
        decoding="async"
      />
    </picture>
  );
}
