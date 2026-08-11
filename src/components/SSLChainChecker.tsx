import { useState } from 'react';import { TextField,Paper,Typography,Button,CircularProgress,Chip,Alert } from '@mui/material';import { checkTLS } from '../utils/sslUtils';
export default function SSLChainChecker(){const[url,setUrl]=useState('');const[result,setResult]=useState<Awaited<ReturnType<typeof checkTLS>>|null>(null);const[loading,setLoading]=useState(false);
const check=async()=>{setLoading(true);setResult(null);const r=await checkTLS(url);setResult(r);setLoading(false);};
return(<div className="p-4 max-w-4xl mx-auto"><Typography variant="h5" sx={{fontWeight:600}} gutterBottom>TLS Checker</Typography>
<Typography variant="body2" color="text.secondary" className="mb-4">Check if a URL supports HTTPS and what TLS version is negotiated.</Typography>
<div className="flex gap-2 mb-4"><TextField value={url} onChange={e=>setUrl(e.target.value)} size="small" className="font-mono flex-1" placeholder="https://example.com"/><Button variant="contained" onClick={check} disabled={loading||!url}>{loading?<CircularProgress size={16}/>:'Check'}</Button></div>
{result?.error&&<Alert severity="error">{result.error}</Alert>}
{result&&!result.error&&<Paper variant="outlined" className="p-4"><Chip label={result.tlsVersion} color="success"/><Typography variant="body2" className="mt-2">The TLS version is determined by your browser and the server negotiation. The actual version may vary.</Typography></Paper>}</div>);}
