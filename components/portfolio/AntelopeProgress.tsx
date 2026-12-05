import Image from "next/image";
import Link from "next/link";

export default function AntelopeProgress() {
  return (
    <section aria-labelledby="antelope-heading" className="bg-earth-50 border-y border-earth-200 py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-xs font-bold tracking-[0.2em] uppercase text-primary-700 mb-3">Antelope · A landscape in progress</p>
        <h2 id="antelope-heading" className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 mb-4">Planted for what comes next.</h2>
        <p className="max-w-2xl text-gray-600 leading-relaxed mb-8">A rock-and-boulder framework at installation. Fuller planting and red blooms one year later. These photographs show the same front yard from different viewpoints.</p>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            { src: "/portfolio/antelope-xeriscape.webp", label: "At installation", alt: "Wide view of the Antelope front yard with new planting, rock groundcover, and boulders" },
            { src: "/portfolio/antelope-one-year.webp", label: "One year later", alt: "Closer view of the same Antelope yard with fuller shrubs and red flowers among the rocks" },
          ].map((photo) => (
            <figure key={photo.src} className="rounded-2xl overflow-hidden bg-white border border-earth-200">
              <Image src={photo.src} alt={photo.alt} width={1600} height={1200} sizes="(max-width: 768px) 100vw, 50vw" className="aspect-[4/3] w-full object-cover" />
              <figcaption className="px-5 py-4 font-semibold text-primary-900">{photo.label}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-7 flex flex-wrap gap-x-8 gap-y-4">
          <Link href="/water-smart-landscaping" className="font-semibold text-primary-800 underline underline-offset-4">Explore water-smart landscaping →</Link>
          <Link href="/#contact" data-cta="antelope-request-estimate" className="font-semibold text-primary-800 underline underline-offset-4">Plan your front-yard transformation →</Link>
        </div>
      </div>
    </section>
  );
}
