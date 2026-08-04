import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};

export function FittedImage({ src, alt, sizes, priority = false, className = "" }: Props) {
  return (
    <>
      <Image
        src={src}
        alt=""
        aria-hidden
        fill
        sizes="128px"
        quality={75}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        className="scale-125 object-cover blur-2xl saturate-150"
      />
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        quality={90}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        className={`object-contain ${className}`}
      />
    </>
  );
}
