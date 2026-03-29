'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface AssetCardProps {
  image: string;
  tag: string;
  price: string;
  currency?: string;
  likes?: number;
  onBuy?: () => void;
  className?: string;
}

const AssetCard = ({
  image,
  tag,
  price,
  currency = 'SOL',
  likes = 100,
  onBuy,
  className,
}: AssetCardProps) => {
  return (
    <div
      className={cn(
        'w-full space-y-2 bg-transparent h-fit overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 group',
        className,
      )}
    >
      {/* Image Section */}
      <div className="relative w-full h-90 overflow-hidden">
        <Image
          src={image}
          alt={tag}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Like Badge */}
        <div className="absolute top-3 right-3 flex items-center gap-1 px-1.5 py-1.5 rounded bg-white backdrop-blur text-xs font-medium shadow-sm">
          <Image src={'/icons/heart.svg'} alt={tag} width={16} height={16} />

          <span className="text-secondary">{likes}</span>
        </div>
      </div>

      {/* Content Section */}
      <div className="flex items-center justify-between gap-4 p-4 bg-[#3A3A3AE5]">
        {/* Left */}
        <div className="flex flex-col">
          <span className="text-xs text-white uppercase tracking-wide">
            {tag}
          </span>

          <div className="mt-1 flex items-baseline gap-1">
            <span className="text-lg text-white">{price}</span>
            <span className="text-sm text-white">{currency}</span>
          </div>
        </div>

        {/* Right */}
        <Button
          onClick={onBuy}
          className="shrink-0 bg-primary1 rounded py-4 hover:cursor-pointer hover:bg-secondary text-white"
        >
          Buy Now
        </Button>
      </div>
    </div>
  );
};
export default AssetCard;
