'use client';

import { useState } from 'react';
import Image from 'next/image';
import styles from './page.module.css';

export default function Home() {
  const [showSuccess, setShowSuccess] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState<{ x: number; y: number } | null>(null);
  const [isNoButtonMovable, setIsNoButtonMovable] = useState(false);
  const [noClickCount, setNoClickCount] = useState(0);
  const [showCatSticker, setShowCatSticker] = useState(false);

  const handleNoClick = () => {
    if (!isNoButtonMovable) {
      // First click - make it movable
      setIsNoButtonMovable(true);
    }
    
    // Increment click count
    const newCount = noClickCount + 1;
    setNoClickCount(newCount);
    
    // If clicked 3 times, show cat sticker for 2 seconds
    if (newCount >= 3) {
      setShowCatSticker(true);
      setNoClickCount(0); // Reset counter
      
      // After 2 seconds, return to main page
      setTimeout(() => {
        setShowCatSticker(false);
      }, 2000);
    }
    
    // Move the button to a random position on the page
    const buttonWidth = 120;
    const buttonHeight = 50;
    const maxX = window.innerWidth - buttonWidth;
    const maxY = window.innerHeight - buttonHeight;
    const randomX = Math.max(0, Math.random() * maxX);
    const randomY = Math.max(0, Math.random() * maxY);
    
    setNoButtonPosition({ x: randomX, y: randomY });
  };

  const handleYesClick = () => {
    setShowSuccess(true);
  };

  if (showCatSticker) {
    return (
      <div className={styles.catStickerContainer}>
        <div className={styles.catStickerContent}>
          <Image
            src="/Cute Angry Cat Sticker.jpeg"
            alt="Cute Angry Cat Sticker"
            width={400}
            height={400}
            className={styles.catStickerImage}
            priority
          />
        </div>
      </div>
    );
  }

  if (showSuccess) {
    return (
      <div className={styles.successContainer}>
        <div className={styles.successContent}>
          <h1 className={styles.successTitle}>Yay! I'm so happy!</h1>
          <div className={styles.imageContainer}>
            <Image
              src="/Cat sticker.jpeg"
              alt="Valentine's Day"
              width={400}
              height={300}
              className={styles.valentineImage}
              priority
            />
          </div>
          <p className={styles.successMessage}>
            You've made me the happiest person in the world! 
            I can't wait to spend this Valentine's Day with you, my love! 
            You mean everything to me!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.imageSection}>
          <div className={styles.imageContainer}>
            <Image
              src="/valentine-image.jpeg"
              alt="Valentine's Day"
              width={400}
              height={300}
              className={styles.valentineImage}
              priority
            />
          </div>
        </div>
        
        <h1 className={styles.title}>Will you be my Valentine?</h1>
        <p className={styles.subtitle}>I love you so much!</p>
        
        <div className={styles.buttonContainer}>
          <button 
            className={styles.yesButton}
            onClick={handleYesClick}
          >
            Yes!
          </button>
          
          <button
            className={styles.noButton}
            onClick={handleNoClick}
            style={{
              position: noButtonPosition ? 'fixed' : 'relative',
              left: noButtonPosition ? `${noButtonPosition.x}px` : 'auto',
              top: noButtonPosition ? `${noButtonPosition.y}px` : 'auto',
              transition: 'all 0.3s ease',
            }}
          >
            No
          </button>
        </div>
      </div>
    </div>
  );
}
