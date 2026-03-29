'use client';

import Image from 'next/image';

const HeroImages = () => {
  return (
    <div className="relative w-full flex items-center justify-center mt-10 py-4">
      <div className="flex items-center justify-center">
        {/* LEFT IMAGE */}
        <div className="max-md:hidden absolute left-20 top-0 z-10">
          <Image
            src="/images/hero-1.svg"
            alt="Hero Left"
            width={390}
            height={300}
            className="rounded shadow-xl object-cover"
          />
        </div>

        {/* CENTER IMAGE */}
        <div className="absolute -bottom-64">
          <Image
            src="/images/hero-2.svg"
            alt="Hero Center"
            width={346}
            height={200}
            className="rounded shadow-2xl object-cover"
          />
        </div>

        {/* RIGHT IMAGE */}
        <div className="max-md:hidden absolute right-20 top-0">
          <Image
            src="/images/hero-3.svg"
            alt="Hero Right"
            width={390}
            height={300}
            className="rounded shadow-xl object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default HeroImages;
