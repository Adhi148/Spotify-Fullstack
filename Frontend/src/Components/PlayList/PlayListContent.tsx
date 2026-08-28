import { useOutletContext, useParams } from "react-router-dom"
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import AddIcon from '@mui/icons-material/Add';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import MenuIcon from '@mui/icons-material/Menu';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import "../content/sample.css"
import { Box, Button, InputAdornment, Typography } from "@mui/material";
import MusicNoteIcon from '@mui/icons-material/MusicNote';
import { useEffect, useMemo, useState } from "react";
import { DataBox, SpotifyHeaderSearchTextField2 } from "../style/Style";
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import axiosInstance from "../../utils/axiosInstance";
import debounce from "lodash.debounce";
import { useSong } from "../Context/SongContext";
import Model from "../Model/Model";
import EditPlayList from "./EditPlayList";

interface type {
    playlistName: String,
    createdBy: String
}

const PlayListContent = () => {

    const { id } = useParams();
    const { scrolledPast100 } = useOutletContext<{ scrolledPast100: boolean }>() || false;
    const [tableData, setTableData] = useState<any[]>([]);
    const [ tableData2, setTableData2] = useState<any[]>([]);
    const [query, setQuery] = useState("");
    const [data, setData] = useState<any[]>([])
    const { setAllData } = useSong();
    const [playListData, setPlayListData] = useState<type | null>(null);
    const [open, setOpen] = useState(false);

    const getHindiSongsData = async (searchData: string) => {
        try {
            const response = await axiosInstance.get(`/song/getSongByName?title=${searchData}`);
            setData(response.data)
        } catch (error) {
            console.log(error)
        }
    }

    console.log({tableData2, tableData})

    const debouncedSearch = useMemo(() => debounce(getHindiSongsData, 500), []);

    const handleChange = (e: any) => {
        setQuery(e.target.value);
        debouncedSearch(e.target.value);
    };

    const handlePlayClick = (item: any) => {
        // if (allData?.id === mainData[0]?.id && songPlaying === false) {
        // setSongPlaying(true)
        // } else if (allData?.id !== mainData[0]?.id) {
        setAllData(item)
        // }
        // else {
        // setSongPlaying(false)
        // }
    }

    const getPlayListById = (id: string) => {
        axiosInstance.get(`/Playlist/getPlaylistById?id=${id}`).then((res) => {
            setPlayListData(res.data)
            setTableData(res.data.song)
        }).catch((err) => {
            console.log(err);
        })
    }

    useEffect(() => {
        if (id) {
            getPlayListById(id);
        }
    }, [id])

    const handleSave  = ( data: any) => {
        axiosInstance.put(`/Playlist/updatePlaylist`, data).then((res) => {
            getPlayListById(data.id);
            setOpen(false)

        }).catch((err) => {
            console.log(err)
        })
    }

    useEffect(() => {
        if (tableData2.length > 0 && playListData) {
            const mergedSongs = [
                ...tableData,
                ...tableData2.filter(
                    (newSong) => !tableData.some((existingSong) => existingSong.id === newSong.id)
                ),
            ];

            console.log(mergedSongs)

            setTableData(mergedSongs)

            const formData = {
                ...playListData,
                song: mergedSongs,
            };

            handleSave(formData);
        }
    }, [tableData2]);



    return (
        <Box>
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
                            backgroundColor: "#535353",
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
                                // backgroundImage: `url(http://localhost:2001${mainData[0]?.imageUrl})`,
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
                                    {playListData?.playlistName}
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
                        onClick={() => setOpen(true)}
                    >
                        <Box
                            sx={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                right: 0,
                                bottom: 0,
                                // backgroundImage: `url(http://localhost:2001${mainData[0]?.imageUrl})`,
                                background: `linear-gradient(transparent 0, rgba(0, 0, 0, .5) 100%), rgba(255, 255, 255, 0.5)`,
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
                                alignItems: "flex-end"
                            }}
                        >
                            <Box sx={{ height: "180px", width: "180px", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#282828", borderRadius: "10px" }}>
                                <MusicNoteIcon sx={{ fontSize: "5rem" }} />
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
                                    <Typography variant="h6" fontSize={"14px"} color={"#B3B3B3"} lineHeight={0.7} fontWeight={700}>Public Playlist</Typography>
                                </Box>
                                <Box>
                                    <Typography variant="h6" fontSize={"2.5rem"} color={"#FFFFFF"} lineHeight={0.9} fontWeight={700}>
                                        {playListData?.playlistName}
                                    </Typography>
                                </Box>
                                <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "5px" }}>
                                    <Typography fontSize={"14px"} color={"#ffffff"} fontWeight={700}>{playListData?.createdBy}</Typography>
                                    <Typography fontSize={"14px"} color={"#b3b3b3"}>•</Typography>
                                    <Typography fontSize={"14px"} color={"#b3b3b3"}>
                                        {/* {releaseYear} */}
                                    </Typography>
                                    {/* <Typography fontSize={"14px"} color={"#b3b3b3"}>•</Typography> */}
                                    {/* <Typography fontSize={"14px"} color={"#b3b3b3"}>{data[0].totalSongs} song</Typography> */}
                                    {/* <Typography fontSize={"14px"} color={"#b3b3b3"}>•</Typography> */}
                                    <Typography fontSize={"14px"} color={"#b3b3b3"}>
                                        {/* {minutes} min {seconds < 10 ? `0${seconds}` : seconds} sec */}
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
                            // onClick={handlePlayClick}
                            >
                                {/* {
                                    mainData[0]?.id === allData?.id && songPlaying ? (
                                        <PauseIcon sx={{ color: "black", fontSize: "30px" }} />
                                    ) : (

                                        <PlayArrowIcon sx={{ color: "black", fontSize: "30px" }} />
                                    )
                                } */}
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

                    {
                        tableData.length > 0 && (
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
                                            tableData.map((item, index) => (
                                                <tr key={index} className="table-row" onClick={() => handlePlayClick(item)}>
                                                    {/* onClick={() => handlePlayClick()} */}
                                                    <td style={{ textAlign: "center", padding: "10px 0", position: "relative" }}><span className="table-number">
                                                        <Typography fontSize={"0.8rem"}>{index + 1}</Typography>
                                                    </span>
                                                        {/* {
                                                            mainData[0]?.id === allData?.id && songPlaying ? (
                                                                <PauseIcon className="play-icon" />
                                                            ) : (

                                                                <PlayArrowIcon className="play-icon" />
                                                            )
                                                        } */}
                                                        <PlayArrowIcon className="play-icon" />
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
                                                            {Math.floor(item.duration / 60)}:{item?.duration % 60 < 10 ? `0${item?.duration % 60}` : item?.duration % 60}
                                                        </Typography>
                                                    </td>
                                                </tr>
                                            ))
                                        }
                                    </tbody>
                                </table>
                            </Box>
                        )
                    }

                    <Box sx={{ padding: "25px" }}>
                        <Typography fontSize={"24px"} fontWeight={700} mb={2}>
                            Let's find something for your playlist
                        </Typography>
                        <Box sx={{ height: "48px", width: "474px" }} mb={3} >
                            <SpotifyHeaderSearchTextField2
                                fullWidth
                                id="fullWidth"
                                placeholder="What do you want to listen to?"
                                value={query}
                                onChange={handleChange}
                                slotProps={{
                                    input:
                                    {
                                        startAdornment:
                                            <InputAdornment position="start">
                                                <SearchIcon sx={{ color: "#b3b3b3", fontSize: "25px" }} />
                                            </InputAdornment>,
                                        endAdornment:
                                            <InputAdornment position="end">
                                                <CloseIcon sx={{ color: "#b3b3b3", fontSize: "25px", cursor: "pointer", borderLeft: "1px solid #b3b3b3", width: "50px" }} onClick={() => setQuery("")} />
                                            </InputAdornment>,
                                    },
                                }}
                            />
                        </Box>
                        <Box>
                            {
                                data.map((item, index) => (
                                    <DataBox>
                                        <Box sx={{ display: "flex", gap: "20px", alignItems: "center" }}>
                                            <Box sx={{ height: "40px", width: "40px" }}>
                                                <img src={`http://localhost:2001${item.imageUrl}`} style={{ height: "100%", width: "100%", borderRadius: "5px" }} />
                                            </Box>
                                            <Box>
                                                <Typography fontSize={"16px"} fontWeight={700} sx={{
                                                    maxWidth: "200px",
                                                    whiteSpace: "nowrap",
                                                    overflow: "hidden",
                                                    textOverflow: "ellipsis",
                                                }}>
                                                    {
                                                        item.title
                                                    }
                                                </Typography>
                                                <Typography color="#b3b3b3" fontSize={"14px"} fontWeight={550}>
                                                    {
                                                        item.directorName
                                                    }
                                                </Typography>
                                            </Box>
                                        </Box>
                                        <Box sx={{ display: "flex", gap: "10px", alignItems: "center" }}>
                                            <Box>
                                                <Typography color="#b3b3b3" fontSize={"14px"} fontWeight={550}>
                                                    {
                                                        item.title
                                                    } ( from {
                                                        item.sourceName
                                                    } )
                                                </Typography>
                                            </Box>
                                            <Box>
                                                <Button variant="outlined" sx={{ color: "white", border: "1px solid white", borderRadius: "20px" }} onClick={() => setTableData2((prev) => [...prev, item])}>
                                                    Add
                                                </Button>
                                            </Box>
                                        </Box>
                                    </DataBox>
                                ))
                            }
                        </Box>
                    </Box>

                </Box>
            </Box>
            <Model open={open} setOpen={setOpen} header="Edit  Playlist Details" >
                <EditPlayList data={playListData} handleSave={handleSave} />
            </Model>
        </Box>
    )
}

export default PlayListContent
