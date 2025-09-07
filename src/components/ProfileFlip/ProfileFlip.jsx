import React, { useState, useEffect } from "react";
import styles from "./ProfileFlip.module.css";

function ProfileFlip() {
  const images = ["/surjith_2025.jpg", "/surjith_uk.jpg"];
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === 0 ? 1 : 0));
    }, 4000); // flip every 4 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.profileFlip}>
      <div className={`${styles.flipCard} ${current === 1 ? styles.flipped : ""}`}>
        <div className={styles.flipCardInner}>
          <div className={styles.flipCardFront}>
            <img src={images[0]} alt="Surjith Profile 1" />
          </div>
          <div className={styles.flipCardBack}>
            <img src={images[1]} alt="Surjith Profile 2" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfileFlip;
