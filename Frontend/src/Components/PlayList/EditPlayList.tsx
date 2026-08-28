import { Box, Button, Grid } from "@mui/material"
import img from "../../assets/thugLife.jpg"
import { SpotifyHeaderSearchTextField3, StyledTextarea } from "../style/Style"
import { useEffect, useState } from "react";
import { useSong } from "../Context/SongContext";

const EditPlayList = ({ data, handleSave }: { data: any, handleSave: (data: any) => void }) => {

    const [formData, setFormData] = useState<any>([]);
    const { setPlayListDataEdit } = useSong();

    useEffect(() => {
        setFormData(data)
    }, [data])

    const updateEditDetails = () => {
        handleSave(formData)
        setPlayListDataEdit(formData)

    }

    return (
        <Box>
            <Grid container gap={3} mt={1}>
                <Box sx={{
                    width: "180px",
                    height: "180px",
                }}>
                    <img src={img} alt="" style={{
                        width: "100%",
                        height: "100%",
                        borderRadius: "10px",
                    }} />
                </Box>
                <Grid container flexDirection="column" gap={2} width={"300px"}>
                    <Box>
                        <SpotifyHeaderSearchTextField3
                            fullWidth
                            id="fullWidth"
                            placeholder="Name"
                            size="small"
                            onChange={(e) => {
                                setFormData({
                                    ...formData,
                                    playlistName: e.target.value
                                })
                            }}
                            value={formData?.playlistName}
                        />
                    </Box>

                    <Box>
                        <StyledTextarea
                            placeholder="Description"
                            minRows={6}
                        />
                    </Box>

                    {/* </Box> */}
                </Grid>
            </Grid>
            <Grid container justifyContent="flex-end">
                <Button
                    sx={{
                        backgroundColor: "white",
                        color: "black",
                        fontSize: "15px",
                        borderRadius: "24px",
                        fontWeight: 700,
                        textTransform: "none",
                        marginTop: "10px",
                        padding: "10px 35px",
                    }}
                    onClick={updateEditDetails}
                >
                    Save
                </Button>
            </Grid>
        </Box>
    )
}

export default EditPlayList