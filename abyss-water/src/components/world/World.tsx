import Floor from "./Floor";
import Entrance from "./Entrance";
import Bubbles from "../ocean/Bubbles";

import Rocks from "./Rocks";
import Coral from "./Coral";
import Seaweed from "./Seaweed";

export default function World() {
  return (
    <>
      <Floor />

      <Entrance />

      <Rocks />

      <Coral />

      <Seaweed />

      <Bubbles />
    </>
  );
}