"use client";

import { useEffect, useState } from "react";

import Hero from "./Hero";
import TrailerModal from "./TrailerModal";
import HeroProgress from "./HeroProgress";

export default function HeroSlider({ movies }) {

  const [currentIndex, setCurrentIndex] = useState(0);

  const [progress, setProgress] = useState(0);

  const [isPaused, setIsPaused] = useState(false);

  const [trailer, setTrailer] = useState(null);

  const currentMovie = movies[currentIndex];

  // -------------------------
  // Auto Slider
  // -------------------------

  useEffect(() => {

    if (isPaused) return;

    const interval = setInterval(() => {

      setCurrentIndex((prev) =>

        prev === movies.length - 1
          ? 0
          : prev + 1

      );

      setProgress(0);

    }, 5000);

    return () => clearInterval(interval);

  }, [movies.length, currentIndex, isPaused]);



  // -------------------------
  // Progress Bar
  // -------------------------

  useEffect(() => {

    if (isPaused) return;

    const progressInterval = setInterval(() => {

      setProgress((prev) => {

        if (prev >= 100) return 100;

        return prev + 2;

      });

    }, 100);

    return () => clearInterval(progressInterval);

  }, [currentIndex, isPaused]);



  // -------------------------
  // Previous
  // -------------------------

  function prevMovie() {

    setCurrentIndex((prev) =>

      prev === 0
        ? movies.length - 1
        : prev - 1

    );

    setProgress(0);

  }



  // -------------------------
  // Next
  // -------------------------

  function nextMovie() {

    setCurrentIndex((prev) =>

      prev === movies.length - 1
        ? 0
        : prev + 1

    );

    setProgress(0);

  }



  return (

    <div className="relative">

      <Hero

        movie={currentMovie}

        openTrailer={(videoKey) => {

          setTrailer(videoKey);

          setIsPaused(true);

        }}

        previousMovie={prevMovie}

        nextMovie={nextMovie}

      />



      <HeroProgress

        progress={progress}

      />



      {

        trailer && (

          <TrailerModal

            videoId={trailer}

            onClose={() => {

              setTrailer(null);

              setIsPaused(false);

            }}

          />

        )

      }

    </div>

  );

}