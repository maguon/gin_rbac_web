import { trackPromise } from 'react-promise-tracker';
import {apiHost} from '../../../config';
const httpUtil = require('../../../utils/HttpUtils');
const sysAlert = require('../../../utils/SysAlert');

export const getSysApi = async (params) => {
    try {
        const url = `${apiHost}/admin/api?${httpUtil.objToUrl(params)}`;
        const res = await trackPromise(httpUtil.httpGet(url));
        return res;
    } catch (err) {
        sysAlert.ErrorAlert(res.msg||err.message)
        return null;
    }
};

export const getSysApiJson = async (params) => {
    try {
        const url = `${apiHost}/admin/apiJson?${httpUtil.objToUrl(params)}`;
        const res = await trackPromise(httpUtil.httpGet(url));
        return res;
    } catch (err) {
        sysAlert.ErrorAlert(res.msg||err.message)
        return null;
    }
};

export const createSysApi = async (params) => {
    try {
        // 基本检索URL
        let url = apiHost + '/admin/api';
        const res = await trackPromise(httpUtil.httpPost(url,params));
        return res;  
    } catch (err) {
        sysAlert.ErrorAlert(res.msg||err.message)
        return null;
    }
};

export const updateSysApi = async (params) =>  {
    try {
        let url = apiHost + `/admin/api/${params.id}`;
        let res = await trackPromise(httpUtil.httpPut(url, params));
        return res; 
    } catch (err) {
        sysAlert.ErrorAlert(err.message)
        return null;
    }
}

export const deleteSysApi = async (params) =>  {
    try {
        let url = apiHost + `/admin/api/${params.id}`;
        let res = await trackPromise(httpUtil.httpDelete(url, params));
        return res; 
    } catch (err) {
        sysAlert.ErrorAlert(err.message)
        return null;
    }
}