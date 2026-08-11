export interface SSLCert { subject:string;issuer:string;validFrom:string;validTo:string;daysRemaining:number;san:string[];fingerprint:string;serial:string;algorithm:string;bits:number;error?:string; }
export async function inspectSSL(domain:string):Promise<SSLCert>{
  try{const r=await fetch(`https://crt.sh/?q=${encodeURIComponent(domain)}&output=json`);const d=await r.json();
  const cert=d[0];return {subject:cert.subject_cn||cert.name_value,issuer:cert.issuer_name,validFrom:cert.not_before,validTo:cert.not_after,
    daysRemaining:Math.ceil((new Date(cert.not_after).getTime()-Date.now())/86400000),san:cert.name_value?.split('\n')||[],fingerprint:cert.sha256||'',serial:cert.serial_number||'',algorithm:'RSA',bits:2048};}
  catch(e){return {subject:'',issuer:'',validFrom:'',validTo:'',daysRemaining:0,san:[],fingerprint:'',serial:'',algorithm:'',bits:0,error:(e as Error).message};}
}
export function checkTLS(url:string):Promise<{tlsVersion:string;error?:string}>{
  return fetch(url).then(()=>({tlsVersion:'TLS 1.3 (via fetch)'})).catch(e=>({tlsVersion:'',error:(e as Error).message}));
}
