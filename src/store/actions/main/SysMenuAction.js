import { trackPromise } from 'react-promise-tracker';
import {apiHost} from '../../../config';
const httpUtil = require('../../../utils/HttpUtils');
const sysAlert = require('../../../utils/SysAlert');

export const getSysMenuJson = async (params) => {
    try {
        const url = `${apiHost}/admin/menuJson?${httpUtil.objToUrl(params)}`;
        const res = await trackPromise(httpUtil.httpGet(url));
        return res;
    } catch (err) {
        sysAlert.ErrorAlert(res.msg||err.message)
        return null;
    }
};

export const getSysMenu = async (params) => {
    try {
        const url = `${apiHost}/admin/menu?${httpUtil.objToUrl(params)}`;
        const res = await trackPromise(httpUtil.httpGet(url));
        return res;
    } catch (err) {
        sysAlert.ErrorAlert(res.msg||err.message)
        return null;
    }
};

export const createSysMenu = async (params) => {
    try {
        // 基本检索URL
        let url = apiHost + '/admin/menu';
        const res = await trackPromise(httpUtil.httpPost(url,params));
        return res;  
    } catch (err) {
        sysAlert.ErrorAlert(res.msg||err.message)
        return null;
    }
};

export const updateSysMenu = async (params) =>  {
    try {
        let url = apiHost + `/admin/menu/${params.id}`;
        let res = await trackPromise(httpUtil.httpPut(url, params));
        return res; 
    } catch (err) {
        sysAlert.ErrorAlert(err.message)
        return null;
    }
}

export const deleteSysMenu = async (params) =>  {
    try {
        let url = apiHost + `/admin/menu/${params.id}`;
        let res = await trackPromise(httpUtil.httpDelete(url, params));
        return res; 
    } catch (err) {
        sysAlert.ErrorAlert(err.message)
        return null;
    }
}


export const getSysMenuBtn = async (params) => {
    try {
        const url = `${apiHost}/admin/menuBtn?${httpUtil.objToUrl(params)}`;
        const res = await trackPromise(httpUtil.httpGet(url));
        return res;
    } catch (err) {
        sysAlert.ErrorAlert(res.msg||err.message)
        return null;
    }
};

export const createSysMenuBtn = async (params) => {
    try {
        // 基本检索URL
        let url = apiHost + '/admin/menuBtn';
        const res = await trackPromise(httpUtil.httpPost(url,params));
        return res;  
    } catch (err) {
        sysAlert.ErrorAlert(res.msg||err.message)
        return null;
    }
};

export const updateSysMenuBtn = async (params) =>  {
    try {
        let url = apiHost + `/admin/menuBtn/${params.id}`;
        let res = await trackPromise(httpUtil.httpPut(url, params));
        return res; 
    } catch (err) {
        sysAlert.ErrorAlert(err.message)
        return null;
    }
}

export const deleteSysMenuBtn = async (params) =>  {
    try {
        let url = apiHost + `/admin/menuBtn/${params.id}`;
        let res = await trackPromise(httpUtil.httpDelete(url, params));
        return res; 
    } catch (err) {
        sysAlert.ErrorAlert(err.message)
        return null;
    }
}