import { Box, Typography } from "@mui/material"
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import "./sample.css"
import { useNavigate } from "react-router-dom";
import { useSong } from "../Context/SongContext";

const SongsList = ({ borderRadius, data, headerName }: { borderRadius: boolean, data: any, headerName: string }) => {

    const { setPlaySong, setAllData } = useSong();
    
    const navigate = useNavigate();

    const handleSongPlay = ( item : any | {}) =>{
        setPlaySong(item.url)
        setAllData(item)
    }

    return (
        <Box
            sx={{
                position: "relative",
                userSelect: "none"
            }}
        >
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 40px" }}>
                <Typography variant="h6" fontSize={"24px"} color={"#fffff"} fontWeight={700}>{headerName}</Typography>
                <Typography variant="h6" fontSize={"14px"} color={"#B3B3B3"} sx={{ "&:hover": { color: "#fff" } }}>Show all</Typography>
            </Box>
            <Box
                sx={{
                    display: "flex",
                    overflowX: "auto",
                    scrollbarWidth: "none",
                    msOverflowStyle: "none",
                    // position: "absolute",
                    "&::-webkit-scrollbar": {
                        display: "none",
                    },
                    width: "100%",
                    padding: "0 28px",
                }}

            >
                {
                    data.map((item: any, index: number) => (
                        <Box
                            key={index}
                            sx={{
                                width: "195.5px",
                                height: "100%",
                                padding: "12px",
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "flex-start",
                                gap: "8px",
                                borderRadius: "5px"
                            }}
                            className="main-content-box"
                        >
                            <Box
                                sx={{
                                    width: "171.5px",
                                    height: "171.5px",
                                    position: "relative",
                                    borderRadius: "5px"
                                }}
                            >
                                <img src={"http://localhost:2001" + item.imageUrl} alt="thug life" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: borderRadius ? "50%" : "5px" }} onClick={() => navigate(`/content/${item.id}`)} />
                                <Box
                                    sx={{
                                        position: "absolute",
                                        bottom: "0",
                                        backgroundColor: "#1ED760",
                                        borderRadius: "50%",
                                        display: "flex",
                                        justifyContent: "center",
                                        alignItems: "center",
                                        width: "48px",
                                        height: "48px",
                                        right: 10,
                                        cursor: "pointer",
                                    }}
                                    className="play-button"
                                    onClick={() => handleSongPlay(item)}
                                >
                                    <PlayArrowIcon sx={{ color: "black", fontSize: "35px" }}/>
                                </Box>
                            </Box>
                            <Box>
                                <Typography variant="h6" fontSize={"16px"}>{item.title}</Typography>
                                <Typography variant="h6" fontSize={"13px"} color={"#B3B3B3"}>{item.directorName}</Typography>
                            </Box>
                        </Box>
                    ))
                }
            </Box>
        </Box>
    )
}

export default SongsList