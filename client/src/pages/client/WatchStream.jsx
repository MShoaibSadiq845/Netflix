import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { fetchVideoByIdApi } from "../../services/videoService";
import { API_BASE_URL, STATIC_MOVIES, STATIC_SHOWS } from "../../utils/constants";
import { Loader } from "../../components/common/Loader";
import { useAuth } from "../../hooks/useAuth";
import { ArrowLeft } from "lucide-react";
import ReactPlayer from "react-player";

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

        {/* Responsive aspect-video container for ReactPlayer */}
        <div className="aspect-video" style={{ borderRadius: 16, overflow: "hidden", border: "1px solid #1c1c1c", background: "#000", width: "100%" }}>
          <ReactPlayer
            url={streamUrl}
            controls={true}
            width="100%"
            height="100%"
            light={poster || false}
            playing={true}
          />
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