import { Box } from "@mui/material"
import Footer2 from "../footer/Footer2"

const RightBox = ({ children }: any) => {
    return (
        <Box>
            {children}
            <Footer2 />
        </Box>
    )
}

export default RightBox