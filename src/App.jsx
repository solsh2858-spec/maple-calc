import { useState } from 'react'
import { C, useLS, fmt, parseMeso } from './common.jsx'
import { Settings, Tariff, MesoMkt, JinPkg, Pet } from './tabs1.jsx'
import { Starforce, Boss, Symbol, Leap, Equip } from './tabs2.jsx'
import { ChallGuide } from './chall.jsx'

const TABS=[
  {id:"settings",icon:"⚙️",lbl:"시세 설정"},
  {id:"tariff",icon:"🛃",lbl:"관세 계산기"},
  {id:"mesomarket",icon:"💰",lbl:"물통 수익"},
  {id:"jinpkg",icon:"🎵",lbl:"진패키지"},
  {id:"pet",icon:"🐾",lbl:"자석펫"},
  {id:"starforce",icon:"⭐",lbl:"스타포스"},
  {id:"boss",icon:"👾",lbl:"보스 수익"},
  {id:"symbol",icon:"🔮",lbl:"심볼"},
  {id:"leap",icon:"🌊",lbl:"챌섭 리프"},
  {id:"equipment",icon:"📊",lbl:"장비 효율"},
  {id:"challguide",icon:"🏆",lbl:"챌섭 공략"},
]

function QuickConv({settings}) {
  const [inp,setInp]=useState("")
  const [mode,setMode]=useState("meso2krw")
  const rate=Number(settings.mesoPerHundredMil)||1500
  const mRate=Number(settings.mepoToKrw)||10
  const mpm=settings.mepoToMeso?1/Number(settings.mepoToMeso):0
  const res=(()=>{
    const n=Number(inp); if(!n)return null
    if(mode==="meso2krw")return`₩${fmt(n*rate,0)}원`
    if(mode==="krw2meso")return`${fmt(n/rate,2)}억 메소`
    if(mode==="mepo2krw")return`₩${fmt(n*mRate,0)}원`
    if(mode==="krw2mepo")return`${fmt(n/mRate,0)} 메포`
    if(mode==="meso2mepo")return`${fmt(n*1e8*mpm,1)} 메포`
    return null
  })()
  const modes=[["meso2krw","억→원화"],["krw2meso","원화→억"],["mepo2krw","메포→원화"],["krw2mepo","원화→메포"],["meso2mepo","억→메포"]]
  return(
    <div style={{background:C.surface,borderBottom:`1px solid ${C.border}`,padding:"7px 20px"}}>
      <div style={{maxWidth:920,margin:"0 auto",display:"flex",alignItems:"center",gap:7,flexWrap:"wrap"}}>
        <span style={{fontSize:11,color:C.textMuted,whiteSpace:"nowrap"}}>⚡ 빠른 변환</span>
        {modes.map(([id,lbl])=>(
          <button key={id} onClick={()=>setMode(id)}
            style={{padding:"2px 9px",borderRadius:20,border:`1px solid ${mode===id?C.accent:C.border}`,background:mode===id?C.accentBg:"transparent",color:mode===id?C.accent:C.textMuted,fontSize:11,cursor:"pointer"}}>
            {lbl}
          </button>
        ))}
        <input type="number" value={inp} onChange={e=>setInp(e.target.value)} placeholder="숫자 입력"
          style={{background:C.bg,border:`1px solid ${C.border}`,borderRadius:6,color:C.text,padding:"3px 9px",fontSize:13,outline:"none",width:110}}/>
        {res&&<span style={{fontSize:14,fontWeight:700,color:C.accent,fontFamily:"monospace"}}>= {res}</span>}
      </div>
    </div>
  )
}

export default function App() {
  const [tab,setTab]=useState("settings")
  const [settings,setSettings]=useLS("maple_cfg_v4",{
    mesoPerHundredMil:"1500",challMesoRate:"1200",
    mepoToMeso:"40000",mepoToKrw:"10",
    auctionFee:"5",tariffRate:"10",
  })

  const renderTab=()=>{
    switch(tab){
      case"settings":return<Settings settings={settings} setSettings={setSettings}/>
      case"tariff":return<Tariff settings={settings}/>
      case"mesomarket":return<MesoMkt settings={settings}/>
      case"jinpkg":return<JinPkg settings={settings}/>
      case"pet":return<Pet settings={settings}/>
      case"starforce":return<Starforce settings={settings}/>
      case"boss":return<Boss settings={settings}/>
      case"symbol":return<Symbol settings={settings}/>
      case"leap":return<Leap settings={settings}/>
      case"equipment":return<Equip settings={settings}/>
      case"challguide":return<ChallGuide/>
      default:return null
    }
  }

  return(
    <div style={{minHeight:"100vh",background:C.bg,color:C.text,fontFamily:"'Pretendard','Apple SD Gothic Neo',sans-serif"}}>
      {/* 헤더 */}
      <div style={{background:C.surface,borderBottom:`1px solid ${C.border}`,padding:"10px 20px",position:"sticky",top:0,zIndex:100}}>
        <div style={{maxWidth:920,margin:"0 auto",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div>
            <span style={{fontSize:16,fontWeight:800,color:C.accent}}>🍁 메이플 계산기</span>
            <span style={{fontSize:11,color:C.textMuted,marginLeft:8}}>챌린저스 시즌4 | 개인용</span>
          </div>
          <div style={{display:"flex",gap:12}}>
            {[{l:"본섭",v:`₩${settings.mesoPerHundredMil}/억`,c:C.green},{l:"챌섭",v:`₩${settings.challMesoRate}/억`,c:C.blue},{l:"관세",v:`${settings.tariffRate}%`,c:C.accent}].map(x=>(
              <div key={x.l} style={{textAlign:"right"}}>
                <div style={{fontSize:9,color:C.textDim}}>{x.l}</div>
                <div style={{fontSize:12,fontWeight:700,color:x.c,fontFamily:"monospace"}}>{x.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 빠른 변환기 */}
      <QuickConv settings={settings}/>

      {/* 탭 */}
      <div style={{background:C.surface,borderBottom:`1px solid ${C.border}`,padding:"0 20px"}}>
        <div style={{maxWidth:920,margin:"0 auto",display:"flex",overflowX:"auto",scrollbarWidth:"none"}}>
          {TABS.map(t=>(
            <button key={t.id} onClick={()=>setTab(t.id)}
              style={{padding:"10px 12px",background:"transparent",border:"none",borderBottom:tab===t.id?`2px solid ${C.accent}`:"2px solid transparent",color:tab===t.id?C.accent:C.textMuted,cursor:"pointer",fontSize:11,fontWeight:tab===t.id?700:400,whiteSpace:"nowrap"}}>
              {t.icon} {t.lbl}
            </button>
          ))}
        </div>
      </div>

      {/* 컨텐츠 */}
      <div style={{maxWidth:920,margin:"0 auto",padding:"16px 20px 60px"}}>
        {tab==="settings"&&<div style={{background:C.accentBg,border:`1px solid ${C.accent}44`,borderRadius:10,padding:"10px 14px",marginBottom:14,fontSize:13,color:C.accent}}>💡 시세 설정을 먼저 입력하세요. 자동 저장됩니다.</div>}
        {renderTab()}
      </div>
    </div>
  )
}
