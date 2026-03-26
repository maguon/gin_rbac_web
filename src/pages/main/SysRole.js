import React, {useState,useEffect} from 'react';
import {Alert,AlertTitle,Autocomplete, Box, Button,Card,CardContent,Divider,FormControl,FormHelperText,Grid,IconButton,
    TableContainer, Table, TableHead, TableRow, TableCell, TableBody,Tooltip,Select,MenuItem,
    InputLabel,Pagination,Paper,Stack, TextField,Typography,
    Checkbox,
    ListItemText,
    OutlinedInput} from '@mui/material';
import { useConfirm } from "material-ui-confirm";
import {CheckBox,CheckBoxOutlineBlank} from '@mui/icons-material';
import { useLocation } from 'react-router-dom';
import Icon from '@mdi/react'
import * as md from '@mdi/js'
import {SimpleTreeView ,TreeItem} from '@mui/x-tree-view';

import { SysAuthActionType} from '../../store/types';
import {getSysUserTypeList} from '../../store/actions/main/SysUserAction'
import {getAdminRole,updateAdminRole,createAdminRole,deleteAdminRole, getAdminRoleApi, createAdminRoleApi, deleteAdminRoleApi, getAdminRoleMenu, deleteAdminRoleMenu, createAdminRoleMenu, updateAdminRoleMenu} from '../../store/actions/main/SysRoleAction'
import SimpleModal from '../layout/SimpleModal';
import { getSysApi, getSysApiJson } from '../../store/actions/main/SysApiAction';
import { getSysMenu, getSysMenuJson } from '../../store/actions/main/SysMenuAction';
import FullModal from '../layout/FullModal';

const sysAlert = require('../../utils/SysAlert');
const commonUtil = require('../../utils/CommonUtil')

const MenuProps = {
  PaperProps: {
    style: {
      width: 250,
    },
  },
};

