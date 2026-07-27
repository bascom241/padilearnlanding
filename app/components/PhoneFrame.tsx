import Image from "next/image";

interface PhoneFrameProps {
  alt: string;
  priority?: boolean;
  src?: string;
  video?: { src: string; poster: string };
}

export function PhoneFrame({ src, video, alt, priority }: PhoneFrameProps) {
  return (
    <div className="relative w-[240px] sm:w-[280px] rounded-[2.5rem] border-[6px] border-brand-ink bg-brand-ink p-1.5 shadow-[0_20px_60px_-15px_rgba(17,0,35,0.45)]">
      <div className="absolute left-1/2 top-1.5 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-brand-ink" />
      <div className="overflow-hidden rounded-[2rem]">
        {video ? (
          <video
            src={video.src}
            poster={video.poster}
            className="w-full h-auto"
            autoPlay
            muted
            loop
            playsInline
            aria-label={alt}
          />
        ) : (
          <Image
            src={src as string}
            alt={alt}
            width={828}
            height={1792}
            priority={priority}
            className="w-full h-auto"
          />
        )}
      </div>
    </div>
  );
}
