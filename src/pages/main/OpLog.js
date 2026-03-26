import React, {useEffect, useState} from 'react';
import {connect} from 'react-redux';

import {Autocomplete, Box, Button,Divider,FormControl,FormHelperText,Grid,IconButton,
    TableContainer, Table, TableHead, TableRow, TableCell, TableBody,Select,MenuItem,
    Tooltip,InputLabel,Pagination,Paper,Switch, TextField,Typography} from '@mui/material';
import { DatePicker, DatePickerToolbar } from '@mui/x-date-pickers/DatePicker';
import Icon from '@mdi/react';
import * as md from '@mdi/js';

import SimpleModal from '../layout/SimpleModal';
import { getAdminRole } from '../../store/actions/main/SysRoleAction';
import { API_METHOD_LIST } from '../../utils/SysConst';
import { deleteSysOpRecord, getSysOpRecord } from '../../store/actions/main/SysInfoAction';
import { useConfirm } from 'material-ui-confirm';

const sysAlert = require('../../utils/SysAlert');
const commonUtil = require('../../utils/CommonUtil');

const OpLog = (props) => {
    const confirm = useConfirm();
    const [recordList,setRecordList] = useState([]);
    const [roleList,setRoleList] = useState([]);

    const [adminId,setAdminId] = useState("");
    const [url,setUrl] = useState("");
    const [method,setMethod] = useState("");
    const [roleId,setRoleId] = useState("");
    const [createdStart,setCreatedStart] = useState(null);
    const [createdEnd,setCreatedEnd] = useState(null);


    const [pageNumber,setPageNumber] = useState(1);
    const [pageSize,setPageSize] = useState(10);
    const [total ,setTotal] = useState(0);
    const [dialogVisible,setDialogVisible] = useState(false);
    const [dialogObj,setDialogObj] = useState({});

    const queryAdminRoleList = async () => {
        const queryObj ={}
        const res = await getAdminRole(queryObj)
        if(res){
            if(res.success){
                if(res.data){
                    setRoleList([...res.data.list])
                }
            }else{
                sysAlert.WarningAlert(res.msg||"操作失败")
            }
        }
    }

    const query = async (pageNumber)=> {
         const queryObj ={
            pageNumber,pageSize,roleId,adminId,url,method,
        }
        if(createdStart != null && createdStart != ""){
            queryObj.createdStart = createdStart.format('YYYY-MM-DD')+ "T00:00:00Z"
        }
        if(createdEnd != null && createdEnd != ""){
            queryObj.createdEnd = createdEnd.format('YYYY-MM-DD')+ "T23:59:59Z"
        }
        const res = await getSysOpRecord(queryObj);
        if(res){
            if(res.success){
                if(res.data){
                    setRecordList([...res.data.list]);
                    setTotal(res.data.total)
                }
            }else{
                sysAlert.WarningAlert(res.msg||"操作失败")
            }
        }
    }

    const del = async(item)=>{
        confirm({ title:`删除该 操作记录 信息?`,description: `记录删除后将无法恢复!`,confirmationText:"确定",cancellationText:"取消"})
            .then(async(e)=>{
                if(e.confirmed){
                    const res = await deleteSysOpRecord(item);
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
    
    const reset = () => {
        
        setRoleId("");
        setUrl("");
        setMethod("");
        setAdminId("");
        setCreatedStart(null);
        setCreatedEnd(null);
    }
    const changePage = (i)=>{
        setPageNumber(i)
        query(i)
    }
    const openModal = (obj) => {
        setDialogObj(obj)
        setDialogVisible(true);
    };
    useEffect(()=>{
       queryAdminRoleList();
       query(1)
    },[])

    return (
        <Box style={{paddingTop:10}}>            
            <Typography  gutterBottom variant="h6" >接口日志</Typography>
            <Divider  style={{borderWidth:2}} /> 
            <Grid container  spacing={1} style={{paddingTop:10}}>
                <Grid size={{xs:10}}>
                    <Grid container  spacing={1}>
                        <Grid size={{xs:2}}>
                            <TextField
                                fullWidth={true}
                                variant="outlined"
                                label="用户ID"
                                value={adminId}
                                onChange={(e)=>setAdminId(e.target.value)}
                            />
                        </Grid>
                        <Grid size={{xs:2}}>
                            <TextField
                                fullWidth={true}
                                variant="outlined"
                                label="URL"
                                value={url}
                                onChange={(e)=>setUrl(e.target.value)}
                            />
                        </Grid>                        
                        
                        <Grid size={{xs:2}}>
                            <FormControl variant="outlined" fullWidth>
                                <InputLabel >方法</InputLabel>
                                <Select label="方法"
                                        value={method}
                                        onChange={(event, value) => {
                                            setMethod(event.target.value);
                                        }}
                                >
                                    <MenuItem value="">请选择</MenuItem>
                                    {API_METHOD_LIST.map((item) => (
                                        <MenuItem key={item.value} value={item.value}>{item.label}</MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                        
                        <Grid size={{xs:2}}>
                            <FormControl variant="outlined" fullWidth>
                                <InputLabel >群组</InputLabel>
                                <Select label="群组"
                                        value={roleId}
                                        onChange={(event, value) => {
                                            setRoleId(event.target.value);
                                        }}
                                >
                                    <MenuItem value="">请选择</MenuItem>
                                    {roleList.map((item) => (
                                        <MenuItem key={item.id} value={item.id}>{item.roleName}</MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid size={{xs:2}}>                            
                            <DatePicker label="操作开始日期" value={createdStart} onChange={setCreatedStart} disableFuture sx={{width:"100%"}} format="YYYY-MM-DD" />
                        </Grid>
                        <Grid size={{xs:2}}>                            
                            <DatePicker label="操作截止日期"  value={createdEnd}  onChange={setCreatedEnd} disableFuture sx={{width:"100%"}}  format="YYYY-MM-DD" />
                        </Grid>
                    </Grid>
                </Grid>
                <Grid size={{xs:2}}>
                    <Grid container spacing={2} alignItems="center" justifyContent="space-around"  style={{marginTop:1}}>
                        <Tooltip title="重置">
                            <IconButton color="secondary" aria-label="reset" component="label" onClick={reset} >
                                <Icon path={md["mdiBackupRestore"]} size={1.5}/>
                            </IconButton>
                        </Tooltip>
                        <IconButton color="primary" aria-label="query" component="label" onClick={()=>{query(1);setPageNumber(1);}}>
                            <Icon path={md["mdiMagnify"]} size={1.5}/>
                        </IconButton>
                    </Grid>                    
                </Grid>
            </Grid> 
            <Grid container spacing={2} >
                <TableContainer component={Paper} style={{marginTop:40}}>
                    <Table  size={'small'} aria-label="a dense table">
                        <TableHead >
                            <TableRow style={{height:50}}>
                                <TableCell  align="center">用户ID</TableCell>
                                <TableCell  align="center">用户名称</TableCell>
                                <TableCell  align="center">角色</TableCell>
                                <TableCell  align="center">URL</TableCell>
                                <TableCell  align="center">方法</TableCell>
                                <TableCell  align="center">创建时间</TableCell>
                                <TableCell  align="center">操作</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {recordList.length > 0 && recordList.map((row) => (
                                <TableRow key={row.id}>
                                    <TableCell align="center" >{row.adminId}</TableCell>
                                    <TableCell align="center">{row.adminName}</TableCell>
                                    <TableCell align="center">{row.roleName}</TableCell>
                                    <TableCell align="center">{row.url}</TableCell>
                                    <TableCell align="center">{row.method}</TableCell>
                                    <TableCell align="center">{commonUtil.getDateTime(row.CreatedAt)}</TableCell>
                                    <TableCell align="center">
                                        <IconButton  color="primary" aria-label="edit" component="label" onClick={() => {openModal(row)}} >
                                            <Icon path={md["mdiEye"]} size={1}/>
                                        </IconButton>
                                        <IconButton  color="warning" aria-label="edit" component="label" onClick={() => {del(row)}} >
                                            <Icon path={md["mdiDeleteForever"]} size={1}/>
                                        </IconButton>
                                                                       
                                    </TableCell>                                    
                                </TableRow>))}
                                {recordList.length === 0 &&
                                    <TableRow style={{height:60}}><TableCell align="center" colSpan="10">暂无数据</TableCell></TableRow>
                                }
                        </TableBody>
                    </Table>
                </TableContainer>
            </Grid>
            {recordList.length>0 && 
                <Grid container justifyContent="space-between" alignItems="center" style={{paddingTop:10}}>
                    <Typography pl={2}>{total} 条</Typography>
                <Pagination page={pageNumber} onChange={(e,pageNumber)=>{changePage(pageNumber)}} count={Math.ceil(total/pageSize)} color="primary" />
                </Grid>
            }
            <SimpleModal
                title={"日志信息"}
                open={dialogVisible}
                onClose={()=>{setDialogVisible(false)}}
                showFooter={true}
                footer={
                    <>
                        <Button variant="contained" onClick={()=>{setDialogVisible(false)}}>关闭</Button>
                    </>
                }
            >
                <Grid  container spacing={3}>
                    <Grid size={{xs:6}}>
                        <TextField fullWidth
                            margin='dense'
                            label="用户ID"
                            type="text"
                            variant="outlined"
                            disabled
                            value={dialogObj.adminId}

                        />
                    </Grid>
                    <Grid size={{xs:6}}>
                        <TextField fullWidth
                            margin='dense'
                            label="用户名称"
                            type="text"
                            variant="outlined"
                            disabled
                            value={dialogObj.adminName}

                        />
                    </Grid>
                    <Grid size={{xs:6}}>
                        <TextField fullWidth
                            margin='dense'
                            label="角色"
                            type="text"
                            variant="outlined"
                            disabled
                            value={dialogObj.roleName}

                        />
                    </Grid>
                    <Grid size={{xs:6}}>
                        <TextField fullWidth
                            margin='dense'
                            label="操作时间"
                            type="text"
                            variant="outlined"
                            disabled
                            value={commonUtil.getDateTime(dialogObj.CreatedAt)}
                        />
                    </Grid>
                    <Grid size={{xs:6}}>
                        <TextField fullWidth
                            margin='dense'
                            label="方法"
                            type="text"
                            variant="outlined"
                            disabled
                            value={dialogObj.method}
                        />
                    </Grid>
                    <Grid size={{xs:6}}>
                        <TextField fullWidth
                            margin='dense'
                            label="URL"
                            type="text"
                            variant="outlined"
                            disabled
                            value={dialogObj.url}
                        />
                    </Grid>
                    <Grid size={{xs:12}}>
                        <TextField fullWidth
                            margin='dense'
                            label="参数"
                            type="text"
                            variant="outlined"
                            disabled
                            multiline
                            rows={4}
                            value={dialogObj.params}
                        />
                    </Grid>
                </Grid>    
                
            </SimpleModal>      
        </Box>
    )
}


export default OpLog;