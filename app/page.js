import { items } from "./data";
import Hero from "./components/Hero";
import CardGrid from "./components/CardGrid";
export default function Home() {
  return (
    <main>
      <h1>🎼 On Repeat 🎶</h1>
      <p>Life's a soundtrack, find yours here!</p>
      <CardGrid items={items} />
    </main>
    
  );
}

