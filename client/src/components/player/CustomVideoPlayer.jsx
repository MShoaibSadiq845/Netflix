import ReactPlayer from "react-player";

export const CustomVideoPlayer = ({ videoUrl, poster }) => {
  return (
    <div className="relative aspect-video w-full bg-black rounded-xl overflow-hidden shadow-2xl border border-slate-800">
      <ReactPlayer
        url={videoUrl}
        controls
        width="100%"
        height="100%"
        light={poster}
        playing
        config={{
          file: {
            attributes: {
              controlsList: "nodownload",
            },
          },
        }}
      />
    </div>
  );
};