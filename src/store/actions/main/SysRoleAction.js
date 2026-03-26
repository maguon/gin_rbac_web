/* eslint-disable eqeqeq */
import { trackPromise } from 'react-promise-tracker';
import {apiHost, hiddenUserType} from '../../../config';
import {AppActionType, SysAuthActionType} from '../../types';
import {getSysUserTypeList} from './SysUserAction'
const httpUtil = require('../../../utils/HttpUtils');
const localUtil = require('../../../utils/LocalUtils');
const commonUtil = require('../../../utils/CommonUtil');
const sysConst = require('../../../utils/SysConst');
const sysAlert = require('../../../utils/SysAlert');



export const getAdminRole = async (params) => {
    try {
        const url = `${apiHost}/admin/role?${httpUtil.objToUrl(params)}`;
        const res = await trackPromise(httpUtil.httpGet(url));
        return res;
    } catch (err) {
        sysAlert.ErrorAlert(res.msg||err.message)
        return null;
    }
};



export const createAdminRole = async (params) => {
    try {
        // 基本检索URL
        let url = apiHost + '/admin/role';
        const res = await trackPromise(httpUtil.httpPost(url,params));
        return res;  
    } catch (err) {
        sysAlert.ErrorAlert(res.msg||err.message)
        return null;
    }
};

export const updateAdminRole = async (params) =>  {
    try {
        let url = apiHost + `/admin/role/${params.id}`;
        let res = await trackPromise(httpUtil.httpPut(url, params));
        return res; 
    } catch (err) {
        sysAlert.ErrorAlert(err.message)
        return null;
    }
}

export const deleteAdminRole = async (params) =>  {
    try {
        let url = apiHost + `/admin/role/${params.id}`;
        let res = await trackPromise(httpUtil.httpDelete(url, params));
        return res; 
    } catch (err) {
        sysAlert.ErrorAlert(err.message)
        return null;
    }
}


export const getAdminRoleApi = async (params) => {
    try {
        const url = `${apiHost}/admin/roleApi?${httpUtil.objToUrl(params)}`;
        const res = await trackPromise(httpUtil.httpGet(url));
        return res;
    } catch (err) {
        sysAlert.ErrorAlert(res.msg||err.message)
        return null;
    }
};


export const createAdminRoleApi = async (params) => {
    try {
        // 基本检索URL
        let url = apiHost + '/admin/roleApi';
        const res = await trackPromise(httpUtil.httpPost(url,params));
        return res;  
    } catch (err) {
        sysAlert.ErrorAlert(res.msg||err.message)
        return null;
    }
};

export const deleteAdminRoleApi = async (params) =>  {
    try {
        let url = apiHost + `/admin/role/${params.v0}/roleApi`;
        let res = await trackPromise(httpUtil.httpDelete(url, params));
        return res; 
    } catch (err) {
        sysAlert.ErrorAlert(err.message)
        return null;
    }
}

export const getAdminRoleMenu = async (params) => {
    try {
        const url = `${apiHost}/admin/roleMenuList?${httpUtil.objToUrl(params)}`;
        const res = await trackPromise(httpUtil.httpGet(url));
        return res;
    } catch (err) {
        sysAlert.ErrorAlert(res.msg||err.message)
        return null;
    }
};

export const createAdminRoleMenu = async (params) => {
    try {
        const url = `${apiHost}/admin/role/${params.adminRoleId}/menu`;
        const res = await trackPromise(httpUtil.httpPost(url,params));
        return res;
    } catch (err) {
        sysAlert.ErrorAlert(res.msg||err.message)
        return null;
    }
};

export const updateAdminRoleMenu = async (params) => {
    try {
        const url = `${apiHost}/admin/role/${params.adminRoleId}/menu/${params.adminMenuId}`;
        const res = await trackPromise(httpUtil.httpPut(url,params));
        return res;
    } catch (err) {
        sysAlert.ErrorAlert(res.msg||err.message)
        return null;
    }
};


export const deleteAdminRoleMenu = async (params) => {
    try {
        const url = `${apiHost}/admin/role/${params.adminRoleId}/menu/${params.adminMenuId}`;
        const res = await trackPromise(httpUtil.httpDelete(url,params));
        return res;
    } catch (err) {
        sysAlert.ErrorAlert(res.msg||err.message)
        return null;
    }
};


