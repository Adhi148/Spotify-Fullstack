import { Box, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useOutletContext, useParams } from "react-router-dom"
import sapphireImg from "../../assets/sappire.jpg"
import edImg from "../../assets/edsheranImg.jpg"
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import AddIcon from '@mui/icons-material/Add';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import MenuIcon from '@mui/icons-material/Menu';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import "./sample.css"
import axiosInstance from "../../utils/axiosInstance";
import { useSong } from "../Context/SongContext";
import PauseIcon from '@mui/icons-material/Pause';

const Content = () => {

    const { id } = useParams();
    const [mainData, setMainData] = useState<any[]>([]);
    const { setAllData, allData, songPlaying, setSongPlaying } = useSong();

    const [data, _setData] = useState<any[]>([
        {
            id: 2,
            imgUrl: sapphireImg,
            songName: "Sapphire",
            songDisc: "Ed Sheeran",
            songReleaseDate: "2025-06-14",
            songDuration: {
                minutes: 3,
                seconds: 45,
            },
            totalSongs: 1,
            songReleaseYear: 2025,
            artistImg: edImg,
        },
    ]);

    const getSongById = () => {
        try {
            axiosInstance.get(`/song/getSongById?id=${id}`).then((response: any) => {
                setMainData([response.data])
            })
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getSongById()
    }, [id])

    const { scrolledPast100 } = useOutletContext<{ scrolledPast100: boolean }>();
    const currentSong = mainData[0];
    const totalSeconds = typeof currentSong?.duration === "number" ? currentSong.duration : 0;
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const releaseYear = currentSong?.releaseDate
        ? new Date(currentSong.releaseDate).getFullYear()
        : "";

    const handlePlayClick = () => {
        if (!currentSong) {
            return;
        }

        if (allData?.id === currentSong.id && songPlaying === false) {
            setSongPlaying(true)
        } else if (allData?.id !== currentSong.id) {
            setAllData(currentSong)
        }
        else {
            setSongPlaying(false)
        }
    }

    return (
        <Box
            sx={{
                width: "100%",
                height: "100%",
            }}
            color={"white"}
        >
            <Box sx={{ position: "relative" }}>

                <Box
                    sx={{
                        width: "100%",
                        height: "65px",
                        overflow: "hidden",
                        opacity: scrolledPast100 ? 1 : 0,
                        visibility: scrolledPast100 ? "visible" : "hidden",
                        transition: "opacity 0.3s ease, visibility 0.3s ease",
                        position: "sticky",
                        top: 0,
                        zIndex: 2,
                        backgroundColor: "black",
                        padding: "10px 20px"
                    }}
                >
                    <Box
                        sx={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            backgroundImage: `url(http://localhost:2001${currentSong?.imageUrl ?? ""})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            filter: "blur(5px)",
                            zIndex: 0,
                        }}
                    />
                    <Box
                        sx={{
                            position: "relative",
                            zIndex: 1,
                            display: "flex",
                            // justifyContent: "center",
                            gap: 2,
                            alignItems: "center",
                            height: "100%",
                        }}
                    >
                        <Box
                            sx={{
                                backgroundColor: "#1ED760",
                                borderRadius: "50%",
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                width: "48px",
                                height: "48px",
                                cursor: "pointer",
                            }}
                        >
                            <PlayArrowIcon sx={{ color: "black", fontSize: "30px" }} />
                        </Box>

                        <Box>
                            <Typography fontWeight={700} fontSize={"1.7rem"}>
                                {currentSong?.title}
                            </Typography>
                        </Box>
                    </Box>
                </Box>

                <Box
                    sx={{
                        width: "100%",
                        height: "276px",
                        position: "relative",
                        overflow: "hidden",
                        marginTop: "-65px"
                    }}
                >
                    <Box
                        sx={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            backgroundImage: `url(http://localhost:2001${currentSong?.imageUrl ?? ""})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            filter: "blur(50px)",
                            zIndex: 0,
                        }}
                    />

                    <Box
                        sx={{
                            position: "relative",
                            zIndex: 1,
                            display: "flex",
                            padding: "25px",
                            gap: "20px",
                            height: "100%",
                        }}
                    >
                        <Box sx={{ height: "100%", width: "232px" }}>
                            <img src={`http://localhost:2001${currentSong?.imageUrl ?? ""}`} alt="song" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "5px" }} />
                        </Box>

                        <Box
                            sx={{
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "flex-end",
                                gap: "10px",
                            }}
                        >
                            <Box>
                                <Typography variant="h6" fontSize={"14px"} color={"#B3B3B3"} lineHeight={0.7} fontWeight={700}>Single</Typography>
                            </Box>
                            <Box>
                                <Typography variant="h6" fontSize={"2.5rem"} color={"#FFFFFF"} lineHeight={0.9} fontWeight={700}>
                                    {currentSong?.title}
                                </Typography>
                            </Box>
                            <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "5px" }}>
                                <Box sx={{ height: "24px", width: "24px", }}>
                                    <img src={data[0].artistImg} alt="artist" style={{ height: "100%", width: "100%", objectFit: "cover", borderRadius: "50%" }} />
                                </Box>
                                <Typography fontSize={"14px"} color={"#ffffff"} fontWeight={700}>{currentSong?.directorName}</Typography>
                                <Typography fontSize={"14px"} color={"#b3b3b3"}>•</Typography>
                                <Typography fontSize={"14px"} color={"#b3b3b3"}>
                                    {releaseYear}
                                </Typography>
                                <Typography fontSize={"14px"} color={"#b3b3b3"}>•</Typography>
                                <Typography fontSize={"14px"} color={"#b3b3b3"}>{data[0].totalSongs} song</Typography>
                                <Typography fontSize={"14px"} color={"#b3b3b3"}>•</Typography>
                                <Typography fontSize={"14px"} color={"#b3b3b3"}>
                                    {minutes} min {seconds < 10 ? `0${seconds}` : seconds} sec
                                </Typography>
                            </Box>
                        </Box>
                    </Box>
                </Box>

                <Box sx={{ padding: "25px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: "35px" }}>
                        <Box
                            sx={{
                                backgroundColor: "#1ED760",
                                borderRadius: "50%",
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                width: "56px",
                                height: "56px",
                                cursor: "pointer",
                            }}
                            onClick={handlePlayClick}
                        >
                            {
                                currentSong?.id === allData?.id && songPlaying ? (
                                    <PauseIcon sx={{ color: "black", fontSize: "30px" }} />
                                ) : (

                                    <PlayArrowIcon sx={{ color: "black", fontSize: "30px" }} />
                                )
                            }
                        </Box>
                        <Box sx={{ width: "32px", height: "32px", borderRadius: "50%", border: "3px solid #B3B3B3", display: "flex", justifyContent: "center", alignItems: "center" }}>
                            <AddIcon sx={{ fontSize: "30px" }} />
                        </Box>
                        <Box sx={{ width: "32px", height: "32px", display: "flex", justifyContent: "center", alignItems: "center" }}>
                            <MoreHorizIcon sx={{ fontSize: "30px" }} />
                        </Box>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <Typography variant="h6" fontSize={"14px"} color={"#B3B3B3"} fontWeight={700}>Compact</Typography>
                        <MenuIcon sx={{ fontSize: "20px" }} />
                    </Box>
                </Box>

                <Box sx={{ borderRadius: "5px", padding: "10px 25px" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse" }}>
                        <thead>
                            <tr>
                                <th style={{ borderBottom: "1px solid rgba(179, 179, 179, 0.16)", padding: "10px 0", width: "10%", fontSize: "14px", color: "#B3B3B3" }}>#</th>
                                <th style={{ borderBottom: "1px solid rgba(179, 179, 179, 0.16)", padding: "10px 0", textAlign: "left", width: "50%", fontSize: "14px", color: "#B3B3B3" }}>Title</th>
                                <th style={{ borderBottom: "1px solid rgba(179, 179, 179, 0.16)", padding: "10px 0", textAlign: "left", width: "30%", fontSize: "14px", color: "#B3B3B3" }}>Artist</th>
                                <th style={{ borderBottom: "1px solid rgba(179, 179, 179, 0.16)", padding: "10px 0", textAlign: "left", width: "10%", fontSize: "14px", color: "#B3B3B3" }}><AccessTimeIcon /></th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                Array.isArray(mainData) && mainData.map((item, index) => (
                                    <tr key={index} className="table-row" onClick={() => handlePlayClick()}>
                                        <td style={{ textAlign: "center", padding: "10px 0", position: "relative" }}><span className="table-number">
                                            <Typography fontSize={"0.8rem"}>1</Typography>
                                        </span>
                                            {
                                                currentSong?.id === allData?.id && songPlaying ? (
                                                    <PauseIcon className="play-icon" />
                                                ) : (

                                                    <PlayArrowIcon className="play-icon" />
                                                )
                                            }
                                        </td>
                                        <td style={{ textAlign: "left", padding: "10px 0", fontSize: "16px", color: "#ffffff" }}>
                                            <Typography fontSize={"0.8rem"}>
                                                {item.title}
                                            </Typography>
                                        </td>
                                        <td style={{ textAlign: "left", padding: "10px 0", fontSize: "14px", color: "#B3B3B3" }}>
                                            <Typography fontSize={"0.8rem"}>
                                                {item.directorName}
                                            </Typography>
                                        </td>
                                        <td style={{ textAlign: "left", padding: "10px 0", fontSize: "14px", color: "#B3B3B3" }}>
                                            <Typography fontSize={"0.8rem"}>
                                                {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
                                            </Typography>
                                        </td>
                                    </tr>
                                ))
                            }
                        </tbody>
                    </table>
                </Box>

            </Box>
        </Box>
    )
}

export default Content
