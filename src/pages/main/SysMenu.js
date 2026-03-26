import React, { useEffect, useState } from 'react';
import {connect} from 'react-redux';
import Icon from '@mdi/react'
import * as md from '@mdi/js'
import { useConfirm } from 'material-ui-confirm';

import {Alert,AlertTitle,Autocomplete, Box, Button,Card,CardContent,Divider,FormControl,FormHelperText,Grid,IconButton,
    TableContainer, Table, TableHead, TableRow, TableCell, TableBody,Tooltip,Select,MenuItem,
    InputLabel,InputAdornment,Pagination,Paper,Stack, TextField,Typography} from '@mui/material';
import { TreeGridComponent,ColumnsDirective, ColumnDirective } from '@syncfusion/ej2-react-treegrid';

import { createSysMenu, createSysMenuBtn, deleteSysMenu, deleteSysMenuBtn, getSysMenu, getSysMenuBtn, getSysMenuJson, updateSysMenu, updateSysMenuBtn } from '../../store/actions/main/SysMenuAction';
import { MENU_LEVEL_LIST } from '../../utils/SysConst';
import SimpleModal from '../layout/SimpleModal';
import { prerender } from 'react-dom/static';

const sysAlert = require('../../utils/SysAlert');
const commonUtil = require('../../utils/CommonUtil')

