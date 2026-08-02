import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { fetchVideosApi, downloadVideoApi } from "../../services/videoService";
import { toggleWatchlistApi } from "../../services/watchlistService";
import { activateFreeTrialApi } from "../../services/subscriptionService";
import { API_BASE_URL } from "../../utils/constants";
import { Loader } from "../../components/common/Loader";
import { useAuth } from "../../hooks/useAuth";
import toast from "react-hot-toast";

/* ─── Poster Card ─── */
const PosterCard = ({ item, width = 140 }) => (
  <Link to={`/movie/${item.id}`} style={{ textDecoration: "none", display: "block" }}>
    <div className="sv-movie-card" style={{ width, flexShrink: 0 }}>
      <img
        src={item.img}
        alt={item.title}
        style={{ width: "100%", aspectRatio: "2/3", objectFit: "cover", display: "block", borderRadius: 10 }}
      />
      {item.badge && (
        <span style={{
          position: "absolute", top: 8, left: 8,
          background: item.badge === "FREE" ? "#E50000" : "rgba(0,0,0,0.7)",
          border: item.badge === "PREMIUM" ? "1px solid rgba(255,255,255,0.2)" : "none",
          color: "#fff", fontSize: 9, fontWeight: 700, padding: "2px 6px", borderRadius: 4, letterSpacing: "0.05em",
        }}>
          {item.badge}
        </span>
      )}
      <div className="sv-movie-card-overlay" style={{ borderRadius: 10 }}>
        <div>
          <p style={{ fontSize: 11, fontWeight: 700, color: "#fff", marginBottom: 2, lineHeight: 1.3 }}>{item.title}</p>
          <p style={{ fontSize: 10, color: "#aaa" }}>{item.year}</p>
        </div>
      </div>
    </div>
  </Link>
);


/* ─── Section with paginated 7-cards-per-row carousel ─── */
const CARDS_PER_PAGE = 7;

