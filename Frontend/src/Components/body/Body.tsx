import { Box } from "@mui/material"
import LeftBody from "./LeftBody"
import RightBox from "./RightBox"
import { Outlet, useLocation } from "react-router-dom"
import { useEffect, useRef, useState } from "react"
import VideoBody from "./VideoBody"
import { useSong } from "../Context/SongContext"

const Body = () => {

    const rightBoxRef = useRef<HTMLDivElement>(null);
    const [scrolledPast100, setScrolledPast100] = useState(false);
    const location = useLocation();
    const { sideShow } = useSong();

    useEffect(() => {
        const box = rightBoxRef.current;

        const handleScroll = () => {
            if (!box) return;

            const scrollTop = box.scrollTop;
            setScrolledPast100(scrollTop > 100);
        };

        box?.addEventListener("scroll", handleScroll);
        return () => box?.removeEventListener("scroll", handleScroll);
    }, []);


    useEffect(() => {
        if (rightBoxRef.current) {
            rightBoxRef.current.scrollTo({
                top: 0,
            });
        }
    }, [location.pathname]);

    return (
        <Box sx={{
            display: "flex",
            flexDirection: "column",
            height: "calc(100vh - 150px)",
            backgroundColor: "#000",
            color: "white",
        }}
        >
            <Box display={"grid"} gridTemplateColumns={sideShow ? "1fr 4fr 1fr" : "1fr 4fr"} gap={"8px"} padding={"8px"}>

                <Box sx={{
                    width: "420px",
                    height: "calc(100vh - 146px)",
                    backgroundColor: "#121212",
                    borderRadius: "8px",
                    overflowY: "auto",

                    scrollbarWidth: "thin",
                    scrollbarColor: "rgba(255, 255, 255, 0.4) transparent",

                    // For WebKit browsers (Chrome, Edge, Safari)
                    "&::-webkit-scrollbar": {
                        width: "8px",
                    },
                    "&::-webkit-scrollbar-track": {
                        background: "transparent",
                    },
                    "&::-webkit-scrollbar-thumb": {
                        backgroundColor: "#888",
                        borderRadius: "4px",
                    },
                    "&::-webkit-scrollbar-thumb:hover": {
                        backgroundColor: "#555",
                    },

                    // REMOVE ALL BUTTONS (arrows) – this is the key
                    "&::-webkit-scrollbar-button:vertical:start:decrement": {
                        display: "none",
                        height: 0,
                    },
                    "&::-webkit-scrollbar-button:vertical:end:increment": {
                        display: "none",
                        height: 0,
                    },
                    "&::-webkit-scrollbar-button": {
                        display: "none",
                        height: 0,
                        width: 0,
                    },
                }}>
                    <LeftBody/>
                </Box>

                <Box
                    ref={rightBoxRef}
                    sx={{
                        minWidth: "100%",
                        height: "calc(100vh - 146px)",
                        backgroundColor: "#121212",
                        borderRadius: "8px",
                        overflowY: "auto",

                        // For Firefox  
                        scrollbarWidth: "thin",
                        scrollbarColor: "rgba(255, 255, 255, 0.4) transparent",

                        // For WebKit browsers (Chrome, Edge, Safari)
                        "&::-webkit-scrollbar": {
                            width: "8px",
                        },
                        "&::-webkit-scrollbar-track": {
                            background: "transparent",
                        },
                        "&::-webkit-scrollbar-thumb": {
                            backgroundColor: "#888",
                            borderRadius: "4px",
                        },
                        "&::-webkit-scrollbar-thumb:hover": {
                            backgroundColor: "#555",
                        },

                        "&::-webkit-scrollbar-button:vertical:start:decrement": {
                            display: "none",
                            height: 0,
                        },
                        "&::-webkit-scrollbar-button:vertical:end:increment": {
                            display: "none",
                            height: 0,
                        },
                        "&::-webkit-scrollbar-button": {
                            display: "none",
                            height: 0,
                            width: 0,
                        },
                    }}
                >
                    <RightBox>
                        <Outlet context={{ scrolledPast100 }} />
                    </RightBox>
                </Box>

                <Box sx={{
                    width: sideShow ? "420px" : "0px",
                    height: "calc(100vh - 146px)",
                    backgroundColor: "#121212",
                    borderRadius: "8px",
                    overflow: "hidden",
                    scrollbarWidth: "thin",
                    scrollbarColor: "rgba(255, 255, 255, 0.4) transparent",

                    // For WebKit browsers (Chrome, Edge, Safari)
                    "&::-webkit-scrollbar": {
                        width: "8px",
                    },
                    "&::-webkit-scrollbar-track": {
                        background: "transparent",
                    },
                    "&::-webkit-scrollbar-thumb": {
                        backgroundColor: "#888",
                        borderRadius: "4px",
                    },
                    "&::-webkit-scrollbar-thumb:hover": {
                        backgroundColor: "#555",
                    },

                    // REMOVE ALL BUTTONS (arrows) – this is the key
                    "&::-webkit-scrollbar-button:vertical:start:decrement": {
                        display: "none",
                        height: 0,
                    },
                    "&::-webkit-scrollbar-button:vertical:end:increment": {
                        display: "none",
                        height: 0,
                    },
                    "&::-webkit-scrollbar-button": {
                        display: "none",
                        height: 0,
                        width: 0,
                    },
                }}>
                    <VideoBody />
                </Box>

            </Box>
        </Box>
    )
}

export default Body