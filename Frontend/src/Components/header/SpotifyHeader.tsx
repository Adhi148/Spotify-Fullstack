import { Box, Button, InputAdornment, Typography } from "@mui/material"
import { SpotifyHeaderSearchTextField, SpotifyHeaderStyle, SpotifyHederText, StyledListItem } from "../style/Style"
import spotifyLogo from "../../assets/Spotify_Primary_Logo_RGB_White.png"
import HomeIcon from '@mui/icons-material/Home';
import WebIcon from '@mui/icons-material/Web';
import SearchIcon from '@mui/icons-material/Search';
import DownloadIcon from '@mui/icons-material/Download';
import { useNavigate } from "react-router-dom";
import { isAuthenticated } from "../pageNotFound/IsAuthenticated";
import { useEffect, useState } from "react";
import { useSnackbar } from "../Snackbar/UseSnackbar";

const SpotifyHeader = () => {

    const navigate = useNavigate();
    const [user, setUser] = useState<any>({});
    const [openLogout, setOpenLogout] = useState(false);
    const { showToast } = useSnackbar();


    const handleLoginButtonClick = () => {
        navigate("/login");
    }

    useEffect(() => {
        setUser(JSON.parse(localStorage.getItem("user") || "{}"));
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token")
        localStorage.removeItem("user")
        navigate("/login")
        localStorage.clear()
        showToast(`Comeback Again, ${user.name}`, {
            severity: "success",
            autoHideDuration: 2000,
        })
    }


    return (
        <SpotifyHeaderStyle>
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                }}
            >
                <Box
                    sx={{
                        width: "74px",
                        height: "100%",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                    }}
                    onClick={() => navigate("/")}
                >
                    <img src={spotifyLogo} alt="spotify-logo" style={{ width: "32px", height: "32px" }} />
                </Box>
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: "8px",
                    }}
                >
                    <Box
                        sx={{
                            width: "48px",
                            height: "48px",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            borderRadius: "50%",
                            backgroundColor: "#1f1f1f",
                            marginLeft: "8px",
                        }}
                    >
                        <HomeIcon sx={{ color: "white", fontSize: "30px" }} />
                    </Box>
                    <Box sx={{ height: "48px", width: "474px" }}>
                        <SpotifyHeaderSearchTextField
                            fullWidth
                            id="fullWidth"
                            placeholder="What do you want to listen to?"
                            slotProps={{
                                input:
                                {
                                    startAdornment:
                                        <InputAdornment position="start">
                                            <SearchIcon sx={{ color: "#b3b3b3", fontSize: "25px" }} />
                                        </InputAdornment>,
                                    endAdornment:
                                        <InputAdornment position="end">
                                            <WebIcon sx={{ color: "#b3b3b3", fontSize: "25px", borderLeft: "1px solid #b3b3b3", width: "50px" }} />
                                        </InputAdornment>,
                                },
                            }}
                        />
                    </Box>
                </Box>
            </Box>
            <Box sx={{ height: "48px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: "8px", color: "white", height: "100%" }}>
                    <SpotifyHederText>Premium</SpotifyHederText>
                    <SpotifyHederText>Support</SpotifyHederText>
                    <SpotifyHederText>Download</SpotifyHederText>
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            height: "100%",
                            padding: "10px 16px",
                        }}
                    >
                        <Typography
                            sx={{
                                height: "100%",
                                fontSize: "100%",
                                border: "1px solid white",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                            }}
                        />
                    </Box>
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "20px",
                        }}
                    >
                        <SpotifyHederText>
                            <DownloadIcon sx={{ fontSize: "20px", marginRight: "4px" }} />Install App
                        </SpotifyHederText>
                        {
                            isAuthenticated() ? (
                                <Box sx={{ display: "flex", alignItems: "center", gap: "10px", position: "relative", zIndex: "10", userSelect: "none" }}>
                                    <SpotifyHederText onClick={() => setOpenLogout((prev) => !prev)}>{user.name}</SpotifyHederText>
                                    <Box sx={{ display: openLogout ? "block" : "none", position: "fixed", zIndex: 2, right: "15px", top: "55px", backgroundColor:"#1f1f1f", width: "150px", padding: "5px" }}>
                                        <StyledListItem>
                                            <Typography variant="body1" fontSize={14}>Account</Typography>
                                        </StyledListItem>
                                        <StyledListItem>
                                            <Typography variant="body1" fontSize={14}>Setting</Typography>
                                        </StyledListItem>
                                        <StyledListItem onClick={handleLogout}>
                                            <Typography variant="body1" fontSize={14} sx={{cursor: "pointer"}}>Logout</Typography>
                                        </StyledListItem>
                                    </Box>
                                </Box>
                            ) : (
                                <>
                                    <SpotifyHederText onClick={() => navigate("/signUp")}>Sign up</SpotifyHederText>
                                    <Button
                                        sx={{
                                            height: "100%",
                                            backgroundColor: "white",
                                            color: "black",
                                            fontSize: "14px",
                                            width: "100px",
                                            borderRadius: "24px",
                                            fontWeight: "700",
                                            textTransform: "none",
                                        }}
                                        onClick={handleLoginButtonClick}
                                    >
                                        Log in
                                    </Button>
                                </>
                            )
                        }
                    </Box>
                </Box>
            </Box>
        </SpotifyHeaderStyle>
    )
}

export default SpotifyHeader