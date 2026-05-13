import { Hero } from "@/components/site/Hero";
import { Clients } from "@/components/site/Clients";
import { WhyArikap } from "@/components/site/WhyArikap";

const Home = () => {
  return (
    <div className="flex-1">
      <Hero />
      <WhyArikap />
      <Clients />
    </div>
  );
};

export default Home;
