import FeatureCard from '../cards/Fearure';
import TextBox from '../shared/TextBox';

const Team = () => {
  return (
    <div className="flex-center flex-col sm:flex-row w-full">
      <div className="flex-1/2 max-sm:mb-4">
        <div className="max-w-xl">
          <TextBox
            title="Meat the Team"
            body="The Creators Who Are Pushing the Boundaries of Art and Technology"
            bodyClassName="sm:w-sm"
          />
        </div>
      </div>
      <div className="flex-1/2">
        <div className="grid grid-cols-2 gap-4">
          <FeatureCard
            image="/images/team-1.png"
            icons={[
              {
                type: 'image',
                src: '/icons/discord.svg',
                alt: 'Discord',
              },
              {
                type: 'image',
                src: '/icons/x.svg',
                alt: 'Discord',
              },
              {
                type: 'image',
                src: '/icons/send.svg',
                alt: 'Discord',
              },
            ]}
            subtitle="Alexander yuu"
            body="CEO & Founder"
          />
          <FeatureCard
            image="/images/team-2.png"
            icons={[
              {
                type: 'image',
                src: '/icons/discord.svg',
                alt: 'Discord',
              },
              {
                type: 'image',
                src: '/icons/x.svg',
                alt: 'Discord',
              },
              {
                type: 'image',
                src: '/icons/send.svg',
                alt: 'Discord',
              },
            ]}
            subtitle="Alexander yuu"
            body="CEO & Founder"
          />

          <FeatureCard
            image="/images/team-3.png"
            icons={[
              {
                type: 'image',
                src: '/icons/discord.svg',
                alt: 'Discord',
              },
              {
                type: 'image',
                src: '/icons/x.svg',
                alt: 'Discord',
              },
              {
                type: 'image',
                src: '/icons/send.svg',
                alt: 'Discord',
              },
            ]}
            subtitle="Alexander yuu"
            body="CEO & Founder"
          />

          <FeatureCard
            image="/images/team-4.png"
            icons={[
              {
                type: 'image',
                src: '/icons/discord.svg',
                alt: 'Discord',
              },
              {
                type: 'image',
                src: '/icons/x.svg',
                alt: 'Discord',
              },
              {
                type: 'image',
                src: '/icons/send.svg',
                alt: 'Discord',
              },
            ]}
            subtitle="Alexander yuu"
            body="CEO & Founder"
          />
        </div>
      </div>
    </div>
  );
};

export default Team;