const ContentRow = ({ title, items, topBadge }) => {
  const [page, setPage] = useState(0);

  if (!items || items.length === 0) return null;

  const totalPages = Math.ceil(items.length / CARDS_PER_PAGE);

  const goPrev = () => setPage((p) => Math.max(0, p - 1));
  const goNext = () => setPage((p) => Math.min(totalPages - 1, p + 1));

  return (
    <section style={{ marginBottom: 40 }}>
      <div className="sv-section-header">
        <div>
          {topBadge && (
            <span style={{ background: "#E50000", color: "#fff", fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 4, marginBottom: 8, display: "inline-block" }}>{topBadge}</span>
          )}
          <h3 className="sv-section-title">{title}</h3>
        </div>
        <div className="sv-carousel-nav">
          <button className="sv-carousel-btn" onClick={goPrev} disabled={page === 0} style={{ opacity: page === 0 ? 0.35 : 1 }}>
            <img src="/images/12.png" alt="prev" style={{ width: 14, height: 14, objectFit: "contain" }} />
          </button>
          <div style={{ display: "flex", gap: 4, padding: "0 4px" }}>
            {Array.from({ length: totalPages }).map((_, i) => (
              <span
                key={i}
                onClick={() => setPage(i)}
                style={{
                  width: i === page ? 16 : 8,
                  height: 4,
                  borderRadius: 99,
                  background: i === page ? "#E50000" : "#222",
                  cursor: "pointer",
                  transition: "width 0.3s, background 0.3s",
                  flexShrink: 0,
                }}
              />
            ))}
          </div>
          <button className="sv-carousel-btn" onClick={goNext} disabled={page >= totalPages - 1} style={{ opacity: page >= totalPages - 1 ? 0.35 : 1 }}>
            <img src="/images/13.png" alt="next" style={{ width: 14, height: 14, objectFit: "contain" }} />
          </button>
        </div>
      </div>

      {/* Carousel viewport — clips overflow */}
      <div style={{ overflow: "hidden", width: "100%" }}>
        <div
          style={{
            display: "flex",
            gap: 12,
            transition: "transform 0.45s cubic-bezier(0.4,0,0.2,1)",
            transform: `translateX(calc(-${page} * (100% + 12px)))`,
            willChange: "transform",
          }}
        >
          {/* Each "slide page" as a grouped flex row */}
          {Array.from({ length: totalPages }).map((_, pageIdx) => (
            <div
              key={pageIdx}
              style={{
                display: "flex",
                gap: 12,
                flexShrink: 0,
                width: "100%",
              }}
            >
              {items.slice(pageIdx * CARDS_PER_PAGE, pageIdx * CARDS_PER_PAGE + CARDS_PER_PAGE).map((item) => (
                <div key={item.id} style={{ flex: "0 0 calc((100% - 6 * 12px) / 7)", minWidth: 0 }}>
                  <PosterCard item={item} width="100%" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ─── Category Row for genres ─── */
const CategoryRow = ({ title }) => {
  const categories = [
    { name: "Action", image: "/images/7.png" },
    { name: "Adventure", image: "/images/8.png" },
    { name: "Comedy", image: "/images/9.png" },
    { name: "Drama", image: "/images/10.png" },
    { name: "Horror", image: "/images/11.png" },
    { name: "Genres", image: "/images/7.png" },
  ];

  const [page, setPage] = useState(0);
  const itemsPerPage = 5;
  const totalPages = Math.ceil(categories.length / itemsPerPage);

  const goPrev = () => setPage((p) => Math.max(0, p - 1));
  const goNext = () => setPage((p) => Math.min(totalPages - 1, p + 1));

  return (
    <section style={{ marginBottom: 40 }}>
      <div className="sv-section-header">
        <div>
          <h3 className="sv-section-title">{title}</h3>
        </div>
        <div className="sv-carousel-nav">
          <button className="sv-carousel-btn" onClick={goPrev} disabled={page === 0} style={{ opacity: page === 0 ? 0.35 : 1 }}>
            <img src="/images/12.png" alt="prev" style={{ width: 14, height: 14, objectFit: "contain" }} />
          </button>
          <div style={{ display: "flex", gap: 4, padding: "0 4px" }}>
            {Array.from({ length: totalPages }).map((_, i) => (
              <span
                key={i}
                onClick={() => setPage(i)}
                style={{
                  width: i === page ? 16 : 8,
                  height: 4,
                  borderRadius: 99,
                  background: i === page ? "#E50000" : "#222",
                  cursor: "pointer",
                  transition: "width 0.3s, background 0.3s",
                }}
              />
            ))}
          </div>
          <button className="sv-carousel-btn" onClick={goNext} disabled={page >= totalPages - 1} style={{ opacity: page >= totalPages - 1 ? 0.35 : 1 }}>
            <img src="/images/13.png" alt="next" style={{ width: 14, height: 14, objectFit: "contain" }} />
          </button>
        </div>
      </div>

      <div style={{ overflow: "hidden", width: "100%" }}>
        <div
          style={{
            display: "flex",
            gap: 16,
            transition: "transform 0.45s cubic-bezier(0.4,0,0.2,1)",
            transform: `translateX(calc(-${page} * (100% + 16px)))`,
            willChange: "transform",
          }}
        >
          {Array.from({ length: totalPages }).map((_, pageIdx) => (
            <div
              key={pageIdx}
              style={{
                display: "flex",
                gap: 16,
                flexShrink: 0,
                width: "100%",
              }}
            >
              {categories.slice(pageIdx * itemsPerPage, pageIdx * itemsPerPage + itemsPerPage).map((cat, idx) => (
                <div key={idx} style={{ flex: "0 0 calc((100% - 4 * 16px) / 5)", minWidth: 0 }}>
                  <Link to="/browse" style={{ textDecoration: "none" }}>
                    <div className="sv-card" style={{ padding: 16, cursor: "pointer", borderRadius: 12 }}>
                      <div style={{ borderRadius: 8, overflow: "hidden", marginBottom: 12, background: "#0a0a0a" }}>
                        <img
                          src={cat.image}
                          alt={cat.name}
                          style={{ width: "100%", aspectRatio: "1.2", objectFit: "cover", display: "block", transition: "transform 0.3s" }}
                        />
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>{cat.name}</span>
                        <img src="/images/6.png" alt="→" style={{ width: 14, height: 14, objectFit: "contain", opacity: 0.6 }} />
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ─── Top 10 Grid ─── */
const Top10Grid = ({ items }) => {
  if (!items || items.length === 0) return null;

  return (
    <section style={{ marginBottom: 40 }}>
      <div className="sv-section-header" style={{ marginBottom: 16 }}>
        <h3 className="sv-section-title">Popular Top 10 in Genres</h3>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 12 }}>
        {items.slice(0, 10).map((item, i) => (
          <Link key={item.id} to={`/movie/${item.id}`} style={{ textDecoration: "none" }}>
            <div className="sv-movie-card" style={{ width: "100%" }}>
              <img src={item.img} alt={item.title} style={{ width: "100%", height: 180, objectFit: "cover", display: "block", borderRadius: 10 }} />
              <span style={{ position: "absolute", top: 8, left: 8, background: "rgba(0,0,0,0.7)", color: "#E50000", fontSize: 12, fontWeight: 800, padding: "2px 8px", borderRadius: 4, border: "1px solid rgba(229,0,0,0.3)" }}>
                #{i + 1}
              </span>
              {item.badge && (
                <span style={{
                  position: "absolute", top: 8, right: 8,
                  background: item.badge === "FREE" ? "#E50000" : "rgba(0,0,0,0.7)",
                  color: "#fff", fontSize: 9, fontWeight: 700, padding: "2px 6px", borderRadius: 4,
                }}>{item.badge}</span>
              )}
              <div className="sv-movie-card-overlay" style={{ borderRadius: 10 }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: "#fff" }}>{item.title}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

/* ─── Main Component ─── */
export const Browse = () => {
  const { user, fetchProfile, hasActiveAccess } = useAuth();
  const navigate = useNavigate();

  const [dbVideos, setDbVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [tab, setTab] = useState("movies"); // "movies" | "shows"
  const [heroIdx, setHeroIdx] = useState(0);
  const [showTrialExpiredModal, setShowTrialExpiredModal] = useState(false);

  // Free trial handler with expiration check
  const handleFreeTrial = async () => {
    if (!user) {
      toast.error("Please log in to activate your free trial");
      navigate("/login");
      return;
    }
    // Fast client-side check before hitting server
    if (user.hasUsedTrial) {
      const expired = !user.trialExpiresAt || new Date(user.trialExpiresAt) < new Date();
      if (expired) {
        setShowTrialExpiredModal(true);
        return;
      }
      toast.success("Your free trial is still active! Enjoy StreamVibe.");
      return;
    }
    try {
      const res = await activateFreeTrialApi();
      toast.success(res.message || "1-Day Free Trial activated successfully!");
      await fetchProfile();
    } catch (err) {
      const status = err.response?.status;
      const data = err.response?.data;
      if (status === 403 && data?.trialExpired) {
        setShowTrialExpiredModal(true);
        return;
      }
      if (status === 400 && data?.trialActive) {
        toast.success("Your free trial is still active! Enjoy StreamVibe.");
        return;
      }
      toast.error(data?.message || "Trial activation failed");
    }
  };

  // Fetch videos dynamically on load or genre change
  const fetchVideos = async () => {
    setLoading(true);
    try {
      const data = await fetchVideosApi(selectedGenre);
      setDbVideos(data || []);
    } catch (err) {
      toast.error("Failed to load catalog content");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, [selectedGenre]);

  // Map backend models to the UI-compatible schema
  const resolveImg = (v) => {
    // Prefer Cloudinary posterUrl (full https URL)
    if (v.posterUrl && v.posterUrl.startsWith("http")) return v.posterUrl;
    // Fall back to thumbnailUrl
    const thumb = v.thumbnailUrl || "";
    if (thumb.startsWith("http")) return thumb;
    if (thumb.startsWith("/images")) return thumb; // client public asset
    if (thumb.startsWith("/")) return `${API_BASE_URL}${thumb}`; // backend relative path
    return thumb || "/images/19.png"; // ultimate fallback
  };

  const mappedVideos = dbVideos.map((v) => ({
    id: v._id,
    title: v.title,
    description: v.description,
    genre: v.genre,
    year: v.releaseYear,
    img: resolveImg(v),
    // Simple logic: if badge isn't explicitly defined, determine based on presence of "Premium" or default to FREE
    badge: (v.genre.toLowerCase() === "adventure" || v.title.toLowerCase().includes("dark") || v.title.toLowerCase().includes("pathaan") || v.title.toLowerCase().includes("fast")) ? "PREMIUM" : "FREE",
    duration: v.duration,
    videoUrl: v.videoUrl
  }));

  // Filter mapped list based on Tab (Movies vs Shows)
  const isShow = (v) => {
    const dur = (v.duration || "").toLowerCase();
    return dur.includes("episode") || dur.includes("season") || v.title.toLowerCase().includes("series");
  };

  const moviesList = mappedVideos.filter(v => !isShow(v));
  const showsList = mappedVideos.filter(v => isShow(v));

  // Determine current viewing pool
  const currentPool = tab === "movies" ? moviesList : showsList;
  const heroPool = mappedVideos.slice(0, 5);
  const hero = heroPool[heroIdx];

  const handleWatchlistToggle = async (videoId) => {
    if (!user) {
      toast.error("Please log in to manage your watchlist");
      navigate("/login");
      return;
    }
    try {
      const res = await toggleWatchlistApi(videoId);
      toast.success(res.message);
      await fetchProfile();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update watchlist");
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

    try {
      const data = await downloadVideoApi(videoId);
      // Trigger native browser download prompt
      const url = window.URL.createObjectURL(new Blob([data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `${title}.mp4`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      toast.success("Download started!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Secure download failed");
    }
  };

  if (loading && dbVideos.length === 0) return <Loader />;

  return (
    <div style={{ minHeight: "100vh", background: "#0F0F0F", color: "#fff" }}>

      {/* ══ HERO BANNER ══ */}
      {hero && (
        <section className="sv-hero-section">
          <img src={hero.img} alt={hero.title} className="sv-hero-bg-img" />
          <div className="sv-hero-overlay-top-bottom" />
          <div className="sv-hero-overlay-left-right" />

          {/* Hero Content */}
          <div className="sv-hero-content-wrapper">
            <h1 className="sv-hero-title">{hero.title}</h1>
            <div className="sv-hero-meta">
              <span>{hero.year}</span>
              <span className="sv-hero-dot" />
              <span>{hero.genre}</span>
            </div>
            <div className="sv-hero-buttons">
              <Link to={`/movie/${hero.id}`} className="sv-btn-red hero-play-btn" style={{ textDecoration: "none" }}>
                ▶ Play Now
              </Link>
              <button
                className="sv-btn-dark hero-action-btn"
                onClick={() => handleWatchlistToggle(hero.id)}
              >
                {user?.watchlist?.includes(hero.id) ? "✓ Added" : "+ Add to List"}
              </button>
              <button
                className="sv-btn-dark hero-action-btn"
                onClick={() => handleDownload(hero.id, hero.title)}
              >
                ⬇ Download
              </button>
            </div>
          </div>

          {/* Hero thumbnails strip */}
          <div className="sv-hero-thumbnails-strip">
            {heroPool.map((m, i) => (
              <div key={m.id} onClick={() => setHeroIdx(i)} className={`sv-hero-thumbnail-item ${i === heroIdx ? 'active' : ''}`}>
                <img src={m.img} alt={m.title} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ══ CONTENT AREA ══ */}
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 48px" }}>

        {/* ══ GENRE FILTER BAR ══ */}
        <div style={{ marginTop: 40, display: "flex", flexDirection: "column", gap: 12 }}>
          <h4 style={{ fontSize: 13, fontWeight: 700, color: "#888", textTransform: "uppercase", letterSpacing: "0.05em" }}>Filter Catalog by Genre</h4>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {["All", "Action", "Horror", "Comedy", "Drama", "Sci-Fi", "Adventure", "Thriller"].map((g) => (
              <button
                key={g}
                onClick={() => setSelectedGenre(g)}
                style={{
                  background: selectedGenre === g ? "#E50000" : "#1A1A1A",
                  color: "#fff",
                  border: selectedGenre === g ? "none" : "1px solid #262626",
                  padding: "8px 18px",
                  borderRadius: 8,
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.2s"
                }}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div style={{ padding: "40px 0" }}><Loader /></div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 60, marginTop: 40 }}>
            {/* ================= MOVIES SECTION ================= */}
            {moviesList.length > 0 && (
              <div>
                {/* Red Movies Badge */}
                <div style={{ marginBottom: 20 }}>
                  <span style={{ background: "#E50000", color: "#fff", fontSize: 12, fontWeight: 800, padding: "6px 16px", borderRadius: 6, letterSpacing: "0.05em", textTransform: "uppercase" }}>
                    Movies
                  </span>
                </div>

                <CategoryRow title="Our Categories" />

                <Top10Grid items={moviesList} />

                <ContentRow title="Trending Now" items={moviesList.slice().reverse()} />

                <ContentRow title="New Releases" items={moviesList} topBadge="NEW" />

                <ContentRow title="Must - Watch Movies" items={moviesList.slice(2)} />
              </div>
            )}

            {/* ================= SHOWS SECTION ================= */}
            {showsList.length > 0 && (
              <div style={{ borderTop: "1px solid #1F1F1F", paddingTop: 40 }}>
                {/* Red Shows Badge */}
                <div style={{ marginBottom: 20 }}>
                  <span style={{ background: "#E50000", color: "#fff", fontSize: 12, fontWeight: 800, padding: "6px 16px", borderRadius: 6, letterSpacing: "0.05em", textTransform: "uppercase" }}>
                    Shows
                  </span>
                </div>

                <CategoryRow title="Our Genres" />

                <Top10Grid items={showsList} />

                <ContentRow title="Trending Shows Now" items={showsList.slice().reverse()} />

                <ContentRow title="New Released Shows" items={showsList} topBadge="NEW" />

                <ContentRow title="Must - Watch Shows" items={showsList.slice(2)} />
              </div>
            )}

            {moviesList.length === 0 && showsList.length === 0 && (
              <div style={{ padding: "80px 0", textAlign: "center", color: "#666" }}>
                <p style={{ fontSize: 16, fontWeight: 600 }}>No titles found matching this selection.</p>
                <p style={{ fontSize: 12, marginTop: 4 }}>Try selecting a different genre or upload catalog videos as Admin.</p>
              </div>
            )}
          </div>
        )}

        {/* Free Trial CTA */}
        <section style={{ position: "relative", borderRadius: 16, overflow: "hidden", minHeight: 180, display: "flex", alignItems: "center" }}>
          <img src="/images/17.png" alt="CTA" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ position: "absolute", inset: 0, background: "rgba(15,15,15,0.55)" }} />
          <div style={{ position: "relative", zIndex: 10, display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", padding: "36px 48px" }}>
            <div>

            </div>
            <button
              onClick={handleFreeTrial}
              className="sv-btn-red"
              style={{ fontSize: 14, padding: "14px 28px", borderRadius: 10, whiteSpace: "nowrap", flexShrink: 0, letterSpacing: "0.01em", border: "none", cursor: "pointer" }}
            >
              Start a Free Trial
            </button>
          </div>
        </section>
      </div>

      {/* Trial Expired Blocking Modal */}
      {showTrialExpiredModal && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 9999,
          background: "rgba(0,0,0,0.85)",
          display: "flex", alignItems: "center", justifyContent: "center",
          backdropFilter: "blur(6px)"
        }}>
          <div style={{
            background: "#141414", border: "1px solid #2a2a2a",
            borderRadius: 16, padding: "40px 36px",
            maxWidth: 440, width: "90%", textAlign: "center"
          }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>⏰</div>
            <h2 style={{ fontSize: 22, fontWeight: 900, marginBottom: 12, color: "#fff" }}>Your Free Trial is Over</h2>
            <p style={{ fontSize: 13, color: "#888", lineHeight: 1.7, marginBottom: 28 }}>
              Your free trial has expired. To continue enjoying unlimited access to all movies and shows, please subscribe to one of our plans.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
              <button
                onClick={() => setShowTrialExpiredModal(false)}
                style={{
                  background: "transparent", border: "1px solid #333",
                  color: "#888", padding: "11px 22px", borderRadius: 8,
                  fontSize: 13, fontWeight: 600, cursor: "pointer"
                }}
              >
                Dismiss
              </button>
              <button
                onClick={() => { setShowTrialExpiredModal(false); navigate("/plans"); }}
                className="sv-btn-red"
                style={{ padding: "11px 22px", borderRadius: 8, fontSize: 13, fontWeight: 600, border: "none", cursor: "pointer" }}
              >
                View Subscription Plans
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};