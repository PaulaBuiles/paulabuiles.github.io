import { PlayCircle } from 'lucide-react';
import { profile } from '../data/profile';

export function VideoIntro() {
  return (
    <div className="video-shell" aria-label="Introduction video">
      <div className="video-label">
        <PlayCircle size={18} />
        <span>Introduction</span>
      </div>
      <video controls poster={profile.videoPoster} preload="metadata">
        {profile.introVideo ? <source src={profile.introVideo} type="video/mp4" /> : null}
        Your browser does not support HTML5 video.
      </video>
    </div>
  );
}
