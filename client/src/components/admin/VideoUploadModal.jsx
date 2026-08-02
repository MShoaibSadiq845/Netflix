import { useFormik } from "formik";
import * as Yup from "yup";
import { Upload, X } from "lucide-react";

export const VideoUploadModal = ({ isOpen, onClose, onSubmit }) => {
  const formik = useFormik({
    initialValues: {
      title: "",
      description: "",
      genre: "Action",
      releaseYear: new Date().getFullYear(),
      duration: "120 mins",
      video: null,
      thumbnail: null,
    },
    validationSchema: Yup.object({
      title: Yup.string().required("Title is required"),
      description: Yup.string().required("Description is required"),
      genre: Yup.string().required("Genre is required"),
      releaseYear: Yup.number().required("Release year is required"),
      duration: Yup.string().required("Duration is required"),
      video: Yup.mixed().required("Video file is required"),
      thumbnail: Yup.mixed().required("Thumbnail image is required"),
    }),
    onSubmit: (values) => {
      const formData = new FormData();
      Object.keys(values).forEach((key) => {
        formData.append(key, values[key]);
      });
      onSubmit(formData);
    },
  });

  if (!isOpen) return null;

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)",
      zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 16
    }}>
      <div className="sv-card" style={{
        width: "100%", maxWidth: 500, padding: 32, position: "relative",
        background: "#141414", border: "1px solid #262626", maxHeight: "90vh", overflowY: "auto"
      }}>
        
        {/* Close Button */}
        <button onClick={onClose} style={{
          position: "absolute", top: 20, right: 20, background: "transparent", border: "none",
          color: "#999", cursor: "pointer"
        }} onMouseEnter={e => e.target.style.color = "#fff"} onMouseLeave={e => e.target.style.color = "#999"}>
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
          <div style={{ width: 36, height: 36, background: "rgba(168,85,247,0.1)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Upload className="w-5 h-5 text-[#a855f7]" />
          </div>
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: "#fff" }}>Upload New Video</h2>
            <p style={{ fontSize: 11, color: "#666" }}>Add movie or show metadata &amp; file streams</p>
          </div>
        </div>

        <form onSubmit={formik.handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Title */}
          <div>
            <label style={{ fontSize: 11, color: "#888", marginBottom: 6, display: "block" }}>Title</label>
            <input
              name="title"
              onChange={formik.handleChange}
              value={formik.values.title}
              placeholder="e.g. Inception"
              className="sv-input"
            />
            {formik.touched.title && formik.errors.title && (
              <span style={{ fontSize: 11, color: "#E50000", marginTop: 4, display: "block" }}>{formik.errors.title}</span>
            )}
          </div>

          {/* Description */}
          <div>
            <label style={{ fontSize: 11, color: "#888", marginBottom: 6, display: "block" }}>Description</label>
            <textarea
              name="description"
              onChange={formik.handleChange}
              value={formik.values.description}
              placeholder="Provide a brief movie plot overview..."
              className="sv-input"
              style={{ height: 72, resize: "none" }}
            />
            {formik.touched.description && formik.errors.description && (
              <span style={{ fontSize: 11, color: "#E50000", marginTop: 4, display: "block" }}>{formik.errors.description}</span>
            )}
          </div>

          {/* Metadata Row */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
            <div>
              <label style={{ fontSize: 11, color: "#888", marginBottom: 6, display: "block" }}>Genre</label>
              <input
                name="genre"
                onChange={formik.handleChange}
                value={formik.values.genre}
                placeholder="Action"
                className="sv-input"
              />
              {formik.touched.genre && formik.errors.genre && (
                <span style={{ fontSize: 11, color: "#E50000", marginTop: 4, display: "block" }}>{formik.errors.genre}</span>
              )}
            </div>
            <div>
              <label style={{ fontSize: 11, color: "#888", marginBottom: 6, display: "block" }}>Release Year</label>
              <input
                name="releaseYear"
                type="number"
                onChange={formik.handleChange}
                value={formik.values.releaseYear}
                placeholder="2026"
                className="sv-input"
              />
              {formik.touched.releaseYear && formik.errors.releaseYear && (
                <span style={{ fontSize: 11, color: "#E50000", marginTop: 4, display: "block" }}>{formik.errors.releaseYear}</span>
              )}
            </div>
            <div>
              <label style={{ fontSize: 11, color: "#888", marginBottom: 6, display: "block" }}>Duration</label>
              <input
                name="duration"
                onChange={formik.handleChange}
                value={formik.values.duration}
                placeholder="120 mins"
                className="sv-input"
              />
              {formik.touched.duration && formik.errors.duration && (
                <span style={{ fontSize: 11, color: "#E50000", marginTop: 4, display: "block" }}>{formik.errors.duration}</span>
              )}
            </div>
          </div>

          {/* Thumbnail */}
          <div>
            <label style={{ fontSize: 11, color: "#888", marginBottom: 6, display: "block" }}>Thumbnail Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => formik.setFieldValue("thumbnail", e.currentTarget.files[0])}
              style={{
                width: "100%", background: "#1A1A1A", border: "1px dashed #262626",
                borderRadius: 8, padding: 10, color: "#ccc", fontSize: 12
              }}
            />
            {formik.touched.thumbnail && formik.errors.thumbnail && (
              <span style={{ fontSize: 11, color: "#E50000", marginTop: 4, display: "block" }}>{formik.errors.thumbnail}</span>
            )}
          </div>

          {/* Video */}
          <div>
            <label style={{ fontSize: 11, color: "#888", marginBottom: 6, display: "block" }}>Video Stream File (MP4)</label>
            <input
              type="file"
              accept="video/*"
              onChange={(e) => formik.setFieldValue("video", e.currentTarget.files[0])}
              style={{
                width: "100%", background: "#1A1A1A", border: "1px dashed #262626",
                borderRadius: 8, padding: 10, color: "#ccc", fontSize: 12
              }}
            />
            {formik.touched.video && formik.errors.video && (
              <span style={{ fontSize: 11, color: "#E50000", marginTop: 4, display: "block" }}>{formik.errors.video}</span>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="sv-btn-red"
            disabled={formik.isSubmitting}
            style={{
              width: "100%", padding: "14px 0", borderRadius: 8, justifyContent: "center", border: "none",
              cursor: "pointer", marginTop: 12, background: "#a855f7"
            }}
            onMouseEnter={e => e.target.style.background = "#9333ea"}
            onMouseLeave={e => e.target.style.background = "#a855f7"}
          >
            {formik.isSubmitting ? "Uploading file structures..." : "Upload Video Content"}
          </button>
        </form>
      </div>
    </div>
  );
};