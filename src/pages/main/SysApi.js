import React, { useEffect, useState } from 'react';
import {connect} from 'react-redux';

import {Alert,AlertTitle,Autocomplete, Box, Button,Card,CardContent,Divider,FormControl,FormHelperText,Grid,IconButton,
    TableContainer, Table, TableHead, TableRow, TableCell, TableBody,Tooltip,Select,MenuItem,
    InputLabel,Pagination,Paper,Stack, TextField,Typography} from '@mui/material';
import Icon from '@mdi/react'
import * as md from '@mdi/js'

import { createSysApi, deleteSysApi, getSysApi, updateSysApi } from '../../store/actions/main/SysApiAction';
import { getDateTime } from '../../utils/CommonUtil';
import SimpleModal from '../layout/SimpleModal';
import { useConfirm } from 'material-ui-confirm';
import { API_METHOD_LIST } from '../../utils/SysConst';

const sysAlert = require('../../utils/SysAlert');
const commonUtil = require('../../utils/CommonUtil')

const SysApi = (props) => {
   
    const btnArr = commonUtil.getBtns(props.btns);
    console.log(btnArr);
    const confirm = useConfirm();

    const [tag,setTag] = useState("");
    const [url,setUrl] = useState("");
    const [method,setMethod] = useState("");
    const [remark,setRemark] = useState("");
    const [apiList,setApiList] = useState([]);    
    const [pageNumber,setPageNumber] = useState(1)
    const [pageSize,setPageSize] = useState(10)
    const [total ,setTotal] = useState(0)
    const [validation,setValidation] = useState({});

    const [dialogVisible,setDialogVisible] = useState(false)
    const [dialogObj,setDialogObj] = useState({})

    const reset = () => {
        setTag("");
        setUrl("");
        setRemark("");
        setMethod("");
    }

    const validate = ()=>{
        const validateObj ={};
        if (!dialogObj.url) {
            validateObj.url ='请输入URL';
        }
        if (!dialogObj.method) {
            validateObj.method ='请选择方法';
        }
        if (!dialogObj.tag) {
            validateObj.tag ='请输入组别';
        }
        if (!dialogObj.remark) {
            validateObj.remark ='请填写描述信息';
        }
        setValidation(validateObj);
        return Object.keys(validateObj).length
    }

    const query = async (pageNumber) => {
        const queryObj ={
            pageNumber,pageSize,tag,url,remark,method
        }
        const res = await getSysApi(queryObj)
        if(res){
            if(res.success){
                if(res.data){
                    setApiList([...res.data.list])
                    setTotal(res.data.total)
                }
            }else{
                sysAlert.WarningAlert(res.msg)
            }
        }
    }

    const changePage = (i)=>{
        setPageNumber(i)
        query(i)
    }
    const openModal =(item)=>{
        setDialogObj(item);
        setDialogVisible(true);
    }

    const create = async (item) => {
        const errorCount = validate();
        if(errorCount===0){
            const res = await createSysApi(item);
            if(res){
                if(res.success){
                    sysAlert.InfoAlert("创建成功");
                    changePage(1);
                }else{
                    sysAlert.WarningAlert(res.msg);
                }
            }
            setDialogVisible(false)
        }
    }

    const update = async(item)=>{
         const errorCount = validate();
        if(errorCount===0){
            const res = await updateSysApi(item);
            if(res){
                if(res.success){
                    sysAlert.InfoAlert("更新成功");
                }else{
                    sysAlert.WarningAlert(res.msg);
                }
            }
            query(pageNumber);
            setDialogVisible(false);
        }
    }
    const del = (item) => {
        confirm({ title:`删除该 API 信息?`,description: `用户被授予的 ${item.url}  权限会一并被删除!`,confirmationText:"确定",cancellationText:"取消"})
        .then(async(e)=>{
            if(e.confirmed){
                const res = await deleteSysApi(item);
                if(res){
                    if(res.success){
                        sysAlert.InfoAlert("删除成功");
                    }else{
                        sysAlert.WarningAlert(res.msg);
                    }
                }
                query(pageNumber);
            }            
        }).catch(() => {
            console.log("取消!");
        });
    }

    useEffect(()=>{
        query(pageNumber);
    },[]);

    return (
        <Box style={{paddingTop:10}}>  
            <Typography gutterBottom variant="h6" >API管理</Typography>
            <Divider  style={{borderWidth:2}} />
            <Grid container  spacing={1} style={{paddingTop:10}}>
                <Grid size={{md:10}}>
                    <Grid container  spacing={1}>
                        <Grid size={{xs:3}}>
                            <TextField
                                fullWidth={true}
                                variant="outlined"
                                label="组别"
                                value={tag}
                                onChange={(e)=>setTag(e.target.value)}
                            />
                        </Grid>
                        <Grid size={{xs:3}}>
                            <TextField
                                fullWidth={true}
                                variant="outlined"
                                label="URL"
                                value={url}
                                onChange={(e)=>setUrl(e.target.value)}
                            />
                        </Grid>
                        <Grid size={{xs:3}}>
                            <TextField
                                fullWidth={true}
                                variant="outlined"
                                label="描述"
                                value={remark}
                                onChange={(e)=>setRemark(e.target.value)}
                            />
                        </Grid>
                        <Grid size={{xs:3}}>
                            <FormControl variant="outlined" fullWidth >
                                <InputLabel >方法</InputLabel>
                                <Select label="方法"
                                    value={method}
                                    onChange={(event, value) => {
                                        setMethod(event.target.value);
                                    }}>
                                    <MenuItem value={0} disabled>请选择</MenuItem>
                                    {API_METHOD_LIST.map((item) => (
                                        <MenuItem key={item.value} value={item.value}>{item.label}</MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                        
                    </Grid>
                </Grid>
                <Grid size={{md:2}} style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                    
                        <Tooltip title="重置">
                            <IconButton color="secondary" aria-label="reset" component="label" onClick={reset} >
                                <Icon path={md["mdiBackupRestore"]} size={1.5}/>
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="搜索">
                            <IconButton color="primary" aria-label="query" component="label" onClick={()=>{query(1);setPageNumber(1);}} >
                                <Icon path={md["mdiMagnify"]} size={1.5}/>
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="添加">
                            <IconButton color="primary" aria-label="query" component="label" onClick={()=>{openModal({})}} >
                                <Icon path={md["mdiPlus"]} size={1.5}/>
                            </IconButton>
                        </Tooltip>
                </Grid>
            </Grid>
            <Grid container spacing={2}>
                <TableContainer component={Paper} style={{marginTop:40}}>
                    <Table  size={'small'} aria-label="a dense table">
                        <TableHead >
                            <TableRow style={{height:50}}>
                                <TableCell  align="center">ID</TableCell>
                                <TableCell  align="center">组别</TableCell>
                                <TableCell  align="center">URL</TableCell>
                                <TableCell  align="center">方法</TableCell>
                                <TableCell  align="center">描述</TableCell>
                                <TableCell  align="center">修改时间</TableCell>
                                <TableCell  align="center">操作</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {   apiList && apiList.length>0 && apiList.map((row,index) => (
                                <TableRow key={"api_list_"+row.id}>
                                    <TableCell align="center" >{row.id}</TableCell>
                                    <TableCell align="center" >{row.tag}</TableCell>
                                    <TableCell align="center" >{row.url}</TableCell>
                                    <TableCell align="center" >{row.method}</TableCell>
                                    <TableCell align="center" >{row.remark}</TableCell>
                                    <TableCell align="center" >{getDateTime(row.UpdatedAt)}</TableCell>
                                    <TableCell align="center" >
                                        <IconButton  color="primary" aria-label="edit" component="label" onClick={()=>{openModal(row)}}>
                                            <Icon path={md["mdiLeadPencil"]} size={1}/>
                                        </IconButton>
                                        <IconButton  color="warning" aria-label="edit" component="label" onClick={()=>{del(row)}}>
                                            <Icon path={md["mdiDeleteForever"]} size={1}/>
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            ))}
                            { apiList.length === 0 &&
                                <TableRow style={{height:60}}><TableCell align="center" colSpan="10">暂无数据</TableCell></TableRow>
                            }
                        </TableBody>
                    </Table>
                </TableContainer>
            </Grid>
            {apiList.length>0 && 
                <Grid container justifyContent="space-between" alignItems="center" style={{paddingTop:10}}>
                    <Typography pl={2}>{total} 条</Typography>
                <Pagination page={pageNumber} onChange={(e,pageNumber)=>{changePage(pageNumber)}} count={Math.ceil(total/pageSize)} color="primary" />
                </Grid>
            }
            <SimpleModal
                maxWidth={'xl'}
                fullWidth
                title={"API设置-"+(dialogObj&&dialogObj.id||"新增")}
                open={dialogVisible}
                onClose={()=>setDialogVisible(false)}
                showFooter={true}
                footer={
                    <>
                        <Button variant="contained" color="primary" visible={false} onClick={()=>dialogObj.id?update(dialogObj):create(dialogObj)}>确定</Button>
                        <Button variant="outlined" onClick={()=>setDialogVisible(false)}>关闭</Button>
                    </>
                }>
                 
                <Box>
                    <Grid container spacing={1} mb={1}>
                        <Grid size={{xs:6}}>
                            <TextField label="组别" fullWidth margin="dense" variant="outlined" 
                                value={dialogObj.tag}
                                onChange={(e) => {
                                    setDialogObj({...dialogObj,tag:e.target.value});
                                }}
                                error={validation.tag&&validation.tag!=''}
                                helperText={validation.tag}
                            />
                        </Grid>
                        <Grid size={{xs:6}}>
                            <FormControl variant="outlined" fullWidth margin="dense">
                                <InputLabel>方法</InputLabel>
                                <Select label="方法"
                                    value={dialogObj.method}
                                    onChange={(event, value) => {
                                        setDialogObj({...dialogObj,method:event.target.value});
                                    }}
                                    error={validation.method&&validation.method!=''}
                                >
                                    {API_METHOD_LIST.map((item, index) => (
                                        <MenuItem key={item.value} value={item.value}>{item.label}</MenuItem>
                                    ))}
                                </Select>
                                {(validation.method&&validation.method!='') && <FormHelperText style={{color: 'red'}}>{validation.method}</FormHelperText>}
                            </FormControl>
                        </Grid>
                        <Grid size={{xs:12}}>
                            <TextField label="URL" fullWidth margin="dense" variant="outlined" 
                                value={dialogObj.url}
                                onChange={(e) => {
                                    setDialogObj({...dialogObj,url:e.target.value});
                                }}
                                error={validation.url&&validation.url!=''}
                                helperText={validation.url}
                            />
                        </Grid>
                        <Grid size={{xs:12}}>
                            <TextField label="描述" fullWidth margin="dense" variant="outlined" 
                                value={dialogObj.remark}
                                onChange={(e) => {
                                    setDialogObj({...dialogObj,remark:e.target.value});
                                }}
                                error={validation.remark&&validation.remark!=''}
                                helperText={validation.remark}
                            />
                        </Grid>
                    </Grid>
                </Box>
            </SimpleModal>
        </Box>
    )
}

const mapStateToProps = (state) => {
    return { }
};

const mapDispatchToProps = (dispatch) => ({
    
});

export default connect(mapStateToProps, mapDispatchToProps)(SysApi);