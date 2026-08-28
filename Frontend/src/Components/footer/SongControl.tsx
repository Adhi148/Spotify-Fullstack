import { Box, IconButton, Slider, Typography } from "@mui/material";
import { useSong } from "../Context/SongContext";
import { useEffect, useState } from "react";
import Forward10Icon from '@mui/icons-material/Forward10';
import Replay10Icon from '@mui/icons-material/Replay10';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import VolumeOffIcon from '@mui/icons-material/VolumeOff';
import FullscreenIcon from '@mui/icons-material/Fullscreen';
import FullscreenExitIcon from '@mui/icons-material/FullscreenExit';
import SlideshowIcon from '@mui/icons-material/Slideshow';

const SongControl = () => {
    const {
        videoRef,
        allData,
        songPlaying,
        setSongPlaying,
        volume,
        setVolume,
        currentTime,
        setCurrentTime,
        duration,
        sideShow,
        setSideShow
    } = useSong();

    const [previousVolume, setPreviousVolume] = useState(0.5);
    const [fullScreen, setFullScreen] = useState(false);

    const togglePlayPause = () => {
        if (!videoRef.current) return;

        if (songPlaying) {
            setSongPlaying(false);
        } else {
            setSongPlaying(true);
        }
    };

    useEffect(() => {
        if (allData?.videoUrl) {
            setSideShow(true)
        } else {
            setSideShow(false)
        }
    }, [allData.videoUrl])

    const handleVolumeChange = (_e: Event, newValue: number | number[]) => {
        const vol = Array.isArray(newValue) ? newValue[0] : newValue;
        setVolume(vol);
        if (videoRef.current) {
            videoRef.current.volume = vol;
        }
        if (vol > 0) setPreviousVolume(vol);
    };

    const handleSeek = (_e: Event, newValue: number | number[]) => {
        const time = Array.isArray(newValue) ? newValue[0] : newValue;
        if (videoRef.current) {
            videoRef.current.currentTime = time;
        }
        setCurrentTime(time);
    };

    const forward10 = () => {
        if (videoRef.current) {
            videoRef.current.currentTime = Math.min(videoRef.current.currentTime + 10, duration);
        }
    };

    const backward10 = () => {
        if (videoRef.current) {
            videoRef.current.currentTime = Math.max(videoRef.current.currentTime - 10, 0);
        }
    };

    const formatTime = (seconds: number) => {
        const min = Math.floor(seconds / 60);
        const sec = Math.floor(seconds % 60);
        return `${min}:${sec < 10 ? "0" : ""}${sec}`;
    };

    return (
        <Box sx={{ backgroundColor: "#000", padding: "0 8px", zIndex: 2 }}>
            <div style={{
                color: "white",
                height: "100px",
                padding: "20px 24px 20px 15px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
            }}>
                {/* Song Info */}
                {allData.imageUrl ? (
                    <Box sx={{ width: "100%", display: "flex", alignItems: "center", gap: "15px" }}>
                        <Box sx={{ width: "56px", height: "56px" }}>
                            <img src={`http://localhost:2001${allData.imageUrl}`} alt="" style={{ width: "100%", height: "100%", borderRadius: "8px" }} />
                        </Box>
                        <Box>
                            <Typography fontSize={"14px"}>{allData.title}</Typography>
                            <Typography fontSize={"12px"} color="#B3B3B3">{allData.directorName}</Typography>
                        </Box>
                    </Box>
                ) : <Box width={"100%"}></Box>}

                {/* Controls */}
                <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%", gap: "5px" }}>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                        <IconButton onClick={backward10}>
                            <Replay10Icon sx={{ color: "#B3B3B3", width: 28, height: 28 }} />
                        </IconButton>
                        <button
                            style={{
                                height: 35,
                                width: 35,
                                backgroundColor: "white",
                                color: "black",
                                borderRadius: "50%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                cursor: "pointer"
                            }}
                            onClick={togglePlayPause}
                        >
                            {songPlaying ? <PauseIcon /> : <PlayArrowIcon />}
                        </button>
                        <IconButton onClick={forward10}>
                            <Forward10Icon sx={{ color: "#B3B3B3", width: 28, height: 28 }} />
                        </IconButton>
                    </Box>

                    {/* Seek Slider */}
                    <Box display="flex" alignItems="center" gap={2} sx={{ width: "100%" }}>
                        <Typography fontSize="12px" color="#B3B3B3" width="40px">
                            {formatTime(currentTime)}
                        </Typography>
                        <Slider
                            min={0}
                            max={duration}
                            step={0.1}
                            value={currentTime}
                            onChange={handleSeek}
                            sx={{
                                flexGrow: 1,
                                color: "white",
                                height: 3,
                                padding: "0px",
                                '& .MuiSlider-thumb': {
                                    width: 8,
                                    height: 8,
                                    backgroundColor: '#fff',
                                    '&:hover': {
                                        boxShadow: '0 0 0 8px rgba(255, 255, 255, 0.16)',
                                    },
                                },
                                '& .MuiSlider-rail': {
                                    opacity: 0.3,
                                    backgroundColor: '#bfbfbf',
                                },
                                '& .MuiSlider-track': {
                                    backgroundColor: '#fff',
                                },
                            }}
                        />
                        <Typography fontSize="12px" color="#B3B3B3" width="40px">
                            {formatTime(duration)}
                        </Typography>
                    </Box>
                </Box>

                {/* Volume & Fullscreen */}
                <Box sx={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-end', width: '100%', marginTop: "15px", gap: '10px' }}>
                    {/* Volume */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <SlideshowIcon sx={{ color: 'white', cursor: 'pointer' }} onClick={() => setSideShow(!sideShow)} style={{ color: sideShow ? "#1db954" : "white" }} />
                        {
                            volume !== 0 ? (
                                <VolumeUpIcon
                                    sx={{ color: 'white', cursor: 'pointer' }}
                                    onClick={() => {
                                        setPreviousVolume(volume);
                                        setVolume(0);
                                        if (videoRef.current) videoRef.current.volume = 0;
                                    }}
                                />
                            ) : (
                                <VolumeOffIcon
                                    sx={{ color: 'white', cursor: 'pointer' }}
                                    onClick={() => {
                                        setVolume(previousVolume || 0.5);
                                        if (videoRef.current) videoRef.current.volume = previousVolume || 0.5;
                                    }}
                                />
                            )
                        }
                        <Slider
                            min={0}
                            max={1}
                            step={0.01}
                            value={volume}
                            onChange={handleVolumeChange}
                            sx={{
                                width: 100,
                                height: 3,
                                color: 'white',
                                '& .MuiSlider-thumb': { width: 8, height: 8 },
                                '& .MuiSlider-track': { color: 'white' },
                                '& .MuiSlider-rail': { color: '#888' },
                            }}
                        />
                    </Box>

                    {/* Fullscreen */}
                    <Box>
                        {!fullScreen ? (
                            <FullscreenIcon sx={{ color: 'white', cursor: 'pointer' }} onClick={() => setFullScreen(true)} />
                        ) : (
                            <FullscreenExitIcon sx={{ color: 'white', cursor: 'pointer' }} onClick={() => setFullScreen(false)} />
                        )}
                    </Box>
                </Box>

                {/* Fullscreen View */}
                {fullScreen && (
                    <Box sx={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "calc(100vh - 82px)",
                        backgroundColor: "#000",
                        zIndex: 100,
                        overflow: "hidden",
                    }}>
                        <Box sx={{
                            width: "100%",
                            height: "100%",
                            backgroundImage: `url(http://localhost:2001${allData.imageUrl})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            filter: "blur(10px)",
                        }} />
                        <Box sx={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            width: "100%",
                            height: "100%",
                            backgroundColor: "rgba(0, 0, 0, 0.3)",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            color: "white",
                            fontSize: "24px",
                            flexDirection: "column"
                        }}>
                            <Box sx={{
                                position: "absolute",
                                top: 0,
                                width: "100%",
                                padding: "20px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between"
                            }}>
                                <Typography fontSize={"22px"} fontWeight={700}>{allData.title}</Typography>
                                <FullscreenExitIcon sx={{ color: 'white', cursor: 'pointer' }} onClick={() => setFullScreen(false)} />
                            </Box>
                            <Box sx={{ height: "400px", width: "400px" }}>
                                <img src={`http://localhost:2001${allData.imageUrl}`} alt="" style={{ height: "100%", width: "100%", borderRadius: "10px" }} />
                            </Box>
                        </Box>
                    </Box>
                )}
            </div>
        </Box>
    );
};

export default SongControl;
