import React, {useEffect, useState} from 'react';
import {connect, useSelector} from 'react-redux';
import {Autocomplete, Box, Button,Divider,FormControl,FormHelperText,Grid,IconButton,
    TableContainer, Table, TableHead, TableRow, TableCell, TableBody,Select,MenuItem,
    Tooltip,InputLabel,Pagination,Paper,Switch, TextField,Typography} from '@mui/material';
import Icon from '@mdi/react'
import * as md from '@mdi/js'
import { useConfirm } from 'material-ui-confirm';

import {getSysUserList,getSysUserTypeList,createSysUser,updateSysUser,exportSysUser, deleteSysUser} from '../../store/actions/main/SysUserAction'
import SimpleModal from '../layout/SimpleModal';
import { getAdminRole } from '../../store/actions/main/SysRoleAction';
import { GENDER_OPTS, USER_STATUS_OPTS } from '../../utils/SysData';

const sysAlert = require('../../utils/SysAlert');
const commonUtil = require('../../utils/CommonUtil');

const SysUser = (props) => {
    
    const {currentUser} = useSelector(state=>state.AppReducer);
    console.log(currentUser);
    const confirm = useConfirm();

    const [sysUserList,setSysUserList] = useState([]);
    const [roleList,setRoleList] = useState([]);
    const [id,setId] = useState("")
    const [phone,setPhone] = useState("")
    const [username,setUsername] = useState("")
    const [gender,setGender] = useState("")
    const [adminRoleId,setAdminRoleId] = useState("")
    const [status,setStatus] = useState("")

    const [pageNumber,setPageNumber] = useState(1);
    const [pageSize,setPageSize] = useState(10);
    const [total ,setTotal] = useState(0);
    const [validation,setValidation] = useState({});
    const [dialogVisible,setDialogVisible] = useState(false)
    const [dialogObj,setDialogObj] = useState({});

    useEffect(()=>{
        queryAdminRoleList()
        query(1);        
    },[])
    
    const exportCsv = () =>{
        console.log("export sys user");
    }
   

    const query = async (pageNumber) => {
        const queryObj ={
            pageNumber,pageSize,adminRoleId,username,phone,gender,status
        }
        const res = await getSysUserList(queryObj)
        if(res){
            if(res.success){
                if(res.data){
                    setSysUserList([...res.data.list])
                    setTotal(res.data.total)
                }
            }else{
                sysAlert.WarningAlert(res.msg||"操作失败")
            }
        }
    }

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

    const changePage = (i)=>{
        setPageNumber(i)
        query(i)
    }
    const openModal = (obj) => {
        setValidation({});
        setDialogObj(obj)
        setDialogVisible(true);
    };
    const reset = () => {
        setAdminRoleId("");
        setStatus("");
        setPhone("");
        setUsername("");
    }
    const validate = ()=>{
        const validateObj ={};
        if(dialogObj.id ==null){
            if (!dialogObj.password) {
                validateObj.password ='请输入用户密码';
            }
        }
        if (!dialogObj.roleId) {
            validateObj.roleId ='请选择角色';
        }
        if (!dialogObj.gender) {
            validateObj.gender ='请选择用户性别';
        }
        if (!dialogObj.username) {
            validateObj.username ='请输入用户姓名';
        }
        if (!dialogObj.email) {
            validateObj.email ='请输入邮箱';
        }
        if (!dialogObj.phone) {
            validateObj.phone ='请输入手机号码';
        }
        setValidation(validateObj);
        return Object.keys(validateObj).length
    };

    const create = async (item) => {
        console.log(item);
        const errorCount = validate();
        if(errorCount===0){
            const res = await createSysUser(item);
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
            const res = await updateSysUser(item);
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

    const del = async(item) => {
        confirm({ title:`删除该 用户 ${item.username} 信息?`,description: `删除后用户的记录数据将无法查看!`,confirmationText:"确定",cancellationText:"取消"})
            .then(async(e)=>{
                if(e.confirmed){
                    const res = await deleteSysUser(item);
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
    return (
        <Box style={{paddingTop:10}}>            
            <Typography  gutterBottom variant="h6" >系统用户</Typography>
            <Divider  style={{borderWidth:2}} />
            <Grid container  spacing={1} style={{paddingTop:10}}>
                <Grid size={{xs:10}}>
                    <Grid container  spacing={1}>
                        <Grid size={{xs:2}}>
                            <TextField
                                fullWidth={true}
                                variant="outlined"
                                label="编号"
                                value={id}
                                onChange={(e)=>setId(e.target.value)}
                            />
                        </Grid>
                        <Grid size={{xs:2}}>
                            <TextField
                                fullWidth={true}
                                variant="outlined"
                                label="手机"
                                value={phone}
                                onChange={(e)=>setPhone(e.target.value)}
                            />
                        </Grid>                        
                        <Grid size={{xs:2}}>
                            <TextField
                                fullWidth={true}
                                variant="outlined"
                                label="用户姓名"
                                value={username}
                                onChange={(e)=>setUsername(e.target.value)}
                            />
                        </Grid>
                        <Grid size={{xs:2}}>
                            <FormControl variant="outlined" fullWidth>
                                <InputLabel >性别</InputLabel>
                                <Select label="性别"
                                        value={gender}
                                        onChange={(event, value) => {
                                            setGender(event.target.value);
                                        }}
                                >
                                    <MenuItem value="">请选择</MenuItem>
                                    {GENDER_OPTS.map((item) => (
                                        <MenuItem key={item.value} value={item.value}>{item.label}</MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid size={{xs:2}}>
                            <FormControl variant="outlined" fullWidth>
                                <InputLabel >状态</InputLabel>
                                <Select label="状态"
                                        value={status}
                                        onChange={(event, value) => {
                                            setStatus(event.target.value);
                                        }}
                                >
                                    <MenuItem value="">请选择</MenuItem>
                                    {USER_STATUS_OPTS.map((item) => (
                                        <MenuItem key={item.value} value={item.value}>{item.label}</MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid size={{xs:2}}>
                            <FormControl variant="outlined" fullWidth>
                                <InputLabel >群组</InputLabel>
                                <Select label="群组"
                                        value={adminRoleId}
                                        onChange={(event, value) => {
                                            setAdminRoleId(event.target.value);
                                        }}
                                >
                                    <MenuItem value="">请选择</MenuItem>
                                    {roleList.map((item) => (
                                        <MenuItem key={item.id} value={item.id}>{item.roleName}</MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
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
                        <IconButton color="primary" aria-label="add" onClick={() => {openModal({})}} >
                            <Icon path={md["mdiPlusCircle"]} size={1.5}/>
                        </IconButton>
                        <IconButton  color="primary" aria-label="download" component="label" onClick={() => {exportCsv()}} >
                            <Icon path={md["mdiArrowDownBoldCircle"]} size={1.5}/>
                        </IconButton>
                    </Grid>                    
                </Grid>
            </Grid>
            <Grid container spacing={2} >
                <TableContainer component={Paper} style={{marginTop:40}}>
                    <Table  size={'small'} aria-label="a dense table">
                        <TableHead >
                            <TableRow style={{height:50}}>
                                <TableCell  align="center">ID</TableCell>
                                <TableCell  align="center">用户名称</TableCell>
                                <TableCell  align="center">角色</TableCell>
                                <TableCell  align="center">手机</TableCell>
                                <TableCell  align="center">邮箱</TableCell>
                                <TableCell  align="center">性别</TableCell>
                                <TableCell  align="center">创建时间</TableCell>
                                <TableCell  align="center">状态</TableCell>
                                <TableCell  align="center">操作</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {sysUserList.length > 0 && sysUserList.map((row) => (
                                <TableRow key={row.id}>
                                    <TableCell align="center" >{row.id}</TableCell>
                                    <TableCell align="center">{row.username}</TableCell>
                                    <TableCell align="center">{row.roleName}</TableCell>
                                    <TableCell align="center">{row.phone}</TableCell>
                                    <TableCell align="center">{row.email}</TableCell>
                                    <TableCell align="center">{commonUtil.getJsonValue(GENDER_OPTS, row.gender)}</TableCell>
                                    <TableCell align="center">{commonUtil.getDateTime(row.CreatedAt)}</TableCell>
                                    <TableCell align="center">{commonUtil.getJsonValue(USER_STATUS_OPTS, row.status)}</TableCell>
                                    <TableCell align="center">
                                        <IconButton  color="primary" aria-label="edit" component="label" onClick={() => {openModal(row)}} >
                                            <Icon path={md["mdiLeadPencil"]} size={1}/>
                                        </IconButton>
                                        {currentUser.id != row.id && <IconButton  color="warning" aria-label="delete" component="label" onClick={()=>{del(row)}}>
                                            <Icon path={md["mdiDeleteForever"]} size={1}/>
                                        </IconButton>}
                                        
                                        {/* <Switch
                                            checked={row.status}
                                            onChange={()=>{console.log('change')}}
                                            inputProps={{ 'aria-label': 'controlled' }}
                                        /> */}                                        
                                    </TableCell>                                    
                                </TableRow>))}
                                {sysUserList.length === 0 &&
                                    <TableRow style={{height:60}}><TableCell align="center" colSpan="10">暂无数据</TableCell></TableRow>
                                }
                        </TableBody>
                    </Table>
                </TableContainer>
            </Grid>
            {sysUserList.length>0 && 
                <Grid container justifyContent="space-between" alignItems="center" style={{paddingTop:10}}>
                    <Typography pl={2}>{total} 条</Typography>
                <Pagination page={pageNumber} onChange={(e,pageNumber)=>{changePage(pageNumber)}} count={Math.ceil(total/pageSize)} color="primary" />
                </Grid>
            }
            <SimpleModal
                title={"用户信息-"+(dialogObj&&dialogObj.id||"新增")}
                open={dialogVisible}
                onClose={()=>{setDialogVisible(false)}}
                showFooter={true}
                footer={
                    <>
                        <Button variant="contained" color="primary" onClick={()=>{dialogObj.id?update(dialogObj):create(dialogObj)}}>确定</Button>
                        <Button variant="contained" onClick={()=>{setDialogVisible(false)}}>关闭</Button>
                    </>
                }
            >
                <Grid  container spacing={3}>
                    <Grid size={{xs:6}}>
                        <TextField fullWidth
                            margin='dense'
                            label="用户姓名"
                            name="adminUsername"
                            type="text"
                            variant="outlined"
                            onChange={(e)=>{
                                setDialogObj({...dialogObj,username:e.target.value});
                            }}
                            error={validation.username&&validation.username!=''}
                            helperText={validation.username}
                            value={dialogObj.username}

                        />
                    </Grid>
                    <Grid size={{xs:6}}>
                        <FormControl variant="outlined" fullWidth margin="dense">
                            <InputLabel>性别</InputLabel>
                            <Select label="性别"
                                value={dialogObj.gender}
                                onChange={(e, value) => {
                                    setDialogObj({...dialogObj,gender:e.target.value})
                                }}
                                error={validation.gender&&validation.gender!=''}
                            >
                                {GENDER_OPTS.map((item, index) => (
                                    <MenuItem key={item.value} value={item.value}>{item.label}</MenuItem>
                                ))}
                            </Select>
                            {(validation.gender&&validation.gender!='') && <FormHelperText style={{color: 'red'}}>{validation.gender}</FormHelperText>}
                        </FormControl>
                        
                    </Grid>
                </Grid>
                <Grid  container spacing={3}>
                    <Grid size={{xs:6}}>
                        <TextField fullWidth
                            margin='dense'
                            disabled={dialogObj.id?true:false}
                            name="phone"
                            type="text"
                            label="手机"
                            variant="outlined"
                            onChange={(e)=>{
                                setDialogObj({...dialogObj,phone:e.target.value})
                            }}
                            error={validation.phone && validation.phone!=''}
                            helperText={validation.phone}
                            value={dialogObj.phone}

                        />
                    </Grid>
                    <Grid size={{xs:6}}>
                        <TextField fullWidth
                            margin='dense'
                            name="email"
                            type="text"
                            label="邮箱"
                            variant="outlined"
                            onChange={(e)=>{
                                setDialogObj({...dialogObj,email:e.target.value})
                            }}
                            error={validation.email && validation.email!=''}
                            helperText={validation.email}
                            value={dialogObj.email}

                        />
                    </Grid>
                </Grid>                
                {dialogObj.id ==null  ? <Grid  container spacing={3}>
                <Grid size={{xs:12}}>
                    <TextField fullWidth
                        label="密码"
                        name="password"
                        margin="dense"
                        type="password"
                        variant="outlined"
                        onChange={(e) => {
                            setDialogObj({...dialogObj,password:e.target.value})
                        }}
                        error={validation.password&&validation.password!=''}
                        helperText={validation.password}
                        value={dialogObj.password}
                    />
                </Grid> 
                </Grid>: ''}
                <Grid  container spacing={3}>
                    <Grid size={{xs:6}}>
                        <FormControl variant="outlined" fullWidth margin="dense">
                            <InputLabel>角色</InputLabel>
                            <Select label="角色"
                                value={dialogObj.roleId}
                                onChange={(e, value) => {
                                    setDialogObj({...dialogObj,roleId:e.target.value})
                                }}
                                error={validation.roleId&&validation.roleId!=''}
                            >
                                {roleList.map((item, index) => (
                                    <MenuItem key={item.id} value={item.id}>{item.roleName}</MenuItem>
                                ))}
                            </Select>
                            {(validation.roleId&&validation.roleId!='') && <FormHelperText style={{color: 'red'}}>{validation.roleId}</FormHelperText>}
                        </FormControl>
                    </Grid>
                
                    <Grid size={{xs:6}}>
                        <FormControl variant="outlined" fullWidth margin="dense">
                            <InputLabel>状态</InputLabel>
                            <Select label="状态"
                                value={dialogObj.status}
                                onChange={(e, value) => {
                                    setDialogObj({...dialogObj,status:e.target.value})
                                }}
                                error={validation.status&&validation.status!=''}
                            >
                                {USER_STATUS_OPTS.map((item, index) => (
                                    <MenuItem key={item.value} value={item.value}>{item.label}</MenuItem>
                                ))}
                            </Select>
                            {(validation.status&&validation.status!='') && <FormHelperText style={{color: 'red'}}>{validation.status}</FormHelperText>}
                        </FormControl>
                    </Grid>
                </Grid>
            </SimpleModal>
        </Box>
    )
}


export default SysUser;