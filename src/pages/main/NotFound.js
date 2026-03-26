import React, {useEffect} from 'react';
import {connect} from 'react-redux';
import {Box,Button,Grid,Stack,Typography} from '@mui/material';
import { getCurrentAdmin } from '../../store/actions/layout/AppAction'
const NotFound = (props) => {
    const {getCurrentAdmin } = props;
    useEffect(()=>{
        getCurrentAdmin();
    },[])
    return (
        <div>
            <Grid container justifyContent="center">
                <Stack direction="column" justifyContent="center" alignItems="center">
                <Typography color="textPrimary" variant="h2" align="center"><img style={{paddingTop: 60,width:640}} src="/404.svg" alt="404"/></Typography>
                <Typography variant="h3" gutterBottom>
                    您要访问的页面不存在.
                </Typography>
                <Typography variant="h5" gutterBottom>
                    请联系管理员，或者返回首页继续您的使用。
                </Typography>
                <Grid container justifyContent="center" style={{paddingTop:10}}>
                    <Button variant="outlined" size="large" href="/">返回首页</Button>
                </Grid>
                </Stack>
                
               
            </Grid>
            
        </div>
    )
}

const mapStateToProps = (state) => {
    return {}
};

const mapDispatchToProps = (dispatch) => ({
    
    getCurrentAdmin:()=>{dispatch(getCurrentAdmin())},
});

export default connect(mapStateToProps, mapDispatchToProps)(NotFound);