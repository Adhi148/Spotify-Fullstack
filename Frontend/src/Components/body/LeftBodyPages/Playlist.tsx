import { Box, Typography } from "@mui/material"
import MusicNoteIcon from '@mui/icons-material/MusicNote';
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Playlist = ({ playListCount, playListData }: { playListCount: number, playListData: any }) => {

    const [selectedIndex, setSelectedIndex] = useState<any>();
    const [ prevCount, setPrevCount ] = useState(playListCount);
    const navigate = useNavigate();

    useEffect(() => {
        if(playListCount > prevCount){
            setSelectedIndex(playListCount - 1)
            navigate(`/PlayList/${playListData[playListCount - 1]?.id}`)
        }
        setPrevCount(playListCount)
    }, [playListCount])

    const operate = ( index : number ) => {
        setSelectedIndex(index)
        navigate(`/PlayList/${playListData[index]?.id}`)
    }

    return (
        <Box sx={{ padding: "10px 20px 20px" }}>
            <Box
                sx={{
                    backgroundColor: "#ffffff1a",
                    width: "max-content",
                    padding: "5px 15px 5px 15px",
                    borderRadius: "15px"
                }}
            >
                <Typography fontSize={"0.8rem"} fontWeight={700}>
                    PlayList
                </Typography>
            </Box>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1, flexWrap: "wrap", marginTop: "10px" }}>
                {playListData.map((item: any, index: number) => {
                    const isSelected = index === selectedIndex;

                    return (
                        <div
                            key={index}
                            onClick={() => operate(index)}
                            style={{
                                width: "100%",
                                backgroundColor: isSelected ? "#1ed76033" : "#ffffff1a",
                                color: "black",
                                borderRadius: 8,
                                padding: "10px",
                                display: "flex",
                                gap: "15px",
                                alignItems: "center",
                                cursor: "pointer"
                            }}
                        >
                            <Box
                                sx={{
                                    backgroundColor: "#282828",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    padding: "10px"
                                }}
                            >
                                <MusicNoteIcon sx={{ color: "white" }} />
                            </Box>
                            <Box>
                                <Typography color="#1ed760" fontSize={"1rem"} fontWeight={600}>
                                    {item.playlistName}
                                </Typography>
                                <Typography color="#b3b3b3" fontSize={"0.8rem"} fontWeight={600}>
                                    Playlist • {item.createdBy}
                                </Typography>
                            </Box>
                        </div>
                    );
                })}
            </Box>
        </Box>
    )
}

export default Playlist