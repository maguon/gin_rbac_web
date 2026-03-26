/* eslint-disable eqeqeq */
import { trackPromise } from 'react-promise-tracker';
import {apiHost} from '../../../config';
import { SysInfoActionType} from '../../types';
const httpUtil = require('../../../utils/HttpUtils');
const sysAlert = require('../../../utils/SysAlert');

// 系统设置 -> 权限设置 取得用户群组列表
export const getSysServerInfo = async () => {
    try {
        // 基本检索URL
        let url = apiHost + '/admin/serverInfo';
        const res = await trackPromise(httpUtil.httpGet(url));
        return res;
    } catch (err) {
        sysAlert.ErrorAlert(res.msg||err.message)
        return null;
    }
};

export const getSysOpRecord = async (params) => {
    try {
        const url = `${apiHost}/admin/opRecord?${httpUtil.objToUrl(params)}`;
        const res = await trackPromise(httpUtil.httpGet(url));
        return res;
    } catch (err) {
        sysAlert.ErrorAlert(res.msg||err.message)
        return null;
    }
};

export const deleteSysOpRecord = async (params) => {
    try {
        const url = `${apiHost}/admin/opRecord/${params.id}`;
        const res = await trackPromise(httpUtil.httpDelete(url,params));
        return res;
    } catch (err) {
        sysAlert.ErrorAlert(res.msg||"操作失败")
        return null;
    }
};