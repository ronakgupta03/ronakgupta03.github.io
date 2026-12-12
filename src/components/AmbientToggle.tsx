"use client";

import React from "react";
import classNames from "classnames";
import { useAmbientEffects } from "./AmbientEffectsContext";
import styles from "./AmbientToggle.module.scss";

export const AmbientToggle: React.FC = () => {
  const { ambientEnabled, toggleAmbient } = useAmbientEffects();

  return (
    <button
      type="button"
      onClick={toggleAmbient}
      aria-pressed={ambientEnabled}
      aria-label={
        ambientEnabled
          ? "Disable ambient lizard and moving dots"
          : "Enable ambient lizard and moving dots"
      }
      title="Toggle lizard & moving dots"
      className={classNames(styles.toggle, { [styles.active]: ambientEnabled })}
    >
      <span
        aria-hidden="true"
        className={classNames(styles.dot, { [styles.dotActive]: ambientEnabled })}
      />
      <span className={styles.label}>FX</span>
    </button>
  );
};
