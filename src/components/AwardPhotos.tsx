import { useState } from 'react';
import { Camera } from 'lucide-react';
import { ImageLightbox } from './ImageLightbox';

export type AwardPhoto = { src: string; alt: string; caption: string; fit?: 'contain' };

type AwardPhotosProps = {
  title: string;
  desc?: string;
  photos: AwardPhoto[];
};

/** 项目页里的获奖现场照片墙：点击任意一张进入灯箱，支持左右切换 */
export function AwardPhotos({ title, desc, photos }: AwardPhotosProps) {
  const [index, setIndex] = useState<number | null>(null);
  const isOpen = index !== null;

  return (
    <section className="bg-bg-secondary py-14 md:py-20 px-5">
      <div className="max-w-content mx-auto">
        <div className="flex items-center gap-2 mb-2">
          <Camera className="w-4 h-4 text-[#9bd8cf]" />
          <h2 className="font-noto font-bold text-xl md:text-2xl text-text-primary">{title}</h2>
        </div>
        {desc && <p className="font-noto text-sm text-text-secondary mb-6">{desc}</p>}

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {photos.map((photo, i) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setIndex(i)}
              className="group text-left rounded border border-border-custom bg-bg-primary/60 overflow-hidden hover:border-[#6cbcb2]/60 transition-colors duration-200"
            >
              <div className="aspect-[4/3] overflow-hidden bg-black/20">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className={`w-full h-full transition-transform duration-300 group-hover:scale-105 ${photo.fit === 'contain' ? 'object-contain bg-black/40 p-2' : 'object-cover'}`}
                />
              </div>
              <p className="px-3 py-2 font-noto text-xs text-text-secondary leading-snug border-t border-border-custom/60">
                {photo.caption}
              </p>
            </button>
          ))}
        </div>
      </div>

      <ImageLightbox
        images={photos.map((p) => ({ src: p.src, alt: p.alt, title: p.caption }))}
        currentIndex={index ?? 0}
        isOpen={isOpen}
        onClose={() => setIndex(null)}
        onPrev={() => setIndex((i) => (i === null ? null : (i - 1 + photos.length) % photos.length))}
        onNext={() => setIndex((i) => (i === null ? null : (i + 1) % photos.length))}
      />
    </section>
  );
}
