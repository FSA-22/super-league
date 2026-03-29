'use client';

import Image from 'next/image';
import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type IconType =
  | { type: 'icon'; node: ReactNode }
  | { type: 'image'; src: string; alt: string };

interface FeatureCardProps {
  image: string;
  subtitle: string;
  body: string;
  icons?: IconType[];
  className?: string;
  imageClassName?: string;
  contentClassName?: string;
}

const FeatureCard = ({
  image,
  subtitle,
  body,
  icons = [],
  className,
  imageClassName,
  contentClassName,
}: FeatureCardProps) => {
  return (
    <div className={cn('w-full overflow-hidden bg-black', className)}>
      {/* Image */}
      <div className={cn('relative w-full h-52', imageClassName)}>
        <Image src={image} alt={subtitle} fill className="object-cover" />

        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-black via-black/10 to-black/20" />
      </div>

      {/* Content */}
      <div
        className={cn(
          'relative -mt-16 mb-4 w-full  p-5  opacity-0.2 shadow-2xl',
          contentClassName,
        )}
      >
        {/* Icons */}
        {icons.length > 0 && (
          <div className="flex-center items-center gap-2">
            {icons.map((icon, i) => (
              <div
                key={i}
                className="flex-center w-8 h-8 rounded-full bg-white/10  text-white/80 hover:text-white hover:bg-white/20 transition"
              >
                {icon.type === 'icon' ? (
                  <span className="w-4 h-4 flex items-center justify-center">
                    {icon.node}
                  </span>
                ) : (
                  <Image
                    src={icon.src}
                    alt={icon.alt}
                    width={15}
                    height={15}
                    className="object-contain"
                  />
                )}
              </div>
            ))}
          </div>
        )}

        {/* Text */}
        <div className="mt-4 w-full flex-center flex-col bg-black">
          <h3 className="text-sm font-semibold text-white">{subtitle}</h3>
          <p className="mt-1 text-sm text-white/70 leading-relaxed">{body}</p>
        </div>
      </div>
    </div>
  );
};

export default FeatureCard;
