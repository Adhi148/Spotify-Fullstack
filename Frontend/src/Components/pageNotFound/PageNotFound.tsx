import { Button } from "@mui/material"

const PageNotFound = () => {
    return (
        <>
            <div>
                <h1>Page Not Found</h1>
                <p>The page you are looking for does not exist.</p>
                <Button href="/">Go to Home</Button>
            </div>
        </>
    )
}

export default PageNotFound