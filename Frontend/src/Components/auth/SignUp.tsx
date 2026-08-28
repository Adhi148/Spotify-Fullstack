import { Box, Button, Divider } from "@mui/material"
import { Typography } from "@mui/material"
import spotifyLogo from "../../assets/Spotify_Primary_Logo_RGB_White.png"
import googleIcon from "../../assets/search.png"
import faceBookIcon from "../../assets/facebook.png"
import appleIcon from "../../assets/apple.png"
import { SpotifyLoginButton, SpotifyLoginTextField } from "../style/Style"
import { useNavigate } from "react-router-dom"
import { useEffect } from "react"
import axios from "axios"

const SignUp = () => {

    const navigate = useNavigate();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);
        console.log(data, "data");

        try {
            const response = await axios.post("http://localhost:2001/Auth/register", data);
            console.log(response.data, "response");
        } catch (error) {
            console.log(error, "error");
        }
    }

    return (
        <Box
            sx={{
                flex: 1,
                overflowY: "auto",
                width: "100%",
                height: "100vh"
            }}
        >
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#121212",
                    minHeight: "100%",
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        background: "linear-gradient(rgba(255, 255, 255, 0.1) 0%, rgb(0, 0, 0) 100%)",
                        height: "100%",
                        width: "100%",
                        padding: "32px",
                    }}
                >
                    <Box
                        sx={{
                            maxWidth: "734px",
                            width: "100%",
                            backgroundColor: "#121212",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        <Box
                            sx={{
                                width: "74px",
                                height: "100%",
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                padding: "32px 0 8px 0",
                            }}
                        >
                            <img src={spotifyLogo} alt="spotify-logo" style={{ width: "36px", height: "36px" }} />
                        </Box>

                        <Typography sx={{
                            color: "white",
                            fontSize: "32px",
                            fontWeight: "700",
                            marginBottom: "32px",
                        }}
                        >
                            Sign Up to Spotify
                        </Typography>

                        <form onSubmit={handleSubmit}>
                            <Box sx={{ width: "324px", marginBottom: "15px" }}>
                                {/* <Typography sx={{ color: "white", fontSize: "14px", fontWeight: "400", marginBottom: "8px" }}>Email</Typography> */}
                                <SpotifyLoginTextField fullWidth placeholder="name@domain.com" name="email" />
                            </Box>
                            <Box sx={{ width: "324px", marginBottom: "15px" }}>
                                {/* <Typography sx={{ color: "white", fontSize: "14px", fontWeight: "400", marginBottom: "8px" }}>Password</Typography> */}
                                <SpotifyLoginTextField fullWidth placeholder="Password" name="password" />
                            </Box>
                            <Box sx={{ width: "324px", marginBottom: "15px" }}>
                                {/* <Typography sx={{ color: "white", fontSize: "14px", fontWeight: "400", marginBottom: "8px" }}>Password</Typography> */}
                                <SpotifyLoginTextField fullWidth placeholder="Name" name="name" />
                            </Box>
                            <Box sx={{ width: "324px", marginBottom: "15px" }}>
                                {/* <Typography sx={{ color: "white", fontSize: "14px", fontWeight: "400", marginBottom: "8px" }}>Password</Typography> */}
                                <SpotifyLoginTextField fullWidth placeholder="Gender" name="gender" />
                            </Box>
                            <Box sx={{ width: "324px" }}>
                                <Button sx={{ width: "100%", height: "48px", backgroundColor: "#1ed760", color: "black", fontSize: "16px", fontWeight: "700", textTransform: "none", borderRadius: "30px" }} type="submit">
                                    Next
                                </Button>
                            </Box>
                        </form>

                        <Divider
                            sx={{
                                margin: "32px 0",
                                width: "70%",
                                // borderRight: "none",
                                // borderBottom: "none",
                                // borderLeft: "none",
                                borderTop: "1px solid rgb(41, 41, 41)",
                            }}
                        />

                        <Box
                            sx={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: "16px",
                            }}
                        >
                            <SpotifyLoginButton variant="contained" startIcon={<img src={googleIcon} alt="google-icon" style={{ width: "24px", height: "24px" }} />}>Continue with Google</SpotifyLoginButton>
                            <SpotifyLoginButton variant="contained" startIcon={<img src={faceBookIcon} alt="facebook-icon" style={{ width: "24px", height: "24px" }} />}>Continue with Facebook</SpotifyLoginButton>
                            <SpotifyLoginButton variant="contained" startIcon={<img src={appleIcon} alt="apple-icon" style={{ width: "24px", height: "24px", filter: "invert(1)" }} />}>Continue with Apple</SpotifyLoginButton>
                        </Box>


                        <Box sx={{ width: "324px", marginBottom: "32px", display: "flex", alignItems: "center", justifyContent: "center", gap: "5px", marginTop: "42px" }}>
                            <Typography sx={{ color: "#b3b3b3", fontSize: "14px", fontWeight: "400", marginBottom: "8px" }}>Already have an account?</Typography>
                            <Typography sx={{ color: "white", fontSize: "14px", fontWeight: "400", marginBottom: "8px", cursor: "pointer", "&:hover": { color: "#1ed760" } }} onClick={() => navigate("/login")}>Login to Spotify</Typography>
                        </Box>
                    </Box>
                </Box>


                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: "#121212",
                        minHeight: "80px",
                        width: "100%"
                    }}
                >
                    <Typography sx={{ color: "#b3b3b3", fontSize: "12px", fontWeight: "400" }}>This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply.</Typography>
                </Box>
            </Box>
        </Box>

    )
}

export default SignUp