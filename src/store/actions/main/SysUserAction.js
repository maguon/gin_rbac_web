/* eslint-disable eqeqeq */
import { trackPromise } from 'react-promise-tracker';
import {apiHost} from '../../../config';
import {SysUserActionType} from '../../types';
const httpUtil = require('../../../utils/HttpUtils');
const sysAlert = require('../../../utils/SysAlert');
// 系统设置 -> 员工管理 取得画面列表
export const getSysUserList = async(params) => {
    try {
        const url = `${apiHost}/admin/sysUserList?${httpUtil.objToUrl(params)}`;
        const res = await trackPromise(httpUtil.httpGet(url));
        return res;
    } catch (err) {
        sysAlert.ErrorAlert(res.msg||err.message)
        return null;
    }
};

export const exportSysUser = async (params) => {
    
};

export const createSysUser = async (params) => {
    try {
        const url = `${apiHost}/admin/sysUser`;
        const res = await trackPromise(httpUtil.httpPost(url,params));
        return res;
    } catch (err) {
        sysAlert.ErrorAlert(res.msg||err.message)
        return null;
    }
}


export const updateSysUser = async (params) =>  {
    try {
        const url = `${apiHost}/admin/sysUser/${params.id}`;
        const res = await trackPromise(httpUtil.httpPut(url,params));
        return res;
    } catch (err) {
        sysAlert.ErrorAlert(res.msg||err.message)
        return null;
    }
}


export const deleteSysUser = async (params) =>  {
    try {
        const url = `${apiHost}/admin/sysUser/${params.id}`;
        const res = await trackPromise(httpUtil.httpDelete(url,params));
        return res;
    } catch (err) {
        sysAlert.ErrorAlert(res.msg||err.message)
        return null;
    }
}