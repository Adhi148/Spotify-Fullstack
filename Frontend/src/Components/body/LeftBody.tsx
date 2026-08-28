import { Box, Button, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import LanguageIcon from "@mui/icons-material/Language";
import MusicNoteIcon from "@mui/icons-material/MusicNote";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Playlist from "./LeftBodyPages/Playlist";
import axiosInstance from "../../utils/axiosInstance";
import { useSong } from "../Context/SongContext";

const extractPlaylistNumbers = (data: any[]) =>
    data
        .map((item) => {
            const match = item.playlistName?.match(/#(\d+)/);
            return match ? Number(match[1]) : null;
        })
        .filter((num): num is number => num !== null);

const LeftBody = () => {
    const [playListData, setPlayListData] = useState<any[]>([]);
    const [addPlayList, setAddPlayList] = useState(0);
    const [createPlaylistButtonClicked, setCreatePlaylistButtonClicked] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState<number>();
    const user = JSON.parse(localStorage.getItem("user") || "null");
    const navigate = useNavigate();
    const { playListDataEdit } = useSong();

    const getAllPlaylist = async () => {
        try {
            const res = await axiosInstance.get("/Playlist/getAllPlaylist");
            setPlayListData(res.data);

            const numbers = extractPlaylistNumbers(res.data);
            setAddPlayList(numbers.length ? numbers[numbers.length - 1] : 0);
        } catch (error) {
            console.error("Error fetching playlists:", error);
        }
    };

    const handleCreatePlaylist = async () => {
        const playlistCount = addPlayList + 1;
        try {
            await axiosInstance.post("/Playlist/createPlaylist", {
                playlistName: `PlayList #${playlistCount}`,
                createdBy: user?.name,
                playlistType: true,
                song: [],
            });

            const res = await axiosInstance.get("/Playlist/getAllPlaylist");
            const allPlaylists = res.data;
            setPlayListData(allPlaylists);

            const numbers = extractPlaylistNumbers(allPlaylists);
            setAddPlayList(numbers.length ? numbers[numbers.length - 1] : 0);

            const lastIndex = allPlaylists.length - 1;
            setSelectedIndex(lastIndex);
            navigate(`/PlayList/${allPlaylists[lastIndex].id}`);
        } catch (error) {
            console.error("Error creating playlist:", error);
        }
    };

    useEffect(() => {
        getAllPlaylist();
    }, []);

    useEffect(() => {
        if (playListDataEdit?.id) {
            getAllPlaylist();
        }
    }, [playListDataEdit?.id])


    const operate = (index: number) => {
        setSelectedIndex(index);
        navigate(`/PlayList/${playListData[index].id}`);
    };

    const CreatePlaylistButton = (
        <Box
            display="flex"
            alignItems="center"
            sx={{ backgroundColor: "#1f1f1f", padding: "5px 20px", borderRadius: "20px", gap: "5px", cursor: "pointer" }}
            onClick={handleCreatePlaylist}
        >
            <AddIcon sx={{ color: "rgba(255, 255, 255, 0.7)", fontWeight: 400 }} />
            <Typography>Create</Typography>
        </Box>
    );

    const EmptyState = (
        <Box
            sx={{
                width: "100%",
                height: "330px",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "20px",
                padding: "0 8px 8px",
                overflow: "auto",
            }}
        >
            {[
                {
                    title: "Create your first playlist",
                    subtitle: "it's easy, we'll help you",
                    button: "Create Playlist",
                    onClick: () => setCreatePlaylistButtonClicked(true),
                },
                {
                    title: "Let's find some podcasts to follow",
                    subtitle: "we'll keep you updated on new episodes",
                    button: "Browse Podcasts",
                },
            ].map((section, i) => (
                <Box
                    key={i}
                    sx={{
                        width: "100%",
                        backgroundColor: "#1f1f1f",
                        padding: "16px 20px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "flex-start",
                        gap: "5px",
                        borderRadius: "8px",
                    }}
                >
                    <Typography sx={{ color: "#ffffff", fontWeight: 700, fontSize: "16px" }}>{section.title}</Typography>
                    <Typography sx={{ color: "#ffffff", fontWeight: 700, fontSize: "14px" }}>{section.subtitle}</Typography>
                    <Button
                        sx={{
                            backgroundColor: "white",
                            color: "black",
                            fontSize: "14px",
                            borderRadius: "24px",
                            fontWeight: 700,
                            textTransform: "none",
                            marginTop: "10px",
                            padding: "5px 15px",
                        }}
                        onClick={section.onClick}
                    >
                        {section.button}
                    </Button>
                </Box>
            ))}
        </Box>
    );

    return (
        <Box>
            <Box padding="12px 16px 8px">
                <Box display="flex" alignItems="center" justifyContent="space-between" height="35px">
                    <Typography sx={{ marginLeft: "4px", color: "#fff", fontWeight: 700, fontSize: "1rem" }}>
                        Your Library
                    </Typography>
                    {(createPlaylistButtonClicked || playListData.length > 0) && CreatePlaylistButton}
                </Box>
            </Box>

            <div>
                {createPlaylistButtonClicked ? (
                    <Playlist playListCount={addPlayList} playListData={playListData} />
                ) : playListData.length > 0 ? (
                    <Box sx={{ display: "flex", flexDirection: "column", gap: 1, marginTop: "10px", padding: "0 20px", height: "320px", overflow: "auto" }}>
                        {playListData.map((item, index) => {
                            const isSelected = index === selectedIndex;
                            return (
                                <Box
                                    key={index}
                                    onClick={() => operate(index)}
                                    sx={{
                                        width: "100%",
                                        backgroundColor: isSelected ? "#1ed76033" : "#ffffff1a",
                                        borderRadius: 1,
                                        padding: "10px",
                                        display: "flex",
                                        gap: "15px",
                                        alignItems: "center",
                                        cursor: "pointer",
                                    }}
                                >
                                    <Box
                                        sx={{
                                            backgroundColor: "#282828",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            padding: "10px",
                                        }}
                                    >
                                        <MusicNoteIcon sx={{ color: "white" }} />
                                    </Box>
                                    <Box>
                                        <Typography color="#1ed760" fontSize="1rem" fontWeight={600}>
                                            {item.playlistName}
                                        </Typography>
                                        <Typography color="#b3b3b3" fontSize="0.8rem" fontWeight={600}>
                                            Playlist • {item.createdBy}
                                        </Typography>
                                    </Box>
                                </Box>
                            );
                        })}
                    </Box>
                ) : (
                    EmptyState
                )}
            </div>

            <Box sx={{ margin: "32px 0px", padding: "0 24px", display: "flex", flexDirection: "column", gap: "10px" }}>
                {[
                    ["Legal", "Safety & Privacy Center", "Privacy Policy", "Cookie"],
                    ["About Ads", "Accessibility"],
                    ["Cookies"],
                ].map((row, i) => (
                    <Box key={i} sx={{ display: "flex", flexWrap: "wrap" }}>
                        {row.map((text) => (
                            <Typography key={text} sx={{ color: "#B3B3B3", fontSize: "11px", marginRight: "16px" }}>
                                {text}
                            </Typography>
                        ))}
                    </Box>
                ))}
            </Box>

            <Box sx={{ padding: "0 24px", marginBottom: "28px" }}>
                <Button
                    sx={{
                        backgroundColor: "transparent",
                        color: "white",
                        fontSize: "14px",
                        borderRadius: "24px",
                        fontWeight: "700",
                        textTransform: "none",
                        border: "1px solid #B3B3B3",
                        padding: "5px 20px",
                    }}
                    startIcon={<LanguageIcon sx={{ color: "white", fontSize: "16px" }} />}
                >
                    English
                </Button>
            </Box>
        </Box>
    );
};

export default LeftBody;
