import {combineReducers} from 'redux'
import {reducer as reduxFormReducer} from 'redux-form';
import AppReducer from './layout/AppReducer';
import SysInfoReducer from './main/SysInfoReducer';

export default combineReducers({
    form: reduxFormReducer,
    AppReducer,
    SysInfoReducer,
});