const SysMenu = (props) => {
    const btnArr = commonUtil.getBtns(props.btns);
    console.log(btnArr);
    const confirm = useConfirm();

    const [menuBtnList,setMenuBtnList] = useState([]);
    const [menuList,setMenuList] = useState([]);
    const [parentMenuList, setParentMenuList] = useState([])
    const [menuName,setMenuName] = useState("");
    const [url,setUrl] = useState("");
    const [component,setComponent] = useState("");
    const [level,setLevel] = useState("");

    const [pageNumber,setPageNumber] = useState(1)
    const [pageSize,setPageSize] = useState(10)
    const [total ,setTotal] = useState(0)
    const [validation,setValidation] = useState({});
    const [validationBtn,setValidationBtn] = useState({});

    const [dialogVisible,setDialogVisible] = useState(false)
    const [dialogBtnVisible,setDialogBtnVisible] = useState(false)
    const [dialogObj,setDialogObj] = useState({})
    const [dialogBtnObj,setDialogBtnObj] = useState({})
    
    const reset = () => {
        setMenuName("");
        setUrl("");
        setLevel("");
    }

    const validate = ()=>{
        const validateObj ={};
        
        if (!dialogObj.menu_name || dialogObj.menu_name.trim().length == 0) {
            validateObj.menu_name ='请输入菜单名称';
        }
        if (!dialogObj.icon || dialogObj.icon.trim().length == 0) {
            validateObj.icon ='请输入icon名称';
        }
        if (!dialogObj.sort) {
            validateObj.sort ='请输入排序数字';
        }
        if ((dialogObj.parent_id && dialogObj.parent_id>0)&&(!dialogObj.url || dialogObj.url.trim().length == 0)) {
            validateObj.url ='请输入URL';
        }
        if ((dialogObj.parent_id && dialogObj.parent_id>0)&&(!dialogObj.component || dialogObj.component.trim().length == 0)) {
            validateObj.component ='请填写组件名称';
        }
        setValidation(validateObj);
        return Object.keys(validateObj).length
    }

    const validateMenuBtn = (obj)=>{
        const validateObj ={};
        if (!obj.btnName || obj.btnName.trim().length == 0) {
            validateObj.btnName ='请输入按钮名称';
        }
        if (!obj.remark || obj.remark.trim().length == 0) {
            validateObj.remark ='请输入icon名称';
        }
       
        setValidationBtn(validateObj);
        return Object.keys(validateObj).length
    }

    const query = async (pageNumber) => {
        const queryObj ={
            pageNumber,pageSize,menuName,url,component,level
        }
        const res = await getSysMenuJson(queryObj)
        if(res){
            if(res.success){
                if(res.data){
                    if(res.data.list && res.data.list.length>0){
                        const parentMenuArray = []
                        for(let i=0;i<res.data.list.length;i++){
                            if(res.data.list[i].children !=null && res.data.list[i].children[0].id == null){
                                res.data.list[i].children=[]
                            }
                            if(res.data.list[i].menu_btn !=null && res.data.list[i].menu_btn[0].id == null){
                                res.data.list[i].menu_btn=[]
                            }
                            if((res.data.list[i].url == null || res.data.list[i].url.length==0) && (res.data.list.component == null || res.data.list.component.length == 0) ){
                                parentMenuArray.push(res.data.list[i]);
                            }
                        }
                        setParentMenuList(parentMenuArray);
                    }
                    setMenuList([...res.data.list])
                    setTotal(res.data.total)
                }
            }else{
                sysAlert.WarningAlert(res.msg)
            }
        }
    }

    const queryMenuBtn = async(params) =>{
        const res = await getSysMenuBtn(params);
        if(res){
            if(res.success){
                if(res.data){
                    setMenuBtnList([...res.data.list])
                }
            }else{
                sysAlert.WarningAlert(res.msg)
            }
        }
    }
    const createMenuBtn = async(obj) => {
        const errorCount = validateMenuBtn(obj);
        if(errorCount===0){
            obj.adminMenuId = dialogBtnObj.id;
            obj.status = 1;
            const res = await createSysMenuBtn(obj);
            if(res){
                if(res.success){
                    if(res.data){
                        sysAlert.InfoAlert("新增成功")
                        queryMenuBtn({adminMenuId:dialogBtnObj.id})
                    }
                }else{
                    sysAlert.WarningAlert(res.msg)
                }
            }
        }
    }

    const updateMenuBtn = async(obj)=>{
        const errorCount = validateMenuBtn(obj);
        if(errorCount===0){
            const res = await updateSysMenuBtn(obj);
            if(res){
                if(res.success){
                    if(res.data){
                        sysAlert.InfoAlert("操作成功")
                        queryMenuBtn({adminMenuId:dialogBtnObj.id})
                    }
                }else{
                    sysAlert.WarningAlert(res.msg)
                }
            }
        }
    }
     const delMenuBtn = async(obj)=>{
        const res = await deleteSysMenuBtn(obj);
        if(res){
            if(res.success){
                if(res.data){
                    sysAlert.InfoAlert("操作成功")
                    queryMenuBtn({adminMenuId:dialogBtnObj.id})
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
    const openModal =(item,obj)=>{
        setDialogObj(obj);
        setDialogVisible(true);
    }

    const openBtnModal =(obj)=>{
        queryMenuBtn({adminMenuId:obj.id})
        setDialogBtnObj(obj);
        setValidationBtn({});
        setDialogBtnVisible(true);
    }

    const create = async (item) => {
        const errorCount = validate();
        if(errorCount===0){
            const obj ={
                status:1,
                sort:Number.parseInt(item.sort,10),
                menuName:item.menu_name,
                url:item.url,
                icon:item.icon,
                component:item.component,
                parentId:(item.parent_id!=null && item.parent_id>0)?item.parent_id : 0 ,
                level: (item.parent_id == null || item.parent_id == 0) ? 1:2,
            }
            
            const res = await createSysMenu(obj);
            if(res){
                if(res.success){
                    sysAlert.InfoAlert("创建成功");
                    changePage(1);
                }else{
                    sysAlert.WarningAlert(res.msg);
                }
            }
            setDialogVisible(false);
        }
    }

    const update = async(item)=>{
        const errorCount = validate();
        if(errorCount===0){
            const obj ={
                id:item.id,
                status:1,
                sort:Number.parseInt(item.sort,10),
                menuName:item.menu_name,
                url:item.url,
                icon:item.icon,
                component:item.component,
                parentId:(item.parent_id!=null && item.parent_id>0)?item.parent_id : 0 ,
                level: (item.parent_id == null || item.parent_id == 0) ? 1:2,
            }
            const res = await updateSysMenu(obj);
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
        confirm({ title:`删除该 菜单 信息?`,description: `用户被授予的 ${item.menu_name}  菜单权限会一并被删除!`,confirmationText:"确定",cancellationText:"取消"})
        .then(async(e)=>{
            if(e.confirmed){
                const res = await deleteSysMenu(item);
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

    const renderIcon = (props) =>{
        return <Icon path={md[props.icon]} size={1}/>
    }

    const renderOpButton = (props) =>{
        return <>
            <IconButton color="primary" aria-label="edit" component="label" onClick={()=>openModal(props.id,props)} >
                <Icon path={md["mdiLeadPencil"]} size={1}/>
            </IconButton>            
            {props.component && props.url ? <IconButton color="primary" aria-label="button" component="label" onClick={()=>openBtnModal(props)} >
                <Icon path={md["mdiButtonPointer"]} size={1}/>
            </IconButton>:
            <IconButton color="primary" aria-label="add" component="label" onClick={()=>openModal(props.id,{parent_id:props.id})} >
                <Icon path={md["mdiPlus"]} size={1}/>
            </IconButton>}
            {(props.children ==null || props.children.length ==0 ) && <IconButton color="warning" aria-label="delete" component="label" onClick={()=>del(props)} >
                <Icon path={md["mdiDeleteForever"]} size={1}/>
            </IconButton>}
        </>
    }
    return (
         <Box style={{paddingTop:10}}>  
            <Typography gutterBottom variant="h6" >菜单管理</Typography>
            <Divider  style={{borderWidth:2}} />
            <Grid container  spacing={1} style={{paddingTop:10}}>
                <Grid size={{md:10}}>
                    <Grid container  spacing={1}>
                        <Grid size={{xs:3}}>
                            <TextField
                                fullWidth={true}
                                variant="outlined"
                                label="菜单名称"
                                disabled
                                value={menuName}
                                onChange={(e)=>setMenu(e.target.value)}
                            />
                        </Grid>
                        <Grid size={{xs:3}}>
                            <TextField
                                disabled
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
                                disabled
                                label="组件名称"
                                value={component}
                                onChange={(e)=>setComponent(e.target.value)}
                            />
                        </Grid>
                        <Grid size={{xs:3}}>
                            <FormControl variant="outlined" fullWidth >
                                <InputLabel >层级</InputLabel>
                                <Select label="方法"
                                    disabled
                                    value={level}
                                    onChange={(event, value) => {
                                        setLevel(event.target.value);
                                    }}>
                                    <MenuItem value={0} disabled>请选择</MenuItem>
                                    {MENU_LEVEL_LIST.map((item) => (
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
                            <IconButton color="primary" aria-label="query" component="label" onClick={()=>{openModal(1,{})}} >
                                <Icon path={md["mdiPlus"]} size={1.5}/>
                            </IconButton>
                        </Tooltip>
                </Grid>
            </Grid>
            <Grid container spacing={2} mt={4}>
                <TreeGridComponent dataSource={menuList} childMapping='children'>
                    <ColumnsDirective>
                        <ColumnDirective field='id' headerText='ID' textAlign='Left'/>
                        <ColumnDirective field='menu_name' headerText='菜单名称' textAlign='Left'/>
                        <ColumnDirective field='icon' headerText='ICON' textAlign='Left' template={renderIcon}/>
                        <ColumnDirective field='url' headerText='路径' textAlign='Left'/>
                        <ColumnDirective field='component' headerText='组件名称' textAlign='Left'/>
                        <ColumnDirective field='sort' headerText='排序' textAlign='Left'/>
                        <ColumnDirective headerText='操作' textAlign='Center' template={renderOpButton}/>
                    </ColumnsDirective>
                </TreeGridComponent>
            </Grid>
            {menuList.length>0 && 
                <Grid container justifyContent="space-between" alignItems="center" style={{paddingTop:10}}>
                    <Typography pl={2}>{total} 条</Typography>
                <Pagination page={pageNumber} onChange={(e,pageNumber)=>{changePage(pageNumber)}} count={Math.ceil(total/pageSize)} color="primary" />
                </Grid>
            }
            <SimpleModal
                maxWidth={'xl'}
                fullWidth
                title={"菜单设置-"+(dialogObj&&dialogObj.id||"新增")}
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
                            <FormControl variant="outlined" fullWidth margin="dense">
                                <InputLabel>上级菜单</InputLabel>
                                <Select label="上级菜单"
                                    value={dialogObj.parent_id}
                                    disabled={(dialogObj&&dialogObj.id==null)||(dialogObj.url == null || dialogObj.url.length ==0)&&(dialogObj.component == null || dialogObj.component.length ==0)}
                                    onChange={(event, value) => {
                                        setDialogObj({...dialogObj,parent_id:event.target.value});
                                    }}
                                >
                                    <MenuItem value={0}>请选择</MenuItem>
                                    {parentMenuList.map((item, index) => (
                                        <MenuItem key={item.id} value={item.id}>{item.menu_name}</MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid size={{xs:6}}>
                            <FormControl variant="outlined" fullWidth margin="dense">
                                <InputLabel>层级</InputLabel>
                                <Select label="层级"
                                    disabled
                                    value={dialogObj.parent_id!=null && dialogObj.parent_id>0 ? 2 :1}
                                    onChange={(event, value) => {
                                        setDialogObj({...dialogObj,method:event.target.value});
                                    }}
                                >
                                    {MENU_LEVEL_LIST.map((item, index) => (
                                        <MenuItem key={item.value} value={item.value}>{item.label}</MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid size={{xs:6}}>
                            <TextField label="菜单名称" fullWidth margin="dense" variant="outlined" 
                                value={dialogObj.menu_name||""}
                                onChange={(e) => {
                                    setDialogObj({...dialogObj,menu_name:e.target.value});
                                }}
                                error={validation.menu_name&&validation.menu_name!=''}
                                helperText={validation.menu_name}
                            />
                        </Grid>
                        <Grid size={{xs:6}}>
                            <TextField label="组件名称" fullWidth margin="dense" variant="outlined" 
                                value={dialogObj.component||""}
                                disabled={dialogObj.children && dialogObj.children.length>0}
                                onChange={(e) => {
                                    setDialogObj({...dialogObj,component:e.target.value});
                                }}
                                error={validation.component&&validation.component!=''}
                                helperText={validation.component}
                            />
                        </Grid>
                        <Grid size={{xs:6}}>
                            <TextField label="ICON" fullWidth margin="dense" variant="outlined" 
                                value={dialogObj.icon||""}
                                onChange={(e) => {
                                    setDialogObj({...dialogObj,icon:e.target.value});
                                }}
                                slotProps={{
                                    input: {
                                    endAdornment: <InputAdornment position="end">{dialogObj.icon&&<Icon path={md[dialogObj.icon]} size={1}/>}</InputAdornment>,
                                    },
                                }}
                                error={validation.icon&&validation.icon!=''}
                                helperText={validation.icon}
                            />
                        </Grid>
                        <Grid size={{xs:6}}>
                            <TextField label="排序" type="number" fullWidth margin="dense" variant="outlined" 
                                value={dialogObj.sort||""}
                                onChange={(e) => {
                                    setDialogObj({...dialogObj,sort:e.target.value});
                                }}
                                error={validation.sort&&validation.sort!=''}
                                helperText={validation.sort}
                            />
                        </Grid>
                        <Grid size={{xs:12}}>
                            <TextField label="URL" fullWidth margin="dense" variant="outlined" 
                                value={dialogObj.url||""}
                                disabled={dialogObj.children && dialogObj.children.length>0}
                                onChange={(e) => {
                                    setDialogObj({...dialogObj,url:e.target.value});
                                }}
                                error={validation.url&&validation.url!=''}
                                helperText={validation.url}
                            />
                        </Grid>
                    </Grid>
                </Box>
            </SimpleModal>

            <SimpleModal
                maxWidth={'xl'}
                fullWidth
                title={`${dialogBtnObj.menu_name} - 按钮设置`}
                open={dialogBtnVisible}
                onClose={()=>setDialogBtnVisible(false)}
                showFooter={true}
                footer={
                    <>
                        <Button variant="outlined" onClick={()=>setDialogBtnVisible(false)}>关闭</Button>
                    </>
                }>
                    
                <Box>
                    <Box component="section" sx={{ display:"flex",justifyContent:"center", border: '2px dashed grey' }} onClick={()=>{
                        menuBtnList.push({});
                        setMenuBtnList([...menuBtnList]);
                    }}>
                         <Icon path={md["mdiPlus"]} size={1.5}/>
                    </Box>
                    <Grid container my={1}>
                        {menuBtnList.map((item,index)=>{
                        return <Grid container width="100%" spacing={1} key={`${dialogBtnObj.id}_mb_${item.id}`}>
                            <Grid size={{xs:4}}>
                                <TextField label="按钮名称" fullWidth margin="dense" variant="outlined" 
                                    value={item.btnName||""}
                                    onChange={(e) => {
                                        menuBtnList[index].btnName = e.target.value;
                                        setMenuBtnList([...menuBtnList]);
                                    }}
                                />
                            </Grid>
                            <Grid size={{xs:6}}>
                                <TextField label="说明"fullWidth margin="dense" variant="outlined" 
                                    value={item.remark||""}
                                    onChange={(e) => {
                                        menuBtnList[index].remark = e.target.value;
                                        setMenuBtnList([...menuBtnList]);
                                    }}
                                />
                            </Grid>
                            <Grid size={{xs:2}} display={'flex'} justifyContent={'space-evenly'} alignItems={'center'}>
                                {item.id ? <><IconButton color="primary" aria-label="edit" component="label" onClick={()=>updateMenuBtn(item)}>
                                    <Icon path={md["mdiLeadPencil"]} size={1}/>
                                </IconButton>  
                                <IconButton color="warning" aria-label="edit" component="label" onClick={()=>delMenuBtn(item)}>
                                    <Icon path={md["mdiDeleteForever"]} size={1}/>
                                </IconButton> 
                                </>
                                :
                                <IconButton color="error" aria-label="edit" component="label" onClick={()=>createMenuBtn(item)}>
                                    <Icon path={md["mdiCheckCircleOutline"]} size={1}/>
                                </IconButton> 
                                }
                            </Grid>
                        </Grid>
                    })}
                    <Stack sx={{ width: '100%' }}>
                        {validationBtn && Object.keys(validationBtn).length>0 && <Alert variant="filled" severity="error">
                        {Object.values(validationBtn)[0]}
                        </Alert>}
                    </Stack>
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

export default connect(mapStateToProps, mapDispatchToProps)(SysMenu);