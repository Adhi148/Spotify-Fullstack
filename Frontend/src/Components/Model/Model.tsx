import * as React from 'react';
import Dialog from '@mui/material/Dialog';
// import DialogActions from '@mui/material/DialogActions';
import CloseIcon from '@mui/icons-material/Close';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { Grid, Typography } from '@mui/material';
import { ReactNode } from 'react';

const Model = ({ open, setOpen, header, children }: { open: boolean, setOpen: (open: boolean) => void, header: string, children: ReactNode }) => {

    const handleClose = () => {
        setOpen(false);
    };

    return (
        <React.Fragment>
            {/* <Button variant="outlined" onClick={handleClickOpen}>
                Slide in alert dialog
            </Button> */}
            <Dialog
                open={open}
                keepMounted
                onClose={() => setOpen(false)}
                aria-describedby="alert-dialog-slide-description"
            >
                <DialogTitle sx={{ backgroundColor: "#282828" }}>
                    <Grid container alignItems="center" justifyContent="space-between">
                        <Typography sx={{color: "white"}}>{header}</Typography>
                        <CloseIcon onClick={handleClose} sx={{ color: "white" }} />
                        {/* <Button onClick={handleClose}>Agree</Button> */}
                    </Grid>
                </DialogTitle>
                <DialogContent sx={{ backgroundColor: "#282828" }}>
                    <DialogContentText id="alert-dialog-slide-description">
                        {children}
                    </DialogContentText>
                </DialogContent>
                {/* <DialogActions>
                    <Button onClick={handleClose}>Disagree</Button>
                    <Button onClick={handleClose}>Agree</Button>
                </DialogActions> */}
            </Dialog>
        </React.Fragment>
    );
}

export default Model;