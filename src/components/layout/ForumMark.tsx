import Image from "next/image";

export default function ForumMark({ loading }: { loading?: "lazy" | "eager" }) {
  return (
    <Image
      src="/logos/antarikhya-mark.webp"
      width={53}
      height={38}
      className="forum-mark"
      loading={loading}
      alt=""
      unoptimized
    />
  );
}
