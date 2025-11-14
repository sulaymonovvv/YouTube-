import React, { useEffect, useState } from "react";
import VideoCard from "./VideoCard";

const VideoGrid = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://68fa6a99ef8b2e621e7feb11.mockapi.io/kamronbek/Videos") // o‘zingning endpoint URL’ni yoz
      .then((res) => res.json())
      .then((data) => {
        setVideos(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Xatolik:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="text-center text-white py-10">Yuklanmoqda...</p>;
  }

  return (
    <div className="px-4 py-6 transition-all duration-300">
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-3">
        {videos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </div>
  );
};

export default VideoGrid;
