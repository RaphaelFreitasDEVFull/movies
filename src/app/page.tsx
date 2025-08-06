import Header from "./components/header";
import NewReleases from "./components/newReleases";
import TitleSection from "./components/titleSection";
import TopRated from "./components/topRated";
import Upcoming from "./components/upcoming";

const Home = () => {
  return (
    <div className="w-full p-4 flex flex-col gap-10 mb-16">
      <Header />
      <TitleSection />
      <NewReleases />
      <Upcoming />
      <TopRated />
    </div>
  );
};

export default Home;
