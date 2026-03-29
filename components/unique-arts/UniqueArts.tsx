import AssetCard from '../cards/assetCard';
import { Button } from '../ui/button';

const UniqueArts = () => {
  return (
    <div className="flex flex-col items-center w-full mx-auto">
      <div className="flex-center flex-col sm:flex-row max-sm:mb-4 w-full py-4 space-y-2 justify-between">
        <p className="text-5xl font-medium text-white max-sm:text-center max-w-md">
          Amazing and unique Arts for the week
        </p>
        <Button className="w-40 rounded py-5 bg-primary1 text-white ">
          See all
        </Button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 w-full gap-4 ">
        <AssetCard
          image="/images/image-11.svg"
          tag="Swagoon #1761"
          price="30.24 SOL"
        />

        <AssetCard
          image="/images/image-9.svg"
          tag="Swagoon #1761"
          price="30.24 SOL"
        />

        <AssetCard
          image="/images/image-8.svg"
          tag="Swagoon #1761"
          price="30.24 SOL"
        />
        <AssetCard
          image="/images/hero-2.svg"
          tag="Swagoon #1761"
          price="30.24 SOL"
        />
        <AssetCard
          image="/images/image-12.svg"
          tag="Swagoon #1761"
          price="30.24 SOL"
        />
        <AssetCard
          image="/images/hero-2.svg"
          tag="Swagoon #1761"
          price="30.24 SOL"
        />
      </div>
    </div>
  );
};

export default UniqueArts;
