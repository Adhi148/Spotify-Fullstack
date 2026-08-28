import { Box, Typography } from "@mui/material"
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';
import FacebookIcon from '@mui/icons-material/Facebook';

const Footer2 = () => {
    return (
        <Box sx={{
            width: "100%",
            height: "100px",
            marginTop: "50px",
        }}>
            <Box
                sx={{
                    width: "100%",
                    // height: "100%",
                    padding: "0px 25px",
                }}
            >
                <Box
                    sx={{
                        width: "100%",
                        height: "1px",
                        borderTop: "1px solid rgba(255, 255, 255, 0.3)",
                        marginTop: "30px",
                    }}
                />
            </Box>

            <Box sx={{
                display: "flex",
                padding: "0px 35px",
                margin: "55px 0px 55px 0px",
                justifyContent: "space-between",

            }}>
                <Box sx={{
                    display: "flex",
                    justifyContent: "flex-start",
                    alignItems: "flex-start",
                    gap: "80px",
                    flexWrap: "wrap"
                }}>

                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "7px",
                        }}
                    >
                        <Typography sx={{ color: "#ffffff", fontSize: "16px", fontWeight: "600" }}>Company</Typography>
                        <Typography sx={{ color: "#B3B3B3", fontSize: "16px", }}>About</Typography>
                        <Typography sx={{ color: "#B3B3B3", fontSize: "16px", }}>Jobs</Typography>
                        <Typography sx={{ color: "#B3B3B3", fontSize: "16px", }}>For the Record</Typography>
                    </Box>

                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "7px",
                        }}
                    >
                        <Typography sx={{ color: "#ffffff", fontSize: "16px", fontWeight: "600" }}>Communities</Typography>
                        <Typography sx={{ color: "#B3B3B3", fontSize: "16px", }}>For Artists</Typography>
                        <Typography sx={{ color: "#B3B3B3", fontSize: "16px", }}>Developers</Typography>
                        <Typography sx={{ color: "#B3B3B3", fontSize: "16px", }}>Advertising</Typography>
                        <Typography sx={{ color: "#B3B3B3", fontSize: "16px", }}>Investors</Typography>
                        <Typography sx={{ color: "#B3B3B3", fontSize: "16px", }}>Vendors</Typography>
                    </Box>

                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "7px",
                        }}
                    >
                        <Typography sx={{ color: "#ffffff", fontSize: "16px", fontWeight: "600" }}>Useful Links</Typography>
                        <Typography sx={{ color: "#B3B3B3", fontSize: "16px", }}>Support</Typography>
                        <Typography sx={{ color: "#B3B3B3", fontSize: "16px", }}>Web Player</Typography>
                        <Typography sx={{ color: "#B3B3B3", fontSize: "16px", }}>Free Mobile App</Typography>
                    </Box>

                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "7px",
                        }}
                    >
                        <Typography sx={{ color: "#ffffff", fontSize: "16px", fontWeight: "600" }}>Spotify Plans</Typography>
                        <Typography sx={{ color: "#B3B3B3", fontSize: "16px", }}>Free</Typography>
                        <Typography sx={{ color: "#B3B3B3", fontSize: "16px", }}>Student</Typography>
                        <Typography sx={{ color: "#B3B3B3", fontSize: "16px", }}>Premium</Typography>
                        <Typography sx={{ color: "#B3B3B3", fontSize: "16px", }}>Family</Typography>
                        <Typography sx={{ color: "#B3B3B3", fontSize: "16px", }}>Business</Typography>
                    </Box>
                </Box>


                <Box
                    sx={{
                        display: "flex",
                        gap: "25px",
                    }}
                >
                    <Typography sx={{ color: "#ffffff", fontSize: "16px", fontWeight: "600", height: "50px", width: "50px", background: "rgb(41, 41, 41)", borderRadius: "50%", display: "flex", justifyContent: "center", alignItems: "center" }}><InstagramIcon /></Typography>
                    <Typography sx={{ color: "#ffffff", fontSize: "16px", fontWeight: "600", height: "50px", width: "50px", background: "rgb(41, 41, 41)", borderRadius: "50%", display: "flex", justifyContent: "center", alignItems: "center" }}><TwitterIcon /></Typography>
                    <Typography sx={{ color: "#ffffff", fontSize: "16px", fontWeight: "600", height: "50px", width: "50px", background: "rgb(41, 41, 41)", borderRadius: "50%", display: "flex", justifyContent: "center", alignItems: "center" }}><FacebookIcon /></Typography>
                </Box>
            </Box>

            <Box
                sx={{
                    width: "100%",
                    // height: "100%",
                    padding: "0px 25px",
                }}
            >
                <Box
                    sx={{
                        width: "100%",
                        height: "1px",
                        borderTop: "1px solid rgba(255, 255, 255, 0.3)",
                    }}
                />
            </Box>

            <Typography sx={{
                color: "#B3B3B3",
                fontSize: "14px",
                fontWeight: "600",
                padding: "0px 25px 70px 25px",
                marginTop: "20px",
            }}>© 2025 Spotify AB</Typography>
        </Box>
    )
}

export default Footer2