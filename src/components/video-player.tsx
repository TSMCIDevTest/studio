'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import type { Video } from '@/lib/data';
import {
  Heart,
  MessageCircle,
  Send,
  Play,
  Pause,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { CommentsSheet } from './comments-sheet';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

interface VideoPlayerProps {
  video: Video;
  isActive: boolean;
}

export function VideoPlayer({ video, isActive }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(video.likes);
  const [commentsOpen, setCommentsOpen] = useState(false);
  const { toast } = useToast();

  const togglePlay = useCallback(() => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  }, []);

  useEffect(() => {
    const currentVideoRef = videoRef.current;
    if (currentVideoRef) {
      if (isActive) {
        currentVideoRef.play().catch(() => {
            // Autoplay was prevented.
            setIsPlaying(false);
        });
        setIsPlaying(true);
      } else {
        currentVideoRef.pause();
        setIsPlaying(false);
      }
    }
  }, [isActive]);

  const handleLike = () => {
    setIsLiked((prev) => !prev);
    setLikes((prev) => (isLiked ? prev - 1 : prev + 1));
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast({
      title: 'Link Copied!',
      description: 'Video link has been copied to your clipboard.',
    });
  };

  return (
    <div className="relative h-full w-full max-w-full md:max-w-md lg:max-w-lg aspect-[9/16] rounded-none md:rounded-lg overflow-hidden bg-black shadow-lg">
      <video
        ref={videoRef}
        src={video.src}
        muted={isMuted}
        loop
        playsInline
        className="h-full w-full object-cover"
        onClick={togglePlay}
        poster={video.thumbnail}
      />

      <div
        className="absolute inset-0"
        onClick={togglePlay}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"></div>
        
        <div className={cn(
          "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300",
          isPlaying ? "opacity-0" : "opacity-70"
        )}>
          <Play className="h-20 w-20 text-white" fill="white" />
        </div>

        <div className="absolute bottom-0 left-0 p-4 text-white w-full">
          <div className="flex items-center gap-2">
            <Avatar className="h-10 w-10 border-2 border-primary">
              <AvatarImage src={video.user.avatar} data-ai-hint="profile picture"/>
              <AvatarFallback>{video.user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-bold">@{video.user.name}</h3>
              <p className="text-sm mt-1">{video.caption}</p>
            </div>
          </div>
        </div>

        <div className="absolute bottom-20 right-2 md:bottom-24 md:right-4 flex flex-col items-center gap-4 text-white">
          <div className="flex flex-col items-center">
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/20 rounded-full h-12 w-12"
              onClick={(e) => { e.stopPropagation(); handleLike(); }}
            >
              <Heart
                className={cn(
                  'h-7 w-7 transition-all',
                  isLiked ? 'text-primary' : 'text-white'
                )}
                fill={isLiked ? 'hsl(var(--primary))' : 'transparent'}
              />
            </Button>
            <span className="text-xs font-bold">{likes.toLocaleString()}</span>
          </div>

          <div className="flex flex-col items-center">
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/20 rounded-full h-12 w-12"
              onClick={(e) => { e.stopPropagation(); setCommentsOpen(true); }}
            >
              <MessageCircle className="h-7 w-7" />
            </Button>
            <span className="text-xs font-bold">{video.commentsCount.toLocaleString()}</span>
          </div>

          <div className="flex flex-col items-center">
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/20 rounded-full h-12 w-12"
              onClick={(e) => { e.stopPropagation(); handleShare(); }}
            >
              <Send className="h-7 w-7" />
            </Button>
            <span className="text-xs font-bold">Share</span>
          </div>
        </div>
        
        <div className="absolute top-4 right-4">
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/20 rounded-full h-10 w-10"
              onClick={(e) => { e.stopPropagation(); setIsMuted(prev => !prev); }}
            >
              {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
            </Button>
        </div>
      </div>

      <CommentsSheet
        videoId={video.id}
        open={commentsOpen}
        onOpenChange={setCommentsOpen}
      />
    </div>
  );
}
