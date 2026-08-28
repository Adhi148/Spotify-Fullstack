import { Box } from "@mui/material"
import "./sample.css"
import SongsList from "./SongsList"
import { useEffect, useState } from "react"
import axiosInstance from "../../utils/axiosInstance"


const MainContent = () => {

    const [data, setData] = useState<any[]>([]);
    const [kannadaSongs, setKannadaSongs] = useState<any[]>([]);

    const getHindiSongsData = async () => {
        try{
            const response = await axiosInstance.get("/song/get?type=hindi");
            setData(response.data);
        }catch(error){
            console.log(error)
        }
    }

    const getKannadaSongsData = async () => {
        try {
            const response = await axiosInstance.get("/song/get?type=kannada");
            setKannadaSongs(response.data);
        } catch (error) {
            console.log(error)
        }
    }


    useEffect(() => {
        getHindiSongsData()
        getKannadaSongsData()
    }, [])

    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                position: "relative",
            }}
        >
            <SongsList borderRadius={false} data={data} headerName="Hindi Songs"/>
            <SongsList borderRadius={false} data={kannadaSongs} headerName="Kannada Songs" />
        </Box>
    )
}

export default MainContent