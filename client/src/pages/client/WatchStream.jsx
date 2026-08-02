import { useParams, Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { fetchVideoByIdApi } from "../../services/videoService";
import { API_BASE_URL, STATIC_MOVIES, STATIC_SHOWS } from "../../utils/constants";
import { Loader } from "../../components/common/Loader";
import { useAuth } from "../../hooks/useAuth";
import { ArrowLeft, Play, Pause, Volume2, VolumeX, Maximize, SkipForward, SkipBack } from "lucide-react";

export const WatchStream = () => {
  const { id } = useParams();
  const { hasActiveAccess, isAdmin } = useAuth();

  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);

  const isStatic = id.startsWith("m") || id.startsWith("s");

  // Also check local PROTOTYPE lookup for "kantara" style IDs
  const staticItem = isStatic
    ? (STATIC_MOVIES.find(m => m.id === id) || STATIC_SHOWS.find(s => s.id === id))
    : null;

  useEffect(() => {
    if (isStatic) {
      setLoading(false);
      return;
    }
    const fetchVideo = async () => {
      setLoading(true);
      try {
        const data = await fetchVideoByIdApi(id);
        setVideo(data);
      } catch (err) {
        setVideo(null);
      } finally {
        setLoading(false);
      }
    };
    fetchVideo();
  }, [id, isStatic]);

  if (loading) return <Loader />;

  if (!hasActiveAccess && !isAdmin) {
    return (
      <div style={{ minHeight: "100vh", background: "#0F0F0F", color: "#fff", padding: "64px 48px", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
        <div className="sv-card" style={{ padding: 48, maxWidth: 500, border: "1px solid #1F1F1F", background: "#141414", borderRadius: 16 }}>
          <h2 style={{ fontSize: 26, fontWeight: 900, color: "#E50000", marginBottom: 16 }}>Access Expired</h2>
          <p style={{ fontSize: 13, color: "#aaa", marginBottom: 28, lineHeight: 1.6 }}>
            Your free trial is over. Please buy a subscription to continue watching.
          </p>
          <Link to="/plans" className="sv-btn-red" style={{ textDecoration: "none", display: "inline-block", padding: "12px 24px", borderRadius: 8, fontSize: 13, fontWeight: 600 }}>
            Choose Plan
          </Link>
        </div>
      </div>
    );
  }

  // Determine the video source URL
  // For static movies: use a public sample video
  // For backend videos: use the videoUrl directly (now an external URL)
  const SAMPLE_VIDEO = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

  let streamUrl;
  if (isStatic) {
    streamUrl = SAMPLE_VIDEO;
  } else if (video && video.videoUrl) {
    // If videoUrl is already a full URL (http/https), use it directly
    if (video.videoUrl.startsWith("http")) {
      streamUrl = video.videoUrl;
    } else if (video.videoUrl.startsWith("/")) {
      // Legacy local path — prefix with API_BASE_URL (works locally, may fail on Vercel)
      streamUrl = `${API_BASE_URL}${video.videoUrl}`;
    } else {
      streamUrl = SAMPLE_VIDEO;
    }
  } else {
    streamUrl = SAMPLE_VIDEO;
  }

  // Resolve poster image: prefer Cloudinary posterUrl, fall back to thumbnailUrl
  const resolvePoster = (v) => {
    if (!v) return null;
    if (v.posterUrl && v.posterUrl.startsWith("http")) return v.posterUrl;
    const thumb = v.thumbnailUrl || "";
    if (thumb.startsWith("http")) return thumb;
    if (thumb.startsWith("/images")) return thumb;
    if (thumb.startsWith("/")) return `${API_BASE_URL}${thumb}`;
    return thumb || null;
  };

  const title = isStatic ? staticItem?.title : video?.title;
  const description = isStatic ? staticItem?.description : video?.description;
  const genre = isStatic ? staticItem?.genre : video?.genre;
  const duration = isStatic ? staticItem?.duration : video?.duration;
  const releaseYear = isStatic ? staticItem?.year : video?.releaseYear;
  const poster = isStatic ? staticItem?.img : resolvePoster(video);

  return (
    <div style={{ minHeight: "100vh", background: "#060606", color: "#fff", padding: "40px 48px" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto", display: "flex", flexDirection: "column", gap: 24 }}>

        {/* Back Link */}
        <Link to={`/movie/${id}`} style={{
          display: "inline-flex", alignItems: "center", gap: 8, color: "#888", fontSize: 13,
          fontWeight: 600, textDecoration: "none", transition: "color 0.2s"
        }} onMouseEnter={e => e.currentTarget.style.color = "#fff"} onMouseLeave={e => e.currentTarget.style.color = "#888"}>
          <ArrowLeft size={16} />
          <span>Back to Movie Details</span>
        </Link>

        {/* Video Player */}
        <div style={{ borderRadius: 16, overflow: "hidden", border: "1px solid #1c1c1c", background: "#000" }}>
          <NativeVideoPlayer src={streamUrl} poster={poster} />
        </div>

        {/* Video Description */}
        <div style={{ padding: "16px 8px" }}>
          <h1 style={{ fontSize: 24, fontWeight: 900, color: "#fff", marginBottom: 8 }}>{title}</h1>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
            <span style={{ background: "#161616", border: "1px solid #222", fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 4, color: "#aaa" }}>
              {Array.isArray(genre) ? genre.join(", ") : genre}
            </span>
            <span style={{ fontSize: 12, color: "#666" }}>{duration}</span>
            <span style={{ fontSize: 12, color: "#666" }}>{releaseYear}</span>
          </div>
          <p style={{ fontSize: 13, color: "#888", lineHeight: 1.7, maxWidth: 800 }}>{description}</p>
        </div>

      </div>
    </div>
  );
};

/* ─── Native HTML5 Video Player with custom controls ─── */
const NativeVideoPlayer = ({ src, poster }) => {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [videoDuration, setVideoDuration] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const hideTimer = useRef(null);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play();
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  const seek = (e) => {
    const vid = videoRef.current;
    if (!vid || !videoDuration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const pct = x / rect.width;
    vid.currentTime = pct * videoDuration;
  };

  const skip = (seconds) => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.currentTime = Math.min(Math.max(vid.currentTime + seconds, 0), videoDuration);
  };

  const toggleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  const handleMouseMove = () => {
    setShowControls(true);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => { if (isPlaying) setShowControls(false); }, 3000);
  };

  const formatTime = (t) => {
    if (!t || isNaN(t)) return "0:00";
    const m = Math.floor(t / 60);
    const s = Math.floor(t % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const progress = videoDuration ? (currentTime / videoDuration) * 100 : 0;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { if (isPlaying) setShowControls(false); }}
      style={{ position: "relative", width: "100%", aspectRatio: "16/9", background: "#000", cursor: "pointer" }}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        style={{ width: "100%", height: "100%", objectFit: "contain" }}
        onTimeUpdate={() => setCurrentTime(videoRef.current?.currentTime || 0)}
        onLoadedMetadata={() => setVideoDuration(videoRef.current?.duration || 0)}
        onEnded={() => setIsPlaying(false)}
        onClick={togglePlay}
        playsInline
      />

      {/* Big centre play button when paused */}
      {!isPlaying && (
        <div onClick={togglePlay} style={{
          position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
          background: "rgba(0,0,0,0.35)", zIndex: 5
        }}>
          <div style={{
            width: 72, height: 72, borderRadius: "50%", background: "rgba(229,0,0,0.9)",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 0 40px rgba(229,0,0,0.4)", transition: "transform 0.2s"
          }}>
            <Play size={32} color="#fff" fill="#fff" style={{ marginLeft: 3 }} />
          </div>
        </div>
      )}

      {/* Bottom control bar */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 10,
        background: "linear-gradient(transparent, rgba(0,0,0,0.85))",
        padding: "40px 16px 12px", display: "flex", flexDirection: "column", gap: 8,
        opacity: showControls ? 1 : 0, transition: "opacity 0.3s"
      }}>
        {/* Progress bar */}
        <div onClick={seek} style={{
          height: 4, background: "#333", borderRadius: 2, cursor: "pointer", position: "relative"
        }}>
          <div style={{ height: "100%", width: `${progress}%`, background: "#E50000", borderRadius: 2, transition: "width 0.1s" }} />
          <div style={{
            position: "absolute", top: -4, left: `${progress}%`, width: 12, height: 12,
            borderRadius: "50%", background: "#E50000", transform: "translateX(-50%)",
            boxShadow: "0 0 6px rgba(229,0,0,0.5)"
          }} />
        </div>

        {/* Controls row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <button onClick={togglePlay} style={{ background: "none", border: "none", cursor: "pointer", color: "#fff", padding: 0 }}>
              {isPlaying ? <Pause size={20} /> : <Play size={20} fill="#fff" />}
            </button>
            <button onClick={() => skip(-10)} style={{ background: "none", border: "none", cursor: "pointer", color: "#fff", padding: 0 }}>
              <SkipBack size={18} />
            </button>
            <button onClick={() => skip(10)} style={{ background: "none", border: "none", cursor: "pointer", color: "#fff", padding: 0 }}>
              <SkipForward size={18} />
            </button>
            <button onClick={toggleMute} style={{ background: "none", border: "none", cursor: "pointer", color: "#fff", padding: 0 }}>
              {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
            <span style={{ fontSize: 11, color: "#aaa", fontFamily: "monospace" }}>
              {formatTime(currentTime)} / {formatTime(videoDuration)}
            </span>
          </div>
          <button onClick={toggleFullscreen} style={{ background: "none", border: "none", cursor: "pointer", color: "#fff", padding: 0 }}>
            <Maximize size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};