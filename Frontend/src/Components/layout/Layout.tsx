import SpotifyHeader from "../header/SpotifyHeader"
import Footer from "../footer/Footer"
import Body from "../body/Body"
import { isAuthenticated } from "../pageNotFound/IsAuthenticated"
import SongControl from "../footer/SongControl"

export const Layout = () => {
    return (
        <>
            <SpotifyHeader />
            <Body />
            {
                !isAuthenticated() ? (
                    <Footer />
                ) : (
                    <SongControl />
                )
            }
        </>
    )
}