"use client";

import { useAmbientEffects } from "@/components/AmbientEffectsContext";
import { HeroCompanion } from "@/components/kryoton-features";

export function HomeHeroCompanionGate() {
  const { ambientEnabled } = useAmbientEffects();

  if (!ambientEnabled) {
    return null;
  }

  return <HeroCompanion />;
}
