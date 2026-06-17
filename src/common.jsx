import { useState } from 'react'

export const C = {
  bg:"#0d1117",surface:"#161b22",card:"#1c2333",border:"#30363d",
  accent:"#f0a500",accentBg:"rgba(240,165,0,0.08)",
  green:"#3fb950",greenBg:"rgba(63,185,80,0.08)",
  red:"#f85149",redBg:"rgba(248,81,73,0.08)",
  blue:"#58a6ff",blueBg:"rgba(88,166,255,0.08)",
  purple:"#bc8cff",purpleBg:"rgba(188,140,255,0.08)",
  cyan:"#39d353",cyanBg:"rgba(57,211,83,0.08)",
  text:"#e6edf3",textMuted:"#8b949e",textDim:"#484f58",
}

export function useLS(key, def) {
  const [v,setV] = useState(() => {
    try { const s=localStorage.getItem(key); return s?JSON.parse(s):def }
    catch { return def }
  })
  const setter = (val) => {
    const next = typeof val === 'function' ? val(v) : val
    setV(next)
    try { localStorage.setItem(key, JSON.stringify(next)) } catch {}
  }
  return [v, setter]
}

export const fmt = (n,d=0) => isNaN(n)||n==null?"-":Number(n).toLocaleString("ko-KR",{maximumFractionDigits:d})
export const meso = (n) => {
  if(!n||isNaN(n))return"-"
  if(n>=1e12)return`${fmt(n/1e12,2)}조`
  if(n>=1e8)return`${fmt(n/1e8,2)}억`
  if(n>=1e4)return`${fmt(n/1e4,1)}만`
  return fmt(n)
}
export const parseMeso = (v,u) => {
  const n=Number(v); if(isNaN(n))return 0
  if(u==="조")return n*1e12
  if(u==="억")return n*1e8
  if(u==="만")return n*1e4
  return n
}

export const Lbl = ({children,sub}) => (
  <div style={{marginBottom:5}}>
    <span style={{fontSize:11,fontWeight:600,color:C.textMuted,letterSpacing:"0.05em",textTransform:"uppercase"}}>{children}</span>
    {sub&&<span style={{fontSize:10,color:C.textDim,marginLeft:5}}>{sub}</span>}
  </div>
)

export function UInput({value,onChange,units=["억","만","메소"],du,prefix,ph="0"}) {
  const [u,setU]=useState(du||units[0])
  return(
    <div style={{display:"flex",alignItems:"center",background:C.bg,border:`1px solid ${C.border}`,borderRadius:8,overflow:"hidden"}}>
      {prefix&&<span style={{padding:"0 8px",color:C.textMuted,fontSize:12,borderRight:`1px solid ${C.border}`}}>{prefix}</span>}
      <input type="number" value={value} onChange={e=>onChange(e.target.value,u)} placeholder={ph}
        style={{flex:1,background:"transparent",border:"none",outline:"none",color:C.text,fontSize:14,padding:"9px 10px",fontFamily:"inherit",minWidth:0}}/>
      <select value={u} onChange={e=>{setU(e.target.value);onChange(value,e.target.value)}}
        style={{background:C.surface,border:"none",borderLeft:`1px solid ${C.border}`,color:C.textMuted,padding:"0 6px",fontSize:12,cursor:"pointer",height:"100%",outline:"none"}}>
        {units.map(x=><option key={x} value={x}>{x}</option>)}
      </select>
    </div>
  )
}

export function Inp({value,onChange,prefix,suffix,ph="0",type="number"}) {
  return(
    <div style={{display:"flex",alignItems:"center",background:C.bg,border:`1px solid ${C.border}`,borderRadius:8,overflow:"hidden"}}>
      {prefix&&<span style={{padding:"0 8px",color:C.textMuted,fontSize:12,borderRight:`1px solid ${C.border}`}}>{prefix}</span>}
      <input type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={ph}
        style={{flex:1,background:"transparent",border:"none",outline:"none",color:C.text,fontSize:14,padding:"9px 10px",fontFamily:"inherit",minWidth:0}}/>
      {suffix&&<span style={{padding:"0 8px",color:C.textMuted,fontSize:12,borderLeft:`1px solid ${C.border}`}}>{suffix}</span>}
    </div>
  )
}

export const RBox = ({label,value,color=C.accent,sub}) => (
  <div style={{background:C.bg,border:`1px solid ${C.border}`,borderRadius:8,padding:"10px 14px"}}>
    <div style={{fontSize:10,color:C.textMuted,marginBottom:3,textTransform:"uppercase",letterSpacing:"0.04em"}}>{label}</div>
    <div style={{fontSize:18,fontWeight:700,color,fontFamily:"monospace"}}>{value}</div>
    {sub&&<div style={{fontSize:10,color:C.textMuted,marginTop:2}}>{sub}</div>}
  </div>
)

export const Card = ({children,title,icon,accent,col}) => (
  <div style={{background:C.card,border:`1px solid ${accent?(col||C.accent)+"44":C.border}`,borderRadius:12,padding:18,marginBottom:14}}>
    {title&&<div style={{display:"flex",alignItems:"center",gap:8,marginBottom:14,paddingBottom:10,borderBottom:`1px solid ${C.border}`}}>
      <span style={{fontSize:16}}>{icon}</span>
      <span style={{fontSize:13,fontWeight:700,color:accent?(col||C.accent):C.text}}>{title}</span>
    </div>}
    {children}
  </div>
)

export const Div = ({m=10}) => <div style={{height:1,background:C.border,margin:`${m}px 0`}}/>
export const Row = ({label,value,color,bold}) => (
  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"5px 0"}}>
    <span style={{fontSize:12,color:C.textMuted}}>{label}</span>
    <span style={{fontSize:13,fontWeight:bold?700:600,color:color||C.text,fontFamily:"monospace"}}>{value}</span>
  </div>
)
export const Badge = ({children,color=C.accent}) => (
  <span style={{display:"inline-block",padding:"1px 7px",borderRadius:20,fontSize:10,fontWeight:600,background:color+"22",color,border:`1px solid ${color}44`}}>{children}</span>
)
export const Grid = ({cols=2,gap=10,children,style={}}) => (
  <div style={{display:"grid",gridTemplateColumns:`repeat(${cols},1fr)`,gap,...style}}>{children}</div>
)
export const Info = ({children,color=C.accent}) => (
  <div style={{background:color+"11",border:`1px solid ${color}33`,borderRadius:8,padding:"9px 13px",marginBottom:12,fontSize:12,color}}>{children}</div>
)
