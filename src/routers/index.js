import {Frame,About,Home,Login,NotFound,OpLog,SysRole,SysInfo,SysUser} from '../pages';


const loadComponent = (ComponentName) => {
  return React.lazy(() => import(`../pages/${ComponentName}`));
};
export const routes = [
    // 登录画面
    {
        path: "/",
        key: "index",
        component: <Frame/>,
        children: [
            {
                path: "/", key: "home", component: <Home />
            },
            
            {
                path: "/about", key: "about", component: <About />
            },
            {
                path: "/op_record", key: "op_recrod", component: <OpLog />
            },
            {
                path: "/sys_role", key: "sys_role", component: <SysRole />
            },
            {
                path: "/sys_info", key: "sys_info", component: <SysInfo />
            },
            {
                path: "/sys_user", key: "sys_user", component: <SysUser />
            },
        ]
    },
    {path: "/login",key:"login", component: <Login/>},
    {path: "/*",key:"404", component: <NotFound/>}
]
