import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BestPrice from "./components/BestPrice";

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Navbar />
      <Hero />
      <BestPrice />
    </div>
  );
}