import { useEffect } from "react";
import { useSong } from "../Context/SongContext";
import { Typography } from "@mui/material";
import "./Video.css";

const VideoBody = () => {

    const {
        videoRef,
        allData,
        songPlaying,
        setSongPlaying,
        volume,
        setCurrentTime,
        setDuration,
    } = useSong();
    const videoUrl = allData?.videoUrl ? `http://localhost:2001${encodeURI(allData.videoUrl)}` : "";

    useEffect(() => {
        const video = videoRef.current;
        if (!video || !videoUrl) return;

        video.volume = volume;

        if (songPlaying) {
            video.play().catch((err: any) => {
                console.warn("Video playback failed:", err);
                setSongPlaying(false);
            });
        } else {
            video.pause();
        }

        const updateTime = () => setCurrentTime(video.currentTime);
        const loadMeta = () => setDuration(video.duration);
        const handleEnded = () => setSongPlaying(false);
        const handleError = () => setSongPlaying(false);

        video.addEventListener("timeupdate", updateTime);
        video.addEventListener("loadedmetadata", loadMeta);
        video.addEventListener("ended", handleEnded);
        video.addEventListener("error", handleError);

        return () => {
            video.removeEventListener("timeupdate", updateTime);
            video.removeEventListener("loadedmetadata", loadMeta);
            video.removeEventListener("ended", handleEnded);
            video.removeEventListener("error", handleError);
        };
    }, [songPlaying, volume, videoUrl, videoRef, setCurrentTime, setDuration, setSongPlaying]);

    useEffect(() => {
        if (!allData) return;

        if (allData.from === "local") {
            setSongPlaying(false);
        } else if (videoUrl) {
            setSongPlaying(true);
        }
    }, [allData, videoUrl, setSongPlaying]);


    return (
        <div>
            <div style={{ position: "relative" }}>
                <Typography style={{ fontSize: "1.2rem", fontWeight: "bold", color: "white", position: "absolute", top: "10px", left: "10px", zIndex: 5 }}>
                    {allData.sourceName}
                </Typography>
                <div style={{ maxWidth: "420px", height: "580px" }}>
                    <video
                        ref={videoRef}
                        src={videoUrl}
                        className="video-body"
                    />
                </div>
                <div style={{ position: "absolute", top: "90%", left: "10px", zIndex: 5 }}>
                    <Typography style={{ fontSize: "1.2rem", fontWeight: "bold", color: "white" }}>
                        {allData.title}
                    </Typography>
                    <Typography style={{ fontSize: "1rem", color: "#b3b3b3" }}>
                        {allData.directorName}
                    </Typography>
                </div>
            </div>
        </div>
    );
};

export default VideoBody;
