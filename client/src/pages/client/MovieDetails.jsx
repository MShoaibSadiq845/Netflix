import { useParams, Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { fetchVideoByIdApi, downloadVideoApi } from "../../services/videoService";
import { toggleWatchlistApi } from "../../services/watchlistService";
import { Loader } from "../../components/common/Loader";
import { useAuth } from "../../hooks/useAuth";
import toast from "react-hot-toast";
import { API_BASE_URL, STATIC_MOVIES, STATIC_SHOWS } from "../../utils/constants";

/* ─── Static cast data using real portrait images from public folder ─── */
const CAST = [
  { name: "Rishab Shetty", img: "/images/58.png" },
  { name: "Sapthami Gowda", img: "/images/59.png" },
  { name: "Kishore", img: "/images/60.png" },
  { name: "Achyuth Kumar", img: "/images/61.png" },
  { name: "Pramod Shetty", img: "/images/62.png" },
  { name: "Harish Peradi", img: "/images/63.png" },
  { name: "Srinivas Moodubelle", img: "/images/64.png" },
];

/* ─── Static reviews data ─── */
const REVIEWS = [
  {
    name: "Ankit Roy", from: "From India",
    text: "This movie was recommended to me by a very dear friend who went for the screening. I haven't seen many but this movie would definitely be in my top 10 if I had to make a list.",
    rating: 4.5,
  },
  {
    name: "Sushraj", from: "From India",
    text: "A strikingly unique movie, the storyline is brilliant – it tells the tale of a man's life in the lush tribals and heritage of a Tulu village in south India. This movie left me speechless and gave me goosebumps.",
    rating: 4.0,
  },
];

/* ─── Star renderer helper ─── */
const Stars = ({ value }) => (
  <span style={{ display: "inline-flex", gap: 2, alignItems: "center" }}>
    {Array.from({ length: 5 }).map((_, i) => (
      <span key={i} style={{ fontSize: 13, color: i < value ? "#FF8C00" : "#333" }}>★</span>
    ))}
    <span style={{ fontSize: 11, color: "#888", marginLeft: 4 }}>{value}</span>
  </span>
);

/* ─── LOCAL PROTOTYPE DATA FOR 'KANTARA' ONLY (Changed name from STATIC_MOVIES to avoid conflict) ─── */
const PROTOTYPE_MOVIES = [
  {
    id: "kantara", // Match Params ID
    title: "Kantara", year: 2022,
    description: "A fiery young man clashes with an unforgiving forest officer in a south Indian village where spirituality, fate and folklore rule the lands.",
    genre: ["Action", "Adventure"], lang: ["English", "Hindi", "Tamil", "Telugu", "Kannada"],
    director: "Rishab Shetty", music: "B. Ajaneesh Loknath",
    imdbRating: 4.5, svRating: 4,
    img: "/images/40.png", duration: "2h 30m",
    badge: "FREE" // UI logic for play button
  },
];

export const MovieDetails = () => {
  const { id } = useParams();
  const { user, fetchProfile, hasActiveAccess } = useAuth();
  const navigate = useNavigate();

  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("description");

  const handleWatchlistToggle = async (videoId) => {
    if (!user) {
      toast.error("Please log in to add to your list");
      navigate("/login");
      return;
    }
    try {
      const res = await toggleWatchlistApi(videoId);
      toast.success(res.message);
      await fetchProfile();
    } catch (err) {
      toast.error("Failed to update watchlist");
    }
  };

  const handleDownload = async (videoId, title) => {
    if (!user) {
      toast.error("Please log in to download videos");
      navigate("/login");
      return;
    }
    if (!hasActiveAccess) {
      toast.error("Active subscription or free trial required to download");
      navigate("/plans");
      return;
    }

    // For static items, show a simulated success toast
    if (videoId.startsWith("m") || videoId.startsWith("s") || videoId === "kantara") {
      toast.success("Simulated download of preview media complete!");
      return;
    }

    try {
      const data = await downloadVideoApi(videoId);
      const url = window.URL.createObjectURL(new Blob([data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `${title}.mp4`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      toast.success("Download started!");
    } catch (err) {
      toast.error("Secure download failed");
    }
  };

  const isStaticRoute = id.startsWith("m") || id.startsWith("s") || id === "kantara";

  useEffect(() => {
    // If route is explicitly static (or kantara prototype), don't fetch from API
    if (isStaticRoute && id !== 'kantara') {
      // Handle lookup for imported STATIC_MOVIES / SHOWS if needed
      setLoading(false);
      return;
    }

    if (id === 'kantara') {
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
  }, [id, isStaticRoute]);

  if (loading) return <Loader />;

  // Resolve image: prefer Cloudinary posterUrl, fall back to thumbnailUrl
  const resolveImg = (v) => {
    if (v.posterUrl && v.posterUrl.startsWith("http")) return v.posterUrl;
    const thumb = v.thumbnailUrl || "";
    if (thumb.startsWith("http")) return thumb;
    if (thumb.startsWith("/images")) return thumb;
    if (thumb.startsWith("/")) return `${API_BASE_URL}${thumb}`;
    return thumb || "/images/19.png";
  };

  let resolvedMovie = (!isStaticRoute && video && video.title) ? {
    title: video.title,
    year: video.releaseYear,
    description: video.description,
    genre: [video.genre],
    lang: ["English", "Hindi"],
    director: video.director || "—",
    music: video.music || "—",
    imdbRating: 4.5, // Mock
    svRating: 4,   // Mock
    img: resolveImg(video),
    duration: video.duration || "—",
    id: video._id,
  } : null;

  // 2. If not found in backend, check local prototype array (Kantara)
  if (!resolvedMovie) {
    resolvedMovie = PROTOTYPE_MOVIES.find(m => m.id === id);
  }

  // 3. If still not found, check imported static constants or use fallback
  if (!resolvedMovie) {
    resolvedMovie = STATIC_MOVIES.find(m => m.id === id) ||
      STATIC_SHOWS.find(s => s.id === id) ||
      PROTOTYPE_MOVIES[0]; // Ultimate fallback prevents crash
  }

  const heroImg = resolvedMovie.img;

  return (
    <div style={{ minHeight: "100vh", background: "#0F0F0F", color: "#fff", fontFamily: "Inter, sans-serif" }}>

      {/* ═══ HERO BANNER ═══ */}
      <section className="sv-hero-section movie-details-hero">
        <img src={heroImg} alt={resolvedMovie.title} className="sv-hero-bg-img" />
        {/* Gradients */}
        <div className="sv-hero-overlay-top-bottom" />
        <div className="sv-hero-overlay-left-right" />

        {/* Content overlay */}
        <div className="sv-hero-content-wrapper movie-details-hero-content">
          <h1 className="sv-hero-title">{resolvedMovie.title}</h1>
          <p className="sv-hero-description">{resolvedMovie.description}</p>
          <div className="sv-hero-buttons">
            {hasActiveAccess ? (
              <Link
                to={`/watch/${resolvedMovie.id}`}
                className="sv-btn-red hero-play-btn"
                style={{ textDecoration: "none" }}
              >
                ▶ <span style={{ fontWeight: 600 }}>Play Now</span>
              </Link>
            ) : (
              <button
                onClick={() => {
                  toast.error("Active subscription or free trial required to watch movies.");
                  navigate("/plans");
                }}
                className="sv-btn-red hero-play-btn"
                style={{ border: "none", cursor: "pointer" }}
              >
                🔒 <span style={{ fontWeight: 600 }}>Subscribe to Watch</span>
              </button>
            )}
            <button
              onClick={() => handleWatchlistToggle(resolvedMovie.id)}
              className="sv-btn-dark hero-action-btn"
            >
              {user?.watchlist?.includes(resolvedMovie.id) ? "✓ Added" : "+ Add to List"}
            </button>
            <button
              onClick={() => handleDownload(resolvedMovie.id, resolvedMovie.title)}
              className="sv-btn-dark hero-action-btn"
            >
              ⬇ Download
            </button>
            <button className="sv-btn-dark hero-action-btn" style={{ padding: "12px 18px", fontSize: 16 }}>⟲</button>
          </div>
        </div>
      </section>

      {/* ═══ DETAILS BODY ═══ */}
      <div className="movie-details-body">

        {/* LEFT: Main Info Tabs */}
        <div>
          {/* Tab Header */}
          <div style={{ display: "flex", borderBottom: "1px solid #1F1F1F", marginBottom: 28, background: "#141414", borderRadius: "12px 12px 0 0", padding: "0 10px" }}>
            {["description", "cast", "reviews"].map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)} style={{
                padding: "16px 20px", fontSize: 13, fontWeight: 600, border: "none", background: "transparent", cursor: "pointer",
                color: activeTab === tab ? "#fff" : "#666", borderBottom: activeTab === tab ? "2px solid #E50000" : "2px solid transparent",
                textTransform: "capitalize", transition: "all 0.2s",
              }}>
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="sv-card" style={{ padding: 24 }}>
            {activeTab === "description" && (
              <p style={{ fontSize: 13, color: "#aaa", lineHeight: 1.8 }}>{resolvedMovie.description}</p>
            )}

            {activeTab === "cast" && (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                  <h3 style={{ fontSize: 14, fontWeight: 700 }}>Cast</h3>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button className="sv-carousel-btn" style={{ width: 32, height: 32, background: "#1A1A1A", border: "1px solid #262626", borderRadius: 8 }}>
                      <img src="/images/12.png" alt="prev" style={{ width: 12, height: 12, objectFit: "contain" }} />
                    </button>
                    <button className="sv-carousel-btn" style={{ width: 32, height: 32, background: "#1A1A1A", border: "1px solid #262626", borderRadius: 8 }}>
                      <img src="/images/13.png" alt="next" style={{ width: 12, height: 12, objectFit: "contain" }} />
                    </button>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 20, overflowX: "auto", paddingBottom: 8, scrollbarWidth: 'none' }}>
                  {CAST.map((actor) => (
                    <div key={actor.name} style={{ textAlign: "center", flexShrink: 0, width: 90 }}>
                      <div style={{ width: 70, height: 70, borderRadius: "50%", overflow: "hidden", margin: "0 auto 10px", border: "2px solid #262626" }}>
                        <img src={actor.img} alt={actor.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      </div>
                      <p style={{ fontSize: 11, color: "#ccc", lineHeight: 1.3, fontWeight: 500 }}>{actor.name}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                  <h3 style={{ fontSize: 14, fontWeight: 700 }}>Reviews</h3>
                  <button className="sv-btn-dark" style={{ fontSize: 12, padding: "8px 16px", gap: 6, borderRadius: 8, background: "#1A1A1A", border: "1px solid #262626" }}>
                    + Add Your Review
                  </button>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  {REVIEWS.map((rev) => (
                    <div key={rev.name} style={{ padding: 20, background: "#0F0F0F", border: "1px solid #1F1F1F", borderRadius: 12 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, alignItems: "flex-start" }}>
                        <div>
                          <p style={{ fontWeight: 700, fontSize: 13, marginBottom: 2 }}>{rev.name}</p>
                          <p style={{ fontSize: 11, color: "#666" }}>{rev.from}</p>
                        </div>
                        <Stars value={rev.rating} />
                      </div>
                      <p style={{ fontSize: 12, color: "#888", lineHeight: 1.7 }}>{rev.text}</p>
                    </div>
                  ))}
                </div>
                {/* Carousel nav */}
                <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 8, marginTop: 24 }}>
                  <button className="sv-carousel-btn" style={{ width: 32, height: 32, background: "#1A1A1A", border: "1px solid #262626", borderRadius: 8 }}>
                    <img src="/images/12.png" alt="prev" style={{ width: 12, height: 12, objectFit: "contain" }} />
                  </button>
                  <div style={{ display: "flex", gap: 4 }}>
                    {[0, 1, 2].map(i => <span key={i} style={{ width: i === 1 ? 16 : 8, height: 4, borderRadius: 99, background: i === 1 ? "#E50000" : "#222" }} />)}
                  </div>
                  <button className="sv-carousel-btn" style={{ width: 32, height: 32, background: "#1A1A1A", border: "1px solid #262626", borderRadius: 8 }}>
                    <img src="/images/13.png" alt="next" style={{ width: 12, height: 12, objectFit: "contain" }} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: Movie Meta Sidebar */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div className="sv-card" style={{ padding: 24, display: "flex", flexDirection: "column", gap: 24 }}>
            {/* Released Year */}
            <div>
              <p style={{ fontSize: 12, color: "#666", marginBottom: 8, display: "flex", alignItems: "center", gap: 8 }}>
                <span>📅</span> Released Year
              </p>
              <p style={{ fontSize: 16, fontWeight: 700 }}>{resolvedMovie.year}</p>
            </div>

            {/* Available Languages */}
            <div style={{ borderTop: "1px solid #1F1F1F", paddingTop: 20 }}>
              <p style={{ fontSize: 12, color: "#666", marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
                <span>🌐</span> Available Languages
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {resolvedMovie.lang.map((l) => (
                  <span key={l} style={{ background: "#1A1A1A", border: "1px solid #262626", fontSize: 11, fontWeight: 500, padding: "5px 12px", borderRadius: 20, color: "#ccc" }}>{l}</span>
                ))}
              </div>
            </div>

            {/* Ratings */}
            <div style={{ borderTop: "1px solid #1F1F1F", paddingTop: 20 }}>
              <p style={{ fontSize: 12, color: "#666", marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
                <span>⭐</span> Ratings
              </p>
              <div style={{ display: "flex", gap: 24, background: "#141414", padding: 12, borderRadius: 8, border: "1px solid #1F1F1F" }}>
                <div>
                  <p style={{ fontSize: 11, color: "#666", marginBottom: 4 }}>IMDb</p>
                  <Stars value={resolvedMovie.imdbRating} />
                </div>
                <div style={{ borderLeft: '1px solid #1F1F1F', paddingLeft: 24 }}>
                  <p style={{ fontSize: 11, color: "#666", marginBottom: 4 }}>StreamVibe</p>
                  <Stars value={resolvedMovie.svRating} />
                </div>
              </div>
            </div>

            {/* Genres */}
            <div style={{ borderTop: "1px solid #1F1F1F", paddingTop: 20 }}>
              <p style={{ fontSize: 12, color: "#666", marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
                <span>🎬</span> Genres
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {(Array.isArray(resolvedMovie.genre) ? resolvedMovie.genre : [resolvedMovie.genre || "Action"]).map((g) => (
                  <span key={g} style={{ background: "#1A1A1A", border: "1px solid #262626", fontSize: 11, fontWeight: 500, padding: "5px 12px", borderRadius: 20, color: "#ccc" }}>{g}</span>
                ))}
              </div>
            </div>

            {/* Director */}
            <div style={{ borderTop: "1px solid #1F1F1F", paddingTop: 20 }}>
              <p style={{ fontSize: 12, color: "#666", marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
                <span>🎥</span> Director
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 12, background: "#141414", padding: 10, borderRadius: 10, border: "1px solid #1F1F1F" }}>
                <div style={{ width: 40, height: 40, borderRadius: 8, background: "#1A1A1A", border: "1px solid #262626", overflow: "hidden" }}>
                  {/* Using standard placeholder or actor image if director is actor */}
                  <img src="/images/58.png" alt={resolvedMovie.director} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600 }}>{resolvedMovie.director}</p>
                  <p style={{ fontSize: 11, color: "#666" }}>From India</p>
                </div>
              </div>
            </div>

            {/* Music */}
            <div style={{ borderTop: "1px solid #1F1F1F", paddingTop: 20 }}>
              <p style={{ fontSize: 12, color: "#666", marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
                <span>🎵</span> Music
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 12, background: "#141414", padding: 10, borderRadius: 10, border: "1px solid #1F1F1F" }}>
                <div style={{ width: 40, height: 40, borderRadius: 8, background: "#1A1A1A", border: "1px solid #262626", overflow: "hidden" }}>
                  <img src="/images/59.png" alt={resolvedMovie.music} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600 }}>{resolvedMovie.music}</p>
                  <p style={{ fontSize: 11, color: "#666" }}>From India</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Free Trial CTA */}
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 48px 64px" }}>
        <section style={{ position: "relative", borderRadius: 16, overflow: "hidden", minHeight: 160, display: "flex", alignItems: "center", border: '1px solid #1F1F1F' }}>
          <img src="/images/17.png" alt="CTA" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, #0F0F0F 20%, rgba(15,15,15,0.7) 100%)" }} />
          <div style={{ position: "relative", zIndex: 10, display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", padding: "32px 48px", flexWrap: 'wrap', gap: 20 }}>
            <div>
              <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8, letterSpacing: '-0.02em' }}></h2>
              <p style={{ fontSize: 13, color: "#ccc", maxWidth: 500, lineHeight: 1.6 }}></p>
            </div>
            <Link to="/plans" className="sv-btn-red" style={{ textDecoration: "none", fontSize: 14, padding: "14px 30px", borderRadius: 8, whiteSpace: "nowrap", fontWeight: 600 }}>
              Start a Free Trial
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};