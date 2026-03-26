import * as React from 'react';
import { styled } from '@mui/material/styles';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import {AppBar, Box, Dialog,IconButton,Slide,Toolbar,Typography } from '@mui/material';

import Icon from '@mdi/react'
import * as md from '@mdi/js'

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogTitle-root': {
    backgroundColor: theme.palette.primary.main,
    color: "#FFF",
    minWidth: 400
  },
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2),
   
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1),
  },
}));

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function FullModal(props) {
    const {title, children, footer, maxWidth, ...other} = props;
    return (
        <BootstrapDialog aria-labelledby="customized-dialog-title" slots={{ transition: Transition }} fullScreen open={props.open} onClose={props.onClose} >
            <AppBar sx={{ position: 'relative' }}>
            <Toolbar>
                <Typography sx={{ ml: 2, flex: 1 }} variant="h6" component="div">
                {props.title}
                </Typography>
                <IconButton autoFocus color="inherit" onClick={props.onClose}>
                <Icon path={md["mdiClose"]} size={1} />
                </IconButton>
            </Toolbar>
            </AppBar>  
            <Box p={3}>
            {children}
            </Box>      
            
        </BootstrapDialog>
    )
}