const SysRole = (props) => {
    const btnArr = commonUtil.getBtns(props.btns);
    console.log(btnArr);
    const confirm = useConfirm();
    const [roleList,setRoleList] = useState([]);
    const [apiJson,setApiJson] = useState([]);
    const [roleApiList,setRoleApiList] = useState([]);
    const [menuJson,setMenuJson] = useState([])
    const [roleMenuList,setRoleMenuList] = useState([])
    const [roleMenuIdList,setRoleMenuIdList] = useState([])

    const [pageNumber,setPageNumber] = useState(1)
    const [pageSize,setPageSize] = useState(10)
    const [total ,setTotal] = useState(0)
    const [validation,setValidation] = useState({});

    const [dialogVisible,setDialogVisible] = useState(false)
    const [dialogObj,setDialogObj] = useState({})

    const [dialogApiVisible,setDialogApiVisible] = useState(false)
    const [dialogApiObj,setDialogApiObj] = useState({})
    const [dialogMenuVisible,setDialogMenuVisible] = useState(false)
    const [dialogMenuObj,setDialogMenuObj] = useState({})

    const [roleMenuBtn,setRoleMenuBtn] = useState([]);
    const [roleMenuBtnMap,setRoleMenuBtnMap] = useState(new Map());
    const [roleId, setRoleId] = useState('');
    const [roleName, setRoleName] = useState('');
    const [defaultUrl, setDefaultUrl] = useState('');
    const [remark, setRemark] = useState('');
   
    const reset = () => {
        setRemark("");
        setRoleName("");
    }
    const validate = ()=>{
        const validateObj ={};
        if (!dialogObj.roleName || dialogObj.roleName.trim().length == 0) {
            validateObj.roleName ='请输入角色名称';
        }
        if (!dialogObj.defaultUrl || dialogObj.defaultUrl.trim().length == 0) {
            validateObj.defaultUrl ='请输入默认URL';
        }
        if (!dialogObj.remark || dialogObj.remark.trim().length == 0) {
            validateObj.remark ='请输入备注信息';
        }
        setValidation(validateObj);
        return Object.keys(validateObj).length
    };

    
    const query = async (pageNumber) => {
        const queryObj ={
            pageNumber,pageSize,roleName,remark,defaultUrl,
        }
        const res = await getAdminRole(queryObj)
        if(res){
            if(res.success){
                if(res.data){
                    setRoleList([...res.data.list])
                    setTotal(res.data.total)
                }
            }else{
                sysAlert.WarningAlert(res.msg||"操作失败")
            }
        }
    }
    const queryApi = async () => {
        const queryObj ={}
        const res = await getSysApiJson(queryObj)
        if(res){
            if(res.success){
                if(res.data){
                    setApiJson([...res.data.list]);
                }
            }else{
                sysAlert.WarningAlert(res.msg||"操作失败")
            }
        }
    }

    const queryRoleApi = async (obj) => {
        const queryObj ={
            ptype: 'p',
            v0:obj.id,
        }
        const res = await getAdminRoleApi(queryObj)
        if(res){
            if(res.success){
                if(res.data){
                    const roleApiTemp = [];
                    res.data.list.map((item)=>{
                        roleApiTemp.push(`${item[1]}-${item[2]}`)
                    })
                    setRoleApiList([...roleApiTemp]);
                }
            }else{
                sysAlert.WarningAlert(res.msg||"操作失败")
            }
        }
    }

    const queryMenu = async () => {
        const queryObj ={}
        const res = await getSysMenuJson(queryObj)
        if(res){
            if(res.success){
                if(res.data){
                    for(let i=0;i<res.data.list.length;i++){
                        if(res.data.list[i].children !=null && res.data.list[i].children[0].id == null){
                            res.data.list[i].children=[]
                        }
                        if(res.data.list[i].menu_btn !=null && res.data.list[i].menu_btn[0].id == null){
                            res.data.list[i].menu_btn=[]
                        }
                    }                    
                    setMenuJson([...res.data.list]);
                }
            }else{
                sysAlert.WarningAlert(res.msg||"操作失败")
            }
        }
    }

    const queryRoleMenu = async (params) => {        
        const res = await getAdminRoleMenu(params)
        if(res){
            if(res.success){
                if(res.data){
                    const roleMenuIdTemp = [];
                    const roleMenuMapTemp= new Map();
                    res.data.list.map((item)=>{
                        roleMenuIdTemp.push(item.adminMenuId)
                        if(item.menuBtn != null && item.menuBtn.length>0){
                            const mbs = []
                            item.menuBtn.map(item=>mbs.push(item.id));
                            roleMenuMapTemp.set(item.adminMenuId,mbs)
                        } else{
                            roleMenuMapTemp.set(item.adminMenuId,[])
                        }
                        
                    })
                    console.log(roleMenuMapTemp)
                    setRoleMenuIdList([...roleMenuIdTemp]);
                    setRoleMenuList([...res.data.list]);
                    setRoleMenuBtnMap(roleMenuMapTemp);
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

    const openApiModal = (obj) => {
        setDialogApiObj(obj)
        queryRoleApi(obj)
        setDialogApiVisible(true);
    };

    const openMenuModal = (obj) => {
        queryRoleMenu({adminRoleId:obj.id});
        setDialogMenuObj(obj)
        setDialogMenuVisible(true);
    };

    const create = async (item) => {
        const errorCount = validate();
        if(errorCount===0){
            const res = await createAdminRole(item);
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
            const res = await updateAdminRole(item);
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
        confirm({ title:`删除该 用户组 信息?`,description: `请确认用户组下没有用户!`,confirmationText:"确定",cancellationText:"取消"})
        .then(async(e)=>{
            if(e.confirmed){
                const res = await deleteAdminRole(item);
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

    const toggleApi = async (item) =>{
        const eleIndex = roleApiList.indexOf(`${item.url}-${item.method}`)
        const params = {
            ptype:'p',
            v0: dialogApiObj.id+"",
            v1:item.url,
            v2:item.method,
        }
        if(eleIndex>-1){
            //remove
            const res = await deleteAdminRoleApi(params);
            if(res){
                if(res.success){
                    roleApiList.splice(eleIndex,1);
                    setRoleApiList([...roleApiList]);
                }else{
                    sysAlert.WarningAlert(res.msg);
                }
            }
            
        }else{
            //add
            const res = await createAdminRoleApi(params);
            if(res){
                if(res.success){
                    roleApiList.push(`${item.url}-${item.method}`);
                    setRoleApiList([...roleApiList]);
                }else{
                    sysAlert.WarningAlert(res.msg);
                }
            }            
        }
    }

    const toggleMenu = async(item) => {
        const params ={
            adminRoleId:dialogMenuObj.id,
            adminMenuId:item.id
        };
        const eleIndex = roleMenuIdList.indexOf(item.id);
        
        if(eleIndex>-1){
            //remove
            const res = await deleteAdminRoleMenu(params);
            
            if(res){
                if(res.success){
                    roleMenuIdList.splice(eleIndex,1);
                    setRoleMenuIdList([...roleMenuIdList]);
                    roleMenuBtnMap.delete(params.adminMenuId);
                    setRoleMenuBtnMap(pre => new Map(roleMenuBtnMap));
                }else{
                    sysAlert.WarningAlert(res.msg);
                }
            }
        }else{
            //add
            const res = await createAdminRoleMenu(params);
            if(res){
                if(res.success){
                    roleMenuIdList.push(item.id);
                    setRoleMenuIdList([...roleMenuIdList]);
                    roleMenuBtnMap.set(params.adminMenuId,null)
                    setRoleMenuBtnMap(pre => new Map(pre));
                }else{
                    sysAlert.WarningAlert(res.msg);
                }
            }            
        }
    }

    useEffect(()=>{
        query(pageNumber);
        queryApi();
        queryMenu();
    },[]);
    
   
    return (
        <Box style={{paddingTop:10}}>  
            <Typography gutterBottom variant="h6" >角色设置</Typography>
            <Divider  style={{borderWidth:2}} />
            <Grid container  spacing={1} style={{paddingTop:10}}>
                <Grid size={{md:10}}>
                    <Grid container  spacing={1}>
                        <Grid size={{xs:4}}>
                            <TextField
                                fullWidth={true}
                                variant="outlined"
                                label="角色名称"
                                value={roleName}
                                onChange={(e)=>setRoleName(e.target.value)}
                            />
                        </Grid>
                         <Grid size={{xs:4}}>
                            <TextField
                                fullWidth={true}
                                variant="outlined"
                                label="默认URL"
                                value={defaultUrl}
                                onChange={(e)=>setDefaultUrl(e.target.value)}
                            />
                        </Grid>
                        <Grid size={{xs:4}}>
                            <TextField
                                fullWidth={true}
                                variant="outlined"
                                label="备注"
                                value={remark}
                                onChange={(e)=>setRemark(e.target.value)}
                            />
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
                    <IconButton color="primary" aria-label="add" onClick={() => {openModal({})}} >
                        <Icon path={md["mdiPlusCircle"]} size={1.5}/>
                    </IconButton>
                </Grid>
            </Grid>
            
            <Grid container spacing={2}>
                <TableContainer component={Paper} style={{marginTop:40}}>
                    <Table  size={'small'} aria-label="a dense table">
                        <TableHead >
                            <TableRow style={{height:50}}>
                                <TableCell  align="center">ID</TableCell>
                                <TableCell  align="center">角色</TableCell>
                                <TableCell  align="center">默认URL</TableCell>
                                <TableCell  align="center">描述</TableCell>
                                <TableCell  align="center">修改时间</TableCell>
                                <TableCell  align="center">操作</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {roleList && roleList.length>0 && roleList.map((row,index) => (
                                <TableRow key={"role_list_"+row.id}>
                                    <TableCell align="center" >{row.id}</TableCell>
                                    <TableCell align="center" >{row.roleName}</TableCell>
                                    <TableCell align="center" >{row.defaultUrl}</TableCell>
                                    <TableCell align="center" >{row.remark}</TableCell>
                                    <TableCell align="center" >{commonUtil.getDateTime(row.UpdatedAt)}</TableCell>
                                    <TableCell align="center" >
                                        <IconButton  color="primary" aria-label="edit" component="label" onClick={()=>{openModal(row)}}>
                                            <Icon path={md["mdiLeadPencil"]} size={1}/>
                                        </IconButton>
                                        <IconButton  color="primary" aria-label="api" component="label" onClick={()=>{openApiModal(row)}}>
                                            <Icon path={md["mdiApi"]} size={1}/>
                                        </IconButton>
                                        <IconButton  color="primary" aria-label="api" component="label" onClick={()=>{openMenuModal(row)}}>
                                            <Icon path={md["mdiFileTree"]} size={1}/>
                                        </IconButton>
                                        <IconButton  color="warning" aria-label="delete" component="label" onClick={()=>{del(row)}}>
                                            <Icon path={md["mdiDeleteForever"]} size={1}/>
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            ))}
                            { roleList.length === 0 &&
                                <TableRow style={{height:60}}><TableCell align="center" colSpan="10">暂无数据</TableCell></TableRow>
                            }
                        </TableBody>
                    </Table>
                </TableContainer>
            </Grid>
            {roleList.length>0 && 
                <Grid container justifyContent="space-between" alignItems="center" style={{paddingTop:10}}>
                    <Typography pl={2}>{total} 条</Typography>
                <Pagination page={pageNumber} onChange={(e,pageNumber)=>{changePage(pageNumber)}} count={Math.ceil(total/pageSize)} color="primary" />
                </Grid>
            }
            <SimpleModal
                title={"角色信息-"+(dialogObj&&dialogObj.id||"新增")}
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
                <Grid container spacing={2}>
                    <Grid size={{xs: 6}}>
                        <TextField label="角色名称" fullWidth margin="dense" variant="outlined" 
                            value={dialogObj.roleName}
                            onChange={(e) => {
                                setDialogObj({...dialogObj,roleName:e.target.value});
                            }}
                            error={validation.roleName&&validation.roleName!=''}
                            helperText={validation.roleName}
                        />
                    </Grid>   
                    <Grid size={{xs: 6}}>
                        <TextField label="默认URL" fullWidth margin="dense" variant="outlined" 
                            value={dialogObj.defaultUrl}
                            onChange={(e) => {
                                setDialogObj({...dialogObj,defaultUrl:e.target.value});
                            }}
                            error={validation.defaultUrl&&validation.defaultUrl!=''}
                            helperText={validation.defaultUrl}
                        />
                    </Grid>  
                    <Grid size={{xs: 12}}>
                        <TextField label="备注" fullWidth margin="dense" variant="outlined" 
                            value={dialogObj.remark}
                            onChange={(e) => {
                                setDialogObj({...dialogObj,remark:e.target.value});
                            }}
                            error={validation.remark&&validation.remark!=''}
                            helperText={validation.remark}
                        />
                    </Grid>      
                </Grid>
            </SimpleModal>

            <FullModal
                title={`角色API信息 - ${dialogApiObj.roleName}`}
                open={dialogApiVisible}
                onClose={()=>{setDialogApiVisible(false)}}
            >
                <Grid container sx={{width:"100%"}}>
                    <SimpleTreeView sx={{width:"100%"}} defaultExpandedItems={['grid']} multiSelect>
                        {apiJson && apiJson.length>0 && apiJson.map((item,index)=>{
                            return <TreeItem itemId={`api_tree_${index}`} key={`api_tree_${index}`} label={item.tag} disableSelection>
                                {item.apiList && item.apiList.length>0 && item.apiList.map((subItem,subIndex)=>{
                                    return <TreeItem itemId={subItem.id}  key={subItem.id}
                                    label={<Grid container spacing={1} py={1} alignItems="center">
                                        <Grid size={{xs:1}}><Checkbox checked={roleApiList.indexOf(`${subItem.url}-${subItem.method}`)>-1} onChange={()=>toggleApi(subItem)}/>{subItem.method}</Grid>
                                        <Grid size={{xs:6}}>{subItem.url}</Grid>
                                        <Grid size={{xs:5}}>{subItem.remark}</Grid>
                                    </Grid>} />
                                })}
                            </TreeItem>
                        })}
                        
                    </SimpleTreeView>
                </Grid>
            </FullModal>
            <FullModal
                title={`角色菜单信息 - ${dialogMenuObj.roleName}`}
                open={dialogMenuVisible}
                onClose={()=>{setDialogMenuVisible(false)}}
                
            >
                 <Grid container sx={{width:"100%"}}>
                    <SimpleTreeView sx={{width:"100%"}} defaultExpandedItems={['grid']} multiSelect>
                        {menuJson && menuJson.length>0 && menuJson.map((item,index)=>{
                            return <TreeItem itemId={`menu_tree_${index}`} key={`menu_tree_${index}`} 
                                label={<Grid container spacing={1} py={1} alignItems="center">
                                    <Grid size={{xs:1}} display={"flex"} alignItems={"center"}>
                                        <Checkbox 
                                            checked={roleMenuIdList.indexOf(item.id)>-1}
                                            disabled={item.url==null || item.url.length==0}  
                                            indeterminate={item.url==null || item.url.length==0} 
                                            onChange={()=>toggleMenu(item)}/> 
                                        <Icon path={md[item.icon]} size={1}/>{item.menu_name}
                                    </Grid>
                                    <Grid size={{xs:1}}>{item.url}</Grid>
                                    <Grid size={{xs:1}}>{item.component}</Grid>
                                    <Grid size={{xs:9}}>                                      
                                        {roleMenuIdList.indexOf(item.id)>-1 && item.menu_btn && item.menu_btn.length>0 && item.menu_btn[0].id != null &&
                                            <FormControl variant="standard" fullWidth>
                                                <InputLabel id="demo-simple-select-standard-label">菜单Button权限</InputLabel>
                                                <Select
                                                    multiple
                                                    sx={{width:"100%"}}
                                                    value={roleMenuBtnMap.get(item.id)||[]}
                                                    onChange={async(e)=>{
                                                        const { target: { value }} = e;
                                                        const mbVal = []
                                                        value.map(val => {
                                                            const label = item.menu_btn.find(option => option.id == val);    
                                                            mbVal.push(label);                                                        
                                                        })
                                                        const params = {
                                                            adminRoleId:dialogMenuObj.id,
                                                            adminMenuId:item.id,
                                                            menuBtn: mbVal
                                                        }
                                                        const res = await updateAdminRoleMenu(params);
                                                        if(res){
                                                            if(res.success){
                                                                setRoleMenuBtnMap(pre=> new Map(pre).set(item.id,value));
                                                            }else{
                                                                sysAlert.WarningAlert(res.msg);
                                                            }
                                                        }                                                        
                                                    }}
                                                    renderValue={(values) => {
                                                        return values.map(value => {
                                                            const label = item.menu_btn.find(option => option.id == value);
                                                            return label ? label.btn_name : '';
                                                        }).join(' | ');
                                                    }}
                                                    >
                                                    {item.menu_btn.map((btnItem) => {

                                                        const menuBtnTmp = roleMenuBtnMap.get(item.id)||[]; 
                                                        let menuBtnIndex = -1;
                                                        menuBtnTmp.map((item,index)=>{
                                                            if(item == btnItem.id){
                                                                menuBtnIndex = index;
                                                            }
                                                        })
                                                        const SelectionIcon = menuBtnIndex>-1 ? CheckBox : CheckBoxOutlineBlank;
                                                    
                                                        return (
                                                        <MenuItem key={btnItem.id} value={btnItem.id}>
                                                            <SelectionIcon/>
                                                            <ListItemText primary={btnItem.btn_name} />
                                                        </MenuItem>
                                                        );
                                                    })}
                                                </Select>
                                            </FormControl>}
                                    </Grid>
                                </Grid>} >
                                {item.children && item.children.length>0 && item.children.map((subItem,subIndex)=>{
                                    return <TreeItem itemId={subItem.id}  key={subItem.id} 
                                    label={<Grid container spacing={1} py={1} alignItems="center">
                                        <Grid size={{xs:1}} display={"flex"} alignItems={"center"}><Checkbox checked={roleMenuIdList.indexOf(subItem.id)>-1}  onChange={()=>toggleMenu(subItem)}/> <Icon path={md[subItem.icon]} size={1}/>{subItem.menu_name}</Grid>
                                        <Grid size={{xs:1}}>{subItem.url}</Grid>
                                        <Grid size={{xs:1}}>{subItem.component}</Grid>
                                        <Grid size={{xs:9}} px={1}>
                                            {roleMenuIdList.indexOf(subItem.id)>-1 && subItem.menu_btn && subItem.menu_btn.length>0 && subItem.menu_btn[0].id != null &&
                                            <FormControl variant="standard" fullWidth>
                                                <InputLabel id="demo-simple-select-standard-label">菜单Button权限</InputLabel>
                                                <Select
                                                    multiple
                                                    sx={{width:"100%"}}
                                                    value={roleMenuBtnMap.get(subItem.id)||[]}
                                                    onChange={async(e)=>{
                                                        const { target: { value }} = e;
                                                        const mbVal = []
                                                        value.map(val => {
                                                            const label = subItem.menu_btn.find(option => option.id == val);    
                                                            mbVal.push(label);                                                        
                                                        })
                                                        const params = {
                                                            adminRoleId:dialogMenuObj.id,
                                                            adminMenuId:subItem.id,
                                                            menuBtn: mbVal
                                                        }
                                                        const res = await updateAdminRoleMenu(params);
                                                        if(res){
                                                            if(res.success){
                                                                setRoleMenuBtnMap(pre=> new Map(pre).set(subItem.id,value));
                                                            }else{
                                                                sysAlert.WarningAlert(res.msg);
                                                            }
                                                        }
                                                        
                                                    }}
                                                    renderValue={(values) => {
                                                        return values.map(value => {
                                                            const item = subItem.menu_btn.find(option => option.id == value);
                                                            return item ? item.btn_name : '';
                                                        }).join(' | ');
                                                    }}>
                                                    {subItem.menu_btn.map((btnItem) => {  
                                                        const menuBtnTmp = roleMenuBtnMap.get(subItem.id)||[]; 
                                                        let menuBtnIndex = -1;
                                                        menuBtnTmp.map((item,index)=>{
                                                            if(item == btnItem.id){
                                                                menuBtnIndex = index;
                                                            }
                                                        })
                                                        const SelectionIcon = menuBtnIndex>-1 ? CheckBox : CheckBoxOutlineBlank;
                                                    
                                                        return (<MenuItem key={btnItem.id} value={btnItem.id}>
                                                            <SelectionIcon/>
                                                            <ListItemText primary={`${btnItem.btn_name}-${btnItem.remark}`} />
                                                        </MenuItem>);
                                                    })}
                                                </Select>
                                            </FormControl>}
                                       </Grid>
                                    </Grid>} />
                                })}
                            </TreeItem>
                        })}
                        
                    </SimpleTreeView>
                </Grid>
            </FullModal>
        </Box>
    )
}


export default SysRole;