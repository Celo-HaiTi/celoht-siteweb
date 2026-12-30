"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { assetPath } from "@/lib/constants";
import { getLocaleFromPathname, translateText } from "@/lib/i18n";

const photos = [
  {
    src: "/nursery-rows.webp",
    alt: "Rows of young seedlings growing in organized nursery beds.",
    label: "Nursery beds",
    className: "min-h-[22rem] md:col-span-7 md:row-span-2 md:min-h-[27rem]",
    sizes: "(max-width: 767px) 100vw, 58vw",
  },
  {
    src: "/nursery-seedlings-bags.webp",
    alt: "Young tree seedlings growing in individual nursery bags.",
    label: "Seedlings in grow bags",
    className: "min-h-[15rem] sm:col-span-2 md:col-span-2",
    sizes: "(max-width: 767px) 100vw, 40vw",
  },
  {
    src: "/nursery-seedling-detail.webp",
    alt: "A close view of young green seedlings.",
    label: "Seedling detail",
    className: "min-h-[11rem]",
    sizes: "(max-width: 767px) 50vw, 20vw",
  },
  {
    src: "/nursery-prepared-ground.webp",
    alt: "Prepared soil marked out for planting.",
    label: "Prepared planting area",
    className: "min-h-[11rem]",
    sizes: "(max-width: 767px) 50vw, 20vw",
  },
];

type Props = {
  simple?: boolean;
};

export function NurseryPhotoGallery({ simple = false }: Props) {
  const locale = getLocaleFromPathname(usePathname());
  const [featurePhoto, ...detailPhotos] = photos;

  return (
    <div
      role="group"
      aria-label={translateText("CeloHT nursery photo gallery", locale)}
      className={`relative mt-9 overflow-hidden ${
        simple
          ? ""
          : "rounded-[2rem] border border-forest-400/20 bg-[radial-gradient(circle_at_8%_0%,rgba(111,196,155,0.12),transparent_32%),linear-gradient(145deg,rgba(18,45,57,0.9),rgba(7,21,37,0.98))] p-3 shadow-[0_28px_80px_rgba(1,8,18,0.32)] sm:p-4"
      }`}
    >
      {!simple && (
        <div
          className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-forest-400/10 blur-3xl"
          aria-hidden="true"
        />
      )}
      <div className="relative grid gap-3 md:grid-cols-12">
        <figure
          className={`group relative isolate overflow-hidden ${
            simple ? "" : "rounded-[1.5rem] border border-white/10"
          } ${featurePhoto.className}`}
        >
          <Image
            src={assetPath(featurePhoto.src)}
            alt={translateText(featurePhoto.alt, locale)}
            fill
            sizes={featurePhoto.sizes}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/10 to-transparent"
            aria-hidden="true"
          />
          <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
            <span
              className={`font-mono text-[0.62rem] uppercase tracking-[0.16em] text-forest-100 ${
                simple
                  ? ""
                  : "inline-flex rounded-full border border-forest-300/30 bg-navy-950/55 px-3 py-1 backdrop-blur-md"
              }`}
            >
              {translateText(featurePhoto.label, locale)}
            </span>
            <p className="mt-3 max-w-lg font-display text-lg font-semibold leading-snug text-white sm:text-xl">
              {translateText(featurePhoto.alt, locale)}
            </p>
          </figcaption>
        </figure>

        <div className="grid gap-3 sm:grid-cols-2 md:col-span-5 md:grid-cols-2">
          {detailPhotos.map((photo) => (
            <figure
              key={photo.src}
              className={`group relative isolate overflow-hidden ${
                simple ? "" : "rounded-[1.35rem] border border-white/10"
              } ${photo.className}`}
            >
              <Image
                src={assetPath(photo.src)}
                alt={translateText(photo.alt, locale)}
                fill
                sizes={photo.sizes}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/10 to-transparent"
                aria-hidden="true"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                <span
                  className={`font-mono text-[0.58rem] uppercase tracking-[0.13em] text-forest-100 ${
                    simple
                      ? ""
                      : "inline-flex rounded-full border border-white/15 bg-navy-950/55 px-2.5 py-1 backdrop-blur-md"
                  }`}
                >
                  {translateText(photo.label, locale)}
                </span>
                <p className="mt-2 text-sm font-medium leading-snug text-white">
                  {translateText(photo.alt, locale)}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
