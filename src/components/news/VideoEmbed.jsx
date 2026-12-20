import { useState } from "react";
import { LuPlay } from "react-icons/lu";

const VIDEO_ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;

export const getYouTubeId = (value = "") => {
  const text = String(value).trim();
  if (!text) return "";
  if (VIDEO_ID_PATTERN.test(text)) return text;

  let url;
  try {
    url = new URL(text);
  } catch {
    return "";
  }

  const host = url.hostname.replace(/^(www\.|m\.)/, "");
  if (host === "youtu.be") {
    const id = url.pathname.split("/").filter(Boolean)[0];
    return VIDEO_ID_PATTERN.test(id || "") ? id : "";
  }

  if (host === "youtube.com" || host === "youtube-nocookie.com") {
    const fromQuery = url.searchParams.get("v");
    if (VIDEO_ID_PATTERN.test(fromQuery || "")) return fromQuery;
    const [kind, id] = url.pathname.split("/").filter(Boolean);
    if (["embed", "shorts", "live"].includes(kind) && VIDEO_ID_PATTERN.test(id || "")) return id;
  }

  return "";
};

// Video, ilk tıklamaya kadar YouTube oynatıcısını yüklemeden kapak fotoğrafıyla durur.
// video.youtube boş bırakıldığında bölüm kapak fotoğrafı ve bağlantı notuyla görünür.
const VideoEmbed = ({ video }) => {
  const [playing, setPlaying] = useState(false);
  const youtubeId = getYouTubeId(video?.youtube);

  if (playing && youtubeId) {
    return (
      <div className="relative aspect-video overflow-hidden rounded-[1.75rem] bg-brand-950 ring-1 ring-white/10 shadow-[0_40px_70px_-40px_rgb(0_0_0/0.85)]">
        <iframe
          className="absolute inset-0 size-full border-0"
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={video.title || "Video"}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className="group relative aspect-video overflow-hidden rounded-[1.75rem] bg-brand-800 ring-1 ring-white/10 shadow-[0_40px_70px_-40px_rgb(0_0_0/0.85)]">
      {video.poster && (
        <img
          src={video.poster}
          alt=""
          loading="lazy"
          className="size-full object-cover object-[50%_55%] transition-transform duration-[1.6s] ease-out group-hover:scale-[1.04]"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-brand-950/85 via-brand-950/5 to-brand-950/20"
      />
      <button
        type="button"
        onClick={() => youtubeId && setPlaying(true)}
        aria-disabled={!youtubeId}
        aria-label={youtubeId ? "Videoyu oynat" : "Video bağlantısı henüz eklenmedi"}
        className={
          youtubeId
            ? "absolute inset-0 grid cursor-pointer place-items-center"
            : "absolute inset-0 grid cursor-default place-items-center"
        }
      >
        <span className="grid size-20 place-items-center rounded-full bg-white text-brand-900 shadow-[0_20px_45px_-12px_rgb(0_0_0/0.65)] ring-8 ring-white/15 transition-transform duration-300 group-hover:scale-105 sm:size-24">
          <LuPlay className="ml-1 size-8 fill-current sm:size-9" aria-hidden="true" />
        </span>
      </button>
      <div className="pointer-events-none absolute inset-x-5 bottom-5 flex items-center justify-between gap-3 sm:inset-x-6 sm:bottom-6">
        <span className="rounded-full bg-brand-950/70 px-3 py-1 text-[0.68rem] font-semibold tracking-[0.16em] text-white uppercase backdrop-blur">
          YouTube
        </span>
        {!youtubeId && (
          <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white/90 backdrop-blur">
            Video bağlantısı eklenecek
          </span>
        )}
      </div>
    </div>
  );
};

export default VideoEmbed;
