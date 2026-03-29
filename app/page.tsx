import Footer from '@/components/Footer';
import HomePageHero from '@/components/Hero/HomePageHero';
import Newsletter from '@/components/NewsLetter';
import Team from '@/components/team/Team';
import UniqueArts from '@/components/unique-arts/UniqueArts';

const Home = () => {
  return (
    <main className="min-h-screen max-w-7xl w-full mt-20 mx-auto px-6 space-y-18">
      <HomePageHero />
      <UniqueArts />
      <Team />
      <Newsletter
        title="Sign up for early Alpha"
        subtitle="Subscribe now to get early alpha from our creators and 10X your portfolio"
      />
      <Footer />
    </main>
  );
};

export default Home;
