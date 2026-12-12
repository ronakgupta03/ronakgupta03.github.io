"use client";

import { useEffect, useState } from "react";
import { InteractiveBackground } from "@/components/kryoton-features";
import { useAmbientEffects } from "./AmbientEffectsContext";

export function AmbientBackgroundGate() {
  const { ambientEnabled } = useAmbientEffects();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return <InteractiveBackground darkDotsEnabled={ambientEnabled} />;
}
