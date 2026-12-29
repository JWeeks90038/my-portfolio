'use client';

import Image from 'next/image';
import { useState } from 'react';
import { FaArrowLeft, FaArrowRight, FaPlay } from 'react-icons/fa';
import { socialVideos } from '../profileContent';

export default function SocialVideoCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const video = socialVideos[activeIndex];
  const previousIndex = (activeIndex - 1 + socialVideos.length) % socialVideos.length;
  const nextIndex = (activeIndex + 1) % socialVideos.length;

  if (!video) {
    return null;
  }

  function showPrevious() {
    setActiveIndex((currentIndex) => (currentIndex - 1 + socialVideos.length) % socialVideos.length);
  }

  function showNext() {
    setActiveIndex((currentIndex) => (currentIndex + 1) % socialVideos.length);
  }

  return (
    <div className="home-social-carousel" role="region" aria-roledescription="carousel" aria-label="Social video links">
      <div className="home-social-carousel-stage">
        {socialVideos.length > 1 ? (
          <button
            type="button"
            className="home-social-video-preview home-social-video-preview--previous"
            onClick={showPrevious}
            aria-label={`Show previous video: ${socialVideos[previousIndex].title}`}
          >
            <Image src={socialVideos[previousIndex].thumbnail} alt="" fill sizes="(max-width: 760px) 20vw, 12vw" />
            <span>Previous</span>
          </button>
        ) : null}
        <article
          key={video.id}
          className="home-social-video"
          role="group"
          aria-roledescription="slide"
          aria-label={`${activeIndex + 1} of ${socialVideos.length}`}
        >
          <a
            className="home-social-video-image"
            href={video.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`Watch ${video.title} on ${video.platform} (opens in a new tab)`}
          >
            <Image
              src={video.thumbnail}
              alt={video.thumbnailAlt}
              fill
              sizes="(max-width: 760px) 50vw, 24vw"
            />
            <span className="home-social-video-play"><FaPlay aria-hidden="true" /> Watch video</span>
          </a>
          <div className="home-social-video-details">
            <span>{video.platform} / Social video</span>
            <h3>{video.title}</h3>
            <a href={video.href} target="_blank" rel="noreferrer" className="home-social-video-link">
              Watch on Facebook <FaArrowRight aria-hidden="true" />
            </a>
          </div>
        </article>
        {socialVideos.length > 1 ? (
          <button
            type="button"
            className="home-social-video-preview home-social-video-preview--next"
            onClick={showNext}
            aria-label={`Show next video: ${socialVideos[nextIndex].title}`}
          >
            <Image src={socialVideos[nextIndex].thumbnail} alt="" fill sizes="(max-width: 760px) 20vw, 12vw" />
            <span>Next</span>
          </button>
        ) : null}
      </div>
      <div className="home-social-carousel-controls">
        <span aria-live="polite">{String(activeIndex + 1).padStart(2, '0')} / {String(socialVideos.length).padStart(2, '0')}</span>
        {socialVideos.length > 1 ? (
          <div>
            <button type="button" onClick={showPrevious} aria-label="Previous social video"><FaArrowLeft aria-hidden="true" /></button>
            <button type="button" onClick={showNext} aria-label="Next social video"><FaArrowRight aria-hidden="true" /></button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
