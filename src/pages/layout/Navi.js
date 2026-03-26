import React, { useEffect, useState } from 'react';
import {connect} from 'react-redux';
import {NavLink, useNavigate} from "react-router-dom";

import {Avatar,Box, Divider, Drawer, Grid, 
    List, ListItem,ListItemButton, ListItemIcon, 
    ListItemText,Stack,Toolbar,Typography} from '@mui/material';
import { deepOrange } from '@mui/material/colors';
import Icon from '@mdi/react'
import * as md from '@mdi/js'
import Viewer from 'react-viewer';

import {ALL_PAGE_LIST} from '../../utils/SysConst'
import {fileHost} from '../../config'
import NestedList from './NestedList';

const drawerWidth = 240;
const Navi = (props)=>{
  const {appReducer} = props;
  console.log(appReducer)
  let navigate = useNavigate();
  const[open,setOpen] =useState(false)
  const [ avatarVisible, setAvatarVisible ] = useState(false);
  useEffect(()=>{
    console.log(appReducer.currentUser);
    if(appReducer.currentUser && appReducer.currentUser.defaultUrl != null){
      console.log(appReducer.currentUser.defaultUrl);
     
      console.log(navigate);
      navigate(appReducer.currentUser.defaultUrl);
    }
  },[appReducer.currentUser])
  return (
      <Drawer
      variant="persistent"
      anchor="left"
      open={true}
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box',borderRightWidth:5, },
      }}
    >
      <Toolbar />
      <Box sx={{ overflow: 'auto' }}>
        <Stack direction="row" mt={2} justifyContent="center" alignItems="center"spacing={2}>
          {appReducer.currentUser.avatar != '' && appReducer.currentUser.avatar != null ?
            <Avatar sx={{ bgcolor: deepOrange[500] }} onClick={()=>{setAvatarVisible(true)}} src={"http://"+fileHost+ appReducer.currentUser.avatar}/> :
            <Avatar sx={{ bgcolor: deepOrange[500] }}>{appReducer.currentUser.username&&appReducer.currentUser.username?.toUpperCase().slice(0,1)}</Avatar>
          }
          <Viewer
            zIndex={5000}
            noNavbar={true}
            noFooter={true}
            onMaskClick={()=>{setAvatarVisible(false)}}
            visible={avatarVisible}
            onClose={() => { setAvatarVisible(false); } }
            images={[{src: "http://"+fileHost+ appReducer.currentUser.avatar}]}
            />
          <Typography variant="h6" gutterBottom>
            {appReducer.currentUser.username}
          </Typography>
        </Stack>
        <Stack direction="row" justifyContent="center" alignItems="center">
           <Typography style={{paddingTop:10,paddingBottom:10}} variant="body" gutterBottom>
            {appReducer.currentUser.roleName}
          </Typography>
        </Stack>
        <Divider />
        <List>
          {appReducer.menuList && appReducer.menuList.map((item, index) => {
            return (
              <div key={index+"_link"}>
                {(item.children == null || item.children.length === 0 )&&
                  <NavLink exact="true" key={item.url+"link"} to={item.url} style={{textDecoration: 'none',color:"inherit"}}>
                    
                    <ListItem  key={item.link + index} disablePadding >
                      <ListItemButton key={"button"+item.url + index}>
                          <ListItemIcon key={"icon"+item.url + index}>
                          <Icon path={md[`${item.icon}`]} size={1}/>
                          </ListItemIcon>
                          <ListItemText key={"text"+item.url + index} primary={item.menu_name}/>
                      </ListItemButton>
                    </ListItem>
                  </NavLink>
                }
                {item.children && item.children.length > 0 &&
                    <NestedList  key={item.url+"nestlink"}  item={item}/>}       
                
              </div>
            )
          })}
        </List>
      </Box>
    </Drawer>
  )
}

const mapStateToProps = (state) => {
    return {
        appReducer: state.AppReducer
    }
};

const mapDispatchToProps = (dispatch) => ({});

export default connect(mapStateToProps, mapDispatchToProps)(Navi);