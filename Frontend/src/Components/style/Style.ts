import {
    Box,
    Button,
    List,
    ListItem,
    styled,
    TextareaAutosize,
    TextField,
    Typography,
} from "@mui/material";

export const SpotifyHeaderStyle = styled(Box)({
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "8px",
    paddingRight: "30px",
    height: "64px",
    backgroundColor: "#000",
    marginBottom: "-8px",
});

export const DataBox = styled(Box)({
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "8px 10px",
    height: "64px",
    // backgroundColor: "#000",
    marginBottom: "-8px",

    "&:hover": {
        backgroundColor: "#1f1f1f",
        borderRadius: "6px",
    },
});

export const SpotifyHeaderSearchTextField = styled(TextField)(({ theme }) => ({
    "& .MuiOutlinedInput-root": {
        height: "48px",
        borderRadius: "24px",
        backgroundColor: "#1f1f1f",
        color: "white",
        transition: "background-color 0.3s ease, box-shadow 0.3s ease",

        "&.Mui-focused": {
            border: "none",
            backgroundColor: "#2a2a2a",
            boxShadow: "0 0 0 2px white",
        },

        "& fieldset": {
            border: "none",
        },

        // Autofill override
        "& input:-webkit-autofill": {
            WebkitBoxShadow: "transparent",
            WebkitTextFillColor: "white",
            transition: "background-color 5000s ease-in-out 0s",
        },
    },

    "& .MuiInputBase-input": {
        height: "48px",
        padding: "0 16px",
        boxSizing: "border-box",
        color: "white",
        paddingLeft: "0",
    },
}));

export const SpotifyHeaderSearchTextField2 = styled(TextField)(({ theme }) => ({
    "& .MuiOutlinedInput-root": {
        height: "48px",
        width: "430px",
        borderRadius: "6px",
        backgroundColor: "#1f1f1f",
        color: "white",
        transition: "background-color 0.3s ease, box-shadow 0.3s ease",

        "&.Mui-focused": {
            border: "none",
            backgroundColor: "#2a2a2a",
            // boxShadow: "0 0 0 2px white",
        },

        "& fieldset": {
            border: "none",
        },

        // Autofill override
        "& input:-webkit-autofill": {
            WebkitBoxShadow: "transparent",
            WebkitTextFillColor: "white",
            transition: "background-color 5000s ease-in-out 0s",
        },
    },

    "& .MuiInputBase-input": {
        height: "48px",
        padding: "0 16px",
        boxSizing: "border-box",
        color: "white",
        paddingLeft: "0",
    },
}));

export const SpotifyHeaderSearchTextField3 = styled(TextField)(({ theme }) => ({
    "& .MuiOutlinedInput-root": {
        backgroundColor: "#333",
        color: "white",
        transition: "background-color 0.3s ease, box-shadow 0.3s ease",
        boxShadow: "0 0 0 1px rgba(255, 255, 255, 0.5)",

        "&.Mui-focused": {
            border: "none",
            backgroundColor: "#333",
            boxShadow: "0 0 0 1px white",
        },

        "& fieldset": {
            border: "none",
        },

        "& input:-webkit-autofill": {
            WebkitBoxShadow: "transparent",
            WebkitTextFillColor: "white",
            transition: "background-color 5000s ease-in-out 0s",
        },
    },
}));

export const StyledTextarea = styled(TextareaAutosize)({
    width: "100%",
    resize: "none",
    backgroundColor: "#333",
    color: "white",
    padding: "10px 10px 0 10px",
    borderRadius: "5px",
    border: "none",
    outline: "none",
    transition: "background-color 0.3s ease",
    fontSize: "1rem",
    boxShadow: "0 0 0 1px rgba(255, 255, 255, 0.5)",

    "&:focus": {
        backgroundColor: "#333",
        boxShadow: "0 0 0 1px white",
    },
});

export const SpotifyLoginTextField = styled(TextField)(({ theme }) => ({
    "& .MuiOutlinedInput-root": {
        height: "48px",
        backgroundColor: "transparent",
        color: "white",
        transition: "background-color 0.3s ease, box-shadow 0.3s ease",
        width: "324px",
        borderRadius: "5px",

        // This handles border color on focus
        "&.Mui-focused": {
            border: "none",
            boxShadow: "0 0 0 0.08rem  white",
            // borderRadius: "5px",
        },

        // Override the default border from the notched outline
        "& fieldset": {
            border: "none",
        },

        "& input:-webkit-autofill": {
            WebkitBoxShadow: "transparent",
            WebkitTextFillColor: "white",
            transition: "background-color 5000s ease-in-out 0s",
        },
    },
    "& .MuiInputBase-input": {
        height: "48px",
        // padding: "0 16px",
        boxSizing: "border-box",
        color: "white",
        boxShadow: "0 0 0 0.08rem rgba(255, 255, 255, 0.5)",
        borderRadius: "5px",
    },

    "&:hover": {
        boxShadow: "0 0 0 0.08rem  white",
        borderRadius: "5px",
    },
}));

export const SpotifyHederText = styled(Typography)({
    fontSize: "0.9rem",
    fontWeight: "700",
    color: "#b3b3b3",
    cursor: "pointer",
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    "&:hover": {
        color: "white",
        scale: "1.05",
    },
});

export const SpotifyLoginButton = styled(Button)({
    backgroundColor: "transparent",
    color: "white",
    fontSize: "16px",
    fontWeight: "700",
    textTransform: "none",
    boxShadow: "0 0 0 0.08rem rgba(255, 255, 255, 0.5)",
    width: "324px",
    borderRadius: "30px",

    "&:hover": {
        boxShadow: "0 0 0 0.08rem  white",
    },
});

export const StyledListItem = styled(ListItem)({
    listStyleType: "none",
    padding: "12px 8px 12px 12px",
    fontFamily: "inherit",
});
