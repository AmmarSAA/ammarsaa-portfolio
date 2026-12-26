import { motion } from 'framer-motion';
import { Eye, ExternalLink } from 'lucide-react';
import type { VideoItem } from '../../types';
import { SOCIAL_LINKS } from '../../data/siteData';

interface VideoPlayerProps {
  video: VideoItem;
}

// Where a video card links: its own URL, else the creator's YouTube profile.
const YOUTUBE_PROFILE =
  SOCIAL_LINKS.find((s) => /youtu/i.test(s.url) || s.icon === 'youtube')?.url ?? '#';

const watchUrl = (video: VideoItem): string => {
  const u = video.embedUrl ?? '';
  const id = u.match(/(?:embed\/|v=|youtu\.be\/|shorts\/)([\w-]{6,})/)?.[1];
  if (id) return `https://www.youtube.com/watch?v=${id}`;
  return /^https?:\/\//.test(u) ? u : YOUTUBE_PROFILE;
};

export const VideoPlayer = ({ video }: VideoPlayerProps) => {
  const ytUrl = watchUrl(video);

  return (
    <div className="rounded-xl overflow-hidden border border-[#27272A] bg-[#18181B]" role="region" aria-label={`Video: ${video.title}`}>
      {/* Thumbnail with click-to-open YouTube */}
      <a
        href={ytUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block aspect-video group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
        aria-label={`Watch "${video.title}" on YouTube`}
      >
        <img
          src={video.thumbnailUrl}
          alt={`Thumbnail for ${video.title}`}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-[#09090B]/50 group-hover:bg-[#09090B]/30 transition-colors" />

        {/* Play button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', mass: 0.5, stiffness: 120, damping: 14 }}
            className="flex items-center justify-center w-16 h-16 rounded-full bg-[#8B5CF6] shadow-[0_0_30px_rgba(139,92,246,0.5)]"
          >
            <svg viewBox="0 0 24 24" fill="white" className="w-7 h-7 ml-1" aria-hidden="true">
              <polygon points="6 3 20 12 6 21 6 3" />
            </svg>
          </motion.div>
        </div>

        {/* Duration badge */}
        <div className="absolute bottom-3 right-3 px-2 py-1 rounded bg-[#09090B]/80 text-xs text-[#FAFAFA] font-mono">
          {video.duration}
        </div>

        {/* YouTube label on hover */}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 px-2 py-1 rounded bg-red-600 text-xs text-white font-semibold">
          <ExternalLink size={10} /> YouTube
        </div>
      </a>

      {/* Info */}
      <div className="p-4">
        <h3 className="text-[#FAFAFA] font-semibold text-base mb-2 line-clamp-2">{video.title}</h3>
        <div className="flex items-center gap-3 text-xs text-[#A1A1AA]">
          <span className="flex items-center gap-1"><Eye size={12} /> {video.views} views</span>
          <span className="px-2 py-0.5 rounded bg-[#27272A] text-[#A1A1AA]">{video.category}</span>
        </div>
      </div>
    </div>
  );
};
