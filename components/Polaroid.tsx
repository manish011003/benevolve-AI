import Image from "next/image";

type PolaroidProps = {
  src: string;
  alt: string;
  caption: string;
  rotate: number;
  className?: string;
  width?: number;
};

export function Polaroid({
  src,
  alt,
  caption,
  rotate,
  className = "",
  width = 220,
}: PolaroidProps) {
  return (
    <figure
      className={`polaroid group p-2 pb-8 transition-transform duration-300 ease-out hover:z-20 ${className}`}
      style={
        {
          width,
          "--r": `${rotate}deg`,
        } as React.CSSProperties
      }
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-[8px] bg-[#ecece8]">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          sizes={`${width}px`}
        />
      </div>
      <figcaption className="font-hand absolute bottom-2 left-3 text-[18px] leading-none text-ink">
        {caption}
      </figcaption>
    </figure>
  );
}
