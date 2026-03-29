'use client';

import TextBox from '../shared/TextBox';
import { Button } from '../ui/button';
import HeroImages from './Images';
import TrackRecord from './TrackRecord';

const HomePageHero = () => {
  return (
    <div className="flex-center flex-col w-full mx-auto space-y-4 mt-10">
      <TextBox
        className="text-white text-center max-w-xl flex-col mx-auto  "
        bodyClassName="text-white max-sm:max-w-70 font-light sm:w-md mx-auto"
        title="Get Ready to Own a Piece of History"
        body="Join the rank of Visionary Collectors and Own a Piece of History"
      />
      <div className="w-sm flex-center gap-4 mx-auto ">
        <Button className="bg-primary1 rounded py-5 w-35  text-white">
          Explore
        </Button>
        <Button className="rounded bg-white/20 py-5 w-35 text-white">
          Go to market
        </Button>
      </div>

      <HeroImages />
      <TrackRecord />
    </div>
  );
};

export default HomePageHero;
