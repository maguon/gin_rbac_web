import * as React from 'react';
import Button from '@mui/material/Button';
import { styled } from '@mui/material/styles';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import Typography from '@mui/material/Typography';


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



export default function SimpleModal(props) {
    const {title, children, footer, maxWidth, ...other} = props;
    return (
        <BootstrapDialog aria-labelledby="customized-dialog-title" open={props.open} onClose={props.onClose} >

            <DialogTitle sx={{ m: 0, p: 2 }} id="customized-dialog-title">
                {props.title}
            </DialogTitle>
            <IconButton
                aria-label="close"
                onClick={props.onClose}
                sx={(theme) => ({
                    position: 'absolute',
                    right: 8,
                    top: 8,
                    color: theme.palette.grey[500],
                })}
                >
                <CloseIcon />
            </IconButton>
            <DialogContent dividers>
                {children}
            </DialogContent>

            {props.showFooter && (
                <DialogActions>
                    {props.footer}
                </DialogActions>
            )}
        </BootstrapDialog>
    )
}
