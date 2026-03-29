'use client';

const TrackRecord = () => {
  return (
    <div className="flex flex-col w-full mx-auto sm:flex-row gap-4 sm:justify-between mt-80 max-sm:px-6 py-12">
      <div className="flex-1/2 w-full max-sm:text-center">
        <h3 className="text-secondary text-xs">Track Record</h3>
        <p className="text-4xl tracking-wider font-medium max-w-md text-white">
          Positive track records and milestones Achieved
        </p>
      </div>
      <div className="flex flex-col flex-1/2 space-y-2">
        <p className="text-sm font-normal max-sm:text-center sm:w-md text-white/30">
          Not only do our exclusive NFTs offer a unique opportunity for br
          digital ownership, they also provide a platform for artists to
          showcase their creativity and connect with a community of like-minded
          collectors and enthusiasts.
        </p>
        <div className="grid grid-cols-3 sm:w-full max-sm:mx-auto max-sm:gap-2">
          <div className="flex flex-col">
            <p className="text-xl sm:text-4xl text-white font-medium">24k+</p>
            <p className=" text-xs sm:text-sm text-white/30">Collectors</p>
          </div>
          <div className="flex flex-col">
            <p className="text-xl sm:text-4xl text-white font-medium">18k+</p>
            <p className=" text-xs sm:text-sm text-white/30">Auctions</p>
          </div>
          <div className="flex flex-col">
            <p className="text-xl sm:text-4xl text-white font-medium">10k+</p>
            <p className=" text-xs sm:text-sm text-white/30">Artists</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackRecord;
