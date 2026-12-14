import Image from "next/image";

/**
 * A2Z Contracting LLC's logo, from the client's file (public/brand/):
 * - dark: red roof + A2Z, bone CONTRACTING LLC, for coal backgrounds
 * - light: red + ink, as supplied, for bone/paper backgrounds
 * - mark: red roof + A2Z only, for small spots (its type is too small to
 *   read under ~120px wide in the full logo)
 */
const FILES = {
  dark: { src: "/brand/logo-dark.png", width: 1019, height: 709 },
  light: { src: "/brand/logo-light.png", width: 1019, height: 709 },
  mark: { src: "/brand/mark.png", width: 1017, height: 475 },
} as const;

export default function Logo({
  variant,
  className,
  alt = "A2Z Contracting LLC",
  sizes = "240px",
  priority = false,
}: {
  variant: keyof typeof FILES;
  className?: string;
  /** "" when the name is already written next to it */
  alt?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const file = FILES[variant];
  return <Image src={file.src} width={file.width} height={file.height} alt={alt} sizes={sizes} priority={priority} className={className} />;
}
