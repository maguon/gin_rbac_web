import {handleActions} from 'redux-actions';
import {AppActionType} from '../../types';

const sysConst = require('../../../utils/SysConst');
const initialState = {
    showLoadProgressFlag: false,
    currentUser: {},
    menuList:[],
    currentUserMenu: {menuList:[],linkMenu:new Map()},
    allPath: new Map(),
    darkMode: 'light',
    captchaId : '' ,
    captchaImage : '',
    userId:0,
    bizId:0,
    posId:0
};

export default handleActions({
    [AppActionType.showLoadProgress]: (state, action) => {
        return {
            ...state,
            showLoadProgressFlag: action.payload
        }
    },
    [AppActionType.setCurrentUser]: (state, action) => {
        return {
            ...state,
            currentUser: action.payload
        }
    },
    [AppActionType.setCurrentUserAvatar]: (state, action) => {
        return {
            ...state,
            currentUser: {...state.currentUser,avatar:action.payload}
        }
    },
    [AppActionType.setCaptchaId]: (state, action) => {
        return {
            ...state,
            captchaId: action.payload
        }
    },
    [AppActionType.setCaptchaImage]: (state, action) => {
        return {
            ...state,
            captchaImage: action.payload
        }
    },
    [AppActionType.setCurrentUserMenu]: (state, action) => {
        return {
            ...state,
            menuList: action.payload
        }
        /* let menuList = JSON.parse(JSON.stringify(sysConst.ALL_PAGE_LIST));

        for (let i = menuList.length - 1; i >=0; i--) {
            if (menuList[i].children.length > 0) {
                for (let j = menuList[i].children.length - 1; j >=0; j--) {
                    if (!action.payload.has(menuList[i].children[j].link)) {
                        menuList[i].children.splice(j,1);
                    }
                }
                if (menuList[i].children.length === 0) {
                    menuList.splice(i,1);
                }
            } else {
                if (!action.payload.has(menuList[i].link)) {
                    menuList.splice(i,1);
                }
            }
        }
        return {
            ...state,
            currentUserMenu: {menuList: menuList, linkMenu: action.payload}
        } */
    },
    [AppActionType.setAllPath]: (state, action) => {
        return {
            ...state,
            allPath: action.payload
        }
    },
    [AppActionType.setToggleDarkMode]: (state, action) => {
        return {
            ...state,
            darkMode: action.payload
        }
    },
    [AppActionType.setProfileUserId]: (state, action) => {
        return {
            ...state,
            userId: action.payload
        }
    },
    [AppActionType.setBizInfoId]: (state, action) => {
        return {
            ...state,
            bizId: action.payload
        }
    },
    [AppActionType.setPosInfoId]: (state, action) => {
        return {
            ...state,
            posId: action.payload
        }
    },
}, initialState);
