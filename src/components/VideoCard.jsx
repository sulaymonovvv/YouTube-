import React from "react";

const VideoCard = ({ video }) => {
  return (
    <div className="w-full sm:w-[300px] md:w-[320px] lg:w-[340px] xl:w-[400px]">
      <div className="relative">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-[200px] object-cover rounded-lg"
        />
        <span className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-2 py-1 rounded">
          {video.duration}
        </span>
      </div>
      <div className="flex gap-3 mt-3">
        <img
          src={video.creatorAvatar}
          alt={video.creator}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div className="text-sm text-white">
          <p className="font-semibold line-clamp-2">{video.title}</p>
          <p className="text-gray-400">{video.creator}</p>
          <p className="text-gray-400 text-xs">
            {video.views} · {video.uploaded}
          </p>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
