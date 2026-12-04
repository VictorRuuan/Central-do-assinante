import Image from "next/image";

export function VoyLogo({ size }: { size: number }) {
  return (
    <Image
      alt="VOY Internet"
      className="shrink-0"
      height={size}
      src="/voy-internet.png"
      width={size}
    />
  );
}
