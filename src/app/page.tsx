'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import type { Video } from '@/lib/data';
import { videos as initialVideos } from '@/lib/data';
import { VideoPlayer } from '@/components/video-player';

export default function Home() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  useEffect(() => {
    setVideos(initialVideos);
  }, []);

  const observerCallback = useCallback((entries: IntersectionObserverEntry[]) => {
    entries.forEach((entry) => {
      const videoId = entry.target.getAttribute('data-video-id');
      if (entry.isIntersecting) {
        if (videoId) {
          setActiveVideoId(videoId);
        }
      }
    });
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(observerCallback, {
      root: containerRef.current,
      threshold: 0.7,
    });

    const currentRefs = videoRefs.current;
    currentRefs.forEach((videoEl) => {
      if (videoEl) {
        observer.observe(videoEl);
      }
    });

    if (videos.length > 0 && !activeVideoId) {
      setActiveVideoId(videos[0].id);
    }
    
    return () => {
      currentRefs.forEach((videoEl) => {
        if (videoEl) {
          observer.unobserve(videoEl);
        }
      });
    };
  }, [videos, observerCallback, activeVideoId]);

  return (
    <div
      ref={containerRef}
      className="relative h-dvh w-full overflow-y-auto overflow-x-hidden scroll-snap-y-mandatory"
    >
      {videos.map((video) => (
        <div
          key={video.id}
          ref={(el) => {
            if (el) videoRefs.current.set(video.id, el);
          }}
          data-video-id={video.id}
          className="h-dvh w-full flex justify-center items-center scroll-snap-align-start bg-black"
        >
          <VideoPlayer
            video={video}
            isActive={activeVideoId === video.id}
          />
        </div>
      ))}
    </div>
  );
}
