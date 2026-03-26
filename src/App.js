import React, { Suspense ,useEffect, useMemo } from 'react';
import './App.css';
import {connect, useSelector} from 'react-redux';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { usePromiseTracker } from "react-promise-tracker";
import LoadProgress from './pages/layout/LoadProgress';
import { Frame, Home, Login, NotFound, } from './pages';


const lazyComponentObj = {};
const LazyComponent = ({loader,btns}) => {
  if(!lazyComponentObj[loader]){
    const Comp = React.lazy(()=>import(`./pages/main/${loader}`));
    lazyComponentObj[loader] = (
      <Suspense fallback={<div>loading</div>}>
        <Comp btns={btns}/>
      </Suspense>
    )
  }
  return lazyComponentObj[loader];
}

const App = (props) =>{
  
  
  const { promiseInProgress } = usePromiseTracker();
  const menuList = useSelector(state=>state.AppReducer.menuList);
  const appRouter = useMemo(()=>{
    const menuArray = [];
    const menuRoutes = [];
    
    menuList && menuList.map((menu)=>{
      if(menu.url && menu.url.length>0 ){
        menuArray.push(menu);
      }
      if(menu.children && menu.children.length>0){ 
        menu.children.map((subMenu)=>{menuArray.push(subMenu)})   
      }
    })
    menuArray.map((menu)=>{
      if(menu.url && menu.url.length>0 ){
        menuRoutes.push({path:menu.url+"",element:<LazyComponent loader={menu.component} btns={menu.menu_btn}/>})
      }
    })
    const frameComponent = {
      path:"/",element:<Frame/>,children:menuRoutes
    }
    return createBrowserRouter([frameComponent, 
      {path:"/login",element:<Login/>},
      {path:"/*",element:<NotFound/>},
    ])
  },[menuList]);
  const getAppRouter = (menuList) =>{
    
  }
  return (

   
    <RouterProvider router={appRouter}>
      { promiseInProgress && <LoadProgress/>}
    </RouterProvider>
  );
}
export default App;
