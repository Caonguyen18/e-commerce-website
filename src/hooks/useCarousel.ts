// hooks/useCarousel.ts
import { useState, useEffect } from "react";

interface UseCarouselOptions {
  itemCount: number;
  autoplayInterval?: number;
  pauseOnHover?: boolean;
}

const useCarousel = ({
  itemCount,
  autoplayInterval = 3000,
  pauseOnHover = true,
}: UseCarouselOptions) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (itemCount === 0 || (pauseOnHover && isHovered) || !isPlaying) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % itemCount);
    }, autoplayInterval);

    return () => clearInterval(timer);
  }, [itemCount, autoplayInterval, isHovered, pauseOnHover, isPlaying]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? itemCount - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % itemCount);
  };

  const goToIndex = (index: number) => {
    setCurrentIndex(index);
  };

  const togglePlayPause = () => {
    setIsPlaying((prev) => !prev);
  };

  return {
    currentIndex,
    goToPrevious,
    goToNext,
    goToIndex,
    setIsHovered,
    isPlaying,
    togglePlayPause,
  };
};

export default useCarousel;
