import { createContext, useContext, useState, useMemo, useEffect, useRef } from "react";

const SongContext = createContext<any>(null);

export const SongProvider = ({ children }: { children: React.ReactNode }) => {
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const [playListDataEdit, setPlayListDataEdit] = useState<any[]>([]);

    const [playSong, setPlaySong] = useState(() => {
        return localStorage.getItem("currentSongUrl") || "";
    });

    const [songPlaying, setSongPlaying] = useState(false);

    const [allData, setAllData] = useState(() => {
        const storedData = localStorage.getItem("currentSongData");
        const parsedData = storedData ? JSON.parse(storedData) : {};
        return parsedData;
    });

    const [volume, setVolume] = useState(0.8);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [sideShow, setSideShow] = useState(false);

    useEffect(() => {
        localStorage.setItem("currentSongUrl", playSong);
    }, [playSong]);

    useEffect(() => {
        localStorage.setItem("currentSongData", JSON.stringify({...allData, from: "local"}));
    }, [allData]);

    const value = useMemo(() => ({
        videoRef,
        playSong,
        setPlaySong,
        allData,
        setAllData,
        songPlaying,
        setSongPlaying,
        volume,
        setVolume,
        currentTime,
        setCurrentTime,
        duration,
        setDuration,
        sideShow,
        setSideShow,
        playListDataEdit,
        setPlayListDataEdit
    }), [
        playSong,
        allData,
        songPlaying,
        volume,
        currentTime,
        duration,
        sideShow,
        playListDataEdit,
        setPlayListDataEdit
    ]);

    return (
        <SongContext.Provider value={value}>
            {children}
        </SongContext.Provider>
    );
};

export const useSong = () => useContext(SongContext);
