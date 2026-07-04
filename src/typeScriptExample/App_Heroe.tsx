import { useState } from "react";
import { HeroType, type Hero } from "../types/HeroTypes";
import { HeroList } from "../components/HeroList";

export const App = () => {
  const [heroes, setHero] = useState<Hero[]>([
    {
      id: 1,
      name: "Blaze",
      type: HeroType.Fire,
    },
    {
      id: 2,
      name: "Storm",
      type: HeroType.Water,
    },
    {
      id: 3,
      name: "Volt",
      type: HeroType.Electric,
    },
  ]);
  return (
    <div>
          <h1>Heroes</h1>
          <HeroList items={heroes} renderItem={(hero) => <b>{hero.name} - {hero.type}</b>} />


    </div>
  );
};
