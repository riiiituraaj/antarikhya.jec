"use client";

import Gradient from "./Gradient";
import Glow from "./Glow";
import Grid from "./Grid";
import Meteor from "./Meteor";
import ParticleField from "./Particles";
import StarField from "./Starfield";

export default function Background() {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden">
      <Gradient />
      <Grid />
      <Glow />
      <StarField />
      <ParticleField />
      <Meteor />
    </div>
  );
}