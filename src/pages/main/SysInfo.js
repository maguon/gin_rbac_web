import React, {useEffect, useState} from 'react';
import {connect} from 'react-redux';
import { getSysServerInfo } from '../../store/actions/main/SysInfoAction';
import {Box,Card,CardContent,CardHeader,CircularProgress,Divider,Grid,LinearProgress,Typography} from '@mui/material';

const sysAlert = require('../../utils/SysAlert');

const SysInfo = (props) => {
    
    const [serverInfo,setServerInfo] = useState();
   
    useEffect(()=>{
        const query = async () =>{
            const res = await getSysServerInfo();
            if(res){
                if(res.success && res.data){
                    setServerInfo(res.data.server)
                }else{
                    sysAlert.WarningAlert(res.msg)
                }
            }
        }
        query();
    },[])
    return (
        <Box style={{paddingTop:20}}>
            {serverInfo && <Grid container spacing={4}>
            <Grid size={{xs: 6}}>
                    <Card sx={{ minWidth: 275 }}>
                        <CardHeader   title="Disk" />
                        <Divider/>
                        <CardContent>
                            <Grid container alignItems="center">
                                <Grid size={{xs: 7}}>
                                    <Grid container alignItems="center">
                                        <Grid size={{xs: 6}}>
                                            <Typography variant="subtitle1" color="text.secondary" component="div">Total (MB)</Typography>
                                        </Grid>
                                        <Grid size={{xs: 6}}>
                                            <Typography variant="subtitle1" color="text.secondary" component="div">{serverInfo.disk.totalMb||"C"}</Typography>
                                        </Grid>
                                    </Grid>
                                    <Grid container alignItems="center">
                                        <Grid size={{xs: 6}}>
                                            <Typography variant="subtitle1" color="text.secondary" component="div">Used (MB)</Typography>
                                        </Grid>
                                        <Grid size={{xs: 6}}>
                                            <Typography variant="subtitle1" color="text.secondary" component="div">{serverInfo.disk.usedMb||""}</Typography>
                                        </Grid>
                                    </Grid>
                                    <Grid container alignItems="center">
                                        <Grid size={{xs: 6}}>
                                            <Typography variant="subtitle1" color="text.secondary" component="div">Total (GB)</Typography>
                                        </Grid>
                                        <Grid size={{xs: 6}}>
                                            <Typography variant="subtitle1" color="text.secondary" component="div">{serverInfo.disk.totalGb||""}</Typography>
                                        </Grid>
                                    </Grid>
                                    <Grid container alignItems="center">
                                        <Grid size={{xs: 6}}>
                                            <Typography variant="subtitle1" color="text.secondary" component="div">Used (GB)</Typography>
                                        </Grid>
                                        <Grid size={{xs: 6}}>
                                            <Typography variant="subtitle1" color="text.secondary" component="div">{serverInfo.disk.usedGb||""}</Typography>
                                        </Grid>
                                    </Grid>
                                </Grid>
                                <Grid size={{xs: 5}}>
                                    <Box sx={{ position: 'relative', display: 'inline-flex' }}>
                                        <CircularProgress variant="determinate" size={100} thickness={5} value={serverInfo.disk.usedPercent|| 100}/>
                                        <Box
                                            sx={{
                                            top: 0,
                                            left: 0,
                                            bottom: 0,
                                            right: 0,
                                            position: 'absolute',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            }}
                                        >
                                            <Typography variant="h5" component="div" color="text.secondary">
                                            {`${Math.round(serverInfo.disk.usedPercent)}%`||""}
                                            </Typography>
                                        </Box>
                                    </Box>
                                </Grid>
                            </Grid>
                            
                        </CardContent>
                    </Card>
                </Grid>
                <Grid size={{xs: 6}}>
                    <Card sx={{ minWidth: 275 }}>
                        <CardHeader   title="RAM" />
                        <Divider/>
                        <CardContent>
                            <Grid container alignItems="center">
                                <Grid size={{xs: 7}}>
                                    <Grid container alignItems="center">
                                        <Grid size={{xs: 6}}>
                                            <Typography variant="subtitle1" color="text.secondary" component="div">Total (MB)</Typography>
                                        </Grid>
                                        <Grid size={{xs: 6}}>
                                            <Typography variant="subtitle1" color="text.secondary" component="div">{serverInfo.ram.totalMb||""}</Typography>
                                        </Grid>
                                    </Grid>
                                    <Grid container alignItems="center">
                                        <Grid size={{xs: 6}}>
                                            <Typography variant="subtitle1" color="text.secondary" component="div">Used (MB)</Typography>
                                        </Grid>
                                        <Grid size={{xs: 6}}>
                                            <Typography variant="subtitle1" color="text.secondary" component="div">{serverInfo.ram.usedMb||""}</Typography>
                                        </Grid>
                                    </Grid>
                                    <Grid container alignItems="center">
                                        <Grid size={{xs: 6}}>
                                            <Typography variant="subtitle1" color="text.secondary" component="div">Total (GB)</Typography>
                                        </Grid>
                                        <Grid size={{xs: 6}}>
                                            <Typography variant="subtitle1" color="text.secondary" component="div">{Number.parseInt(serverInfo.ram.totalMb/1000)||""}</Typography>
                                        </Grid>
                                    </Grid>
                                    <Grid container alignItems="center">
                                        <Grid size={{xs: 6}}>
                                            <Typography variant="subtitle1" color="text.secondary" component="div">Used (GB)</Typography>
                                        </Grid>
                                        <Grid size={{xs: 6}}>
                                            <Typography variant="subtitle1" color="text.secondary" component="div">{Number.parseInt(serverInfo.ram.usedMb/1000)||""}</Typography>
                                        </Grid>
                                    </Grid>
                                </Grid>
                                <Grid size={{xs: 5}}>
                                    <Box sx={{ position: 'relative', display: 'inline-flex' }}>
                                        <CircularProgress variant="determinate" size={100} thickness={5} value={serverInfo.ram.usedPercent || 100}/>
                                        <Box
                                            sx={{
                                            top: 0,
                                            left: 0,
                                            bottom: 0,
                                            right: 0,
                                            position: 'absolute',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            }}
                                        >
                                            <Typography variant="h5" component="div" color="text.secondary">
                                            {`${Math.round(serverInfo.ram.usedPercent)}%`||""}
                                            </Typography>
                                        </Box>
                                    </Box>
                                </Grid>
                            </Grid>
                            
                        </CardContent>
                    </Card>
                </Grid>
                <Grid size={{xs: 6}}>
                    <Card sx={{ minWidth: 275 }}>
                        <CardHeader                        
                            title="Runtime"
                        />
                        <Divider/>
                        <CardContent>
                            <Grid container alignItems="center">
                                <Grid size={{xs: 6}}>
                                    <Typography variant="subtitle1" color="text.secondary" component="div">OS</Typography>
                                </Grid>
                                <Grid size={{xs: 6}}>
                                    <Typography variant="subtitle1" color="text.secondary" component="div">{serverInfo.os.goos || ""}</Typography>
                                </Grid>
                            </Grid>
                            <Grid container alignItems="center">
                                <Grid size={{xs: 6}}>
                                    <Typography variant="subtitle1" color="text.secondary" component="div">CPU Number</Typography>
                                </Grid>
                                <Grid size={{xs: 6}}>
                                    <Typography variant="subtitle1" color="text.secondary" component="div">{serverInfo.os.numCpu || ""}</Typography>
                                </Grid>
                            </Grid>
                            <Grid container alignItems="center">
                                <Grid size={{xs: 6}}>
                                    <Typography variant="subtitle1" color="text.secondary" component="div">Compiler</Typography>
                                </Grid>
                                <Grid size={{xs: 6}}>
                                    <Typography variant="subtitle1" color="text.secondary" component="div">{serverInfo.os.compiler || ""}</Typography>
                                </Grid>
                            </Grid>
                            <Grid container alignItems="center">
                                <Grid size={{xs: 6}}>
                                    <Typography variant="subtitle1" color="text.secondary" component="div">Go Version</Typography>
                                </Grid>
                                <Grid size={{xs: 6}}>
                                    <Typography variant="subtitle1" color="text.secondary" component="div">{serverInfo.os.goVersion || ""}</Typography>
                                </Grid>
                            </Grid>
                            <Grid container alignItems="center">
                                <Grid size={{xs: 6}}>
                                    <Typography variant="subtitle1" color="text.secondary" component="div">Goroutine</Typography>
                                </Grid>
                                <Grid size={{xs: 6}}>
                                    <Typography variant="subtitle1" color="text.secondary" component="div">{serverInfo.os.numGoroutine||""}</Typography>
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid size={{xs: 6}}>
                    <Card sx={{ minWidth: 275 }}>
                        <CardHeader   title="CPU" />
                        <Divider/>
                        <CardContent>
                            <Grid container alignItems="center">
                                <Grid size={{xs: 5}}>
                                    <Typography variant="subtitle1" color="text.secondary" component="div">Number Of Cores</Typography>
                                </Grid>
                                <Grid size={{xs: 7}}>
                                    <Typography variant="subtitle1" color="text.secondary" component="div">{serverInfo.cpu.cores||""}</Typography>
                                </Grid>
                            </Grid>
                            {serverInfo.cpu.cpus && serverInfo.cpu.cpus.length>0 &&serverInfo.cpu.cpus.map((item,index) => (
                                <Grid key={"_cpu_"+index} container alignItems="center">
                                    <Grid size={{xs: 5}}>
                                        <Typography variant="subtitle1" color="text.secondary" component="div">Core {index} </Typography>
                                    </Grid>
                                    <Grid size={{xs: 7}}>
                                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                            <Box sx={{ width: '100%', mr: 1 }}>
                                                <LinearProgress variant="determinate" value={item} />
                                            </Box>
                                            <Box sx={{ minWidth: 35 }}>
                                                <Typography variant="body2" color="text.secondary">{`${Math.round(item)}%`|| ''}</Typography>
                                            </Box>
                                        </Box>
                                    </Grid>
                                </Grid>
                            ))}
                        </CardContent>
                    </Card>
                </Grid>
                
            </Grid>}
            
            
        </Box>
    )
}



export default SysInfo;