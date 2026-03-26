import React, {useEffect, useState} from 'react';
import {connect} from 'react-redux';

import {Alert,AlertTitle,Autocomplete, Box, Button,Card,CardContent,Divider,FormControl,FormHelperText,Grid,IconButton,
    TableContainer, Table, TableHead, TableRow, TableCell, TableBody,Select,MenuItem,
    InputLabel,Pagination,Paper,Stack, TextField,Typography} from '@mui/material';
import * as echarts from 'echarts';


const Home = (props) => {
    const {btns} = props;
    console.log(btns);
    const [title,setTitle] = useState("title")
    useEffect(()=>{
       setTitle("Home");
       console.log('setTitle');
    },[])
    return (
        <Box style={{paddingTop:10}}>       
            <Alert  severity="success">
                <AlertTitle>欢迎登录业聘直播招聘运营管理平台{title}</AlertTitle>
                此平台为平台运营管理人员专用,可完成运营的日常任务以及查看平台的运营状况！
            </Alert>
           
        </Box>
    )
}

const mapStateToProps = (state) => {
    return {
        
    }
};

const mapDispatchToProps = (dispatch) => ({
    
});

export default connect(mapStateToProps, mapDispatchToProps)(Home);