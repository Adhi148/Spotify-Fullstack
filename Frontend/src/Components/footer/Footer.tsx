import { Box, Button, Typography } from "@mui/material"
import { useNavigate } from "react-router-dom";

const Footer = () => {

    const navigate = useNavigate();

    return (
        <Box sx={{
            backgroundColor: "#000",
            padding: "0 8px 8px 8px",
        }}
        zIndex={2}
        >
            <div style={{
                color: "white",
                height: "66px",
                background: "linear-gradient(90deg, #af2896, #509bf5)",
                padding: "11px 24px 7px 15px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
            }}>
                <Box>
                    <Typography sx={{ fontSize: "14px", fontWeight: "700" }}>
                        Preview of Spotify
                    </Typography>
                    <Typography sx={{ fontSize: "16px", fontWeight: "400" }}>
                        Sign up to get unlimited songs and podcasts with occasional ads. No credit card needed.
                    </Typography>
                </Box>
                <Box>
                    <Button
                        sx={{
                            height: "100%",
                            backgroundColor: "white",
                            color: "black",
                            fontSize: "14px",
                            borderRadius: "24px",
                            fontWeight: "700",
                            textTransform: "none",
                            padding: "10px 20px",
                        }}
                        onClick={() => navigate("/signup")}
                    >
                        Sign up for free
                    </Button>
                </Box>
            </div>
        </Box>
    )
}

export default Footer