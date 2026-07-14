"use client";

import Floor from "./Floor";
import Entrance from "./Entrance";
import Bubbles from "../ocean/Bubbles";

export default function World() {
  return (
    <>
      <Floor />
      <Entrance />
      <Bubbles />
    </>
  );
}