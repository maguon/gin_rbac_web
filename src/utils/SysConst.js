export const LOGIN_USER_ID ='user-id';
export const LOGIN_USER_TYPE ='user-type';
export const LOGIN_USER_STATUS='user-status';
export const LOGIN_ADMIN_ID ='admin-id';
export const LOGIN_ADMIN_TYPE ='admin-type';
export const LOGIN_ADMIN_STATUS='admin-status';
export const AUTH_TOKEN ='auth-token';


export const API_METHOD_LIST = [
    {value: "POST", label: "POST"},
    {value: "GET", label: "GET"},
    {value: "PUT", label: "PUT"},
    {value: "DELETE", label: "DELETE"},
];

export const MENU_LEVEL_LIST = [
    {value: 1, label: "顶级"},
    {value: 2, label: "下级"},
];
/**
 * 单选下拉菜单样式
 */
export const REACT_SELECT_SEARCH_STYLE = {
    // 整体容器
    // container: styles => ({ ...styles,  border:'1px solid #ff0000'}),
    // 控制器
    control: (styles, {isFocused}) => ({
        ...styles,
        height: 'calc(40px)',
        borderRadius: '0',
        boxShadow: '0',
        borderTop: '0',
        borderLeft: '0',
        borderRight: '0',
        background: '#ffffff',
        margin: "0 0 20px 0",
        borderColor: isFocused ? '#3C3CC4' : '#ACACAC',
        ':hover': {
            borderColor: "#3C3CC4"
        }
    }),
    // 下拉菜单和输入框距离
    menu: styles => ({ ...styles, marginTop:'1px',zIndex: 10}),
    // 指示器（删除/下拉）分隔符(竖线)
    indicatorSeparator: styles => ({...styles, display: 'none'}),
    // 检索输入框
    input: styles => ({...styles, margin: '0', paddingTop: '0',paddingBottom: '0',height: 'calc(3rem)'}),
    // 选中内容显示区域
    valueContainer: styles => ({
        ...styles,
        paddingLeft: '0',
        height: 'calc(3rem + 1px)'
    })
};
