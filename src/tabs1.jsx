import { useState } from 'react'
import { C,useLS,fmt,meso,parseMeso,Lbl,UInput,Inp,RBox,Card,Div,Row,Grid,Info } from './common.jsx'

// ── 시세 설정 ──────────────────────────────────────
export function Settings({settings,setSettings}) {
  const set=(k,v)=>setSettings(p=>({...p,[k]:v}))
  const [hist,setHist]=useLS("maple_hist",[])
  const save=()=>{
    const e={date:new Date().toLocaleDateString("ko-KR"),mesoRate:settings.mesoPerHundredMil,challRate:settings.challMesoRate,mepoRate:settings.mepoToMeso}
    setHist(p=>[e,...p].slice(0,14))
  }
  return(
    <div>
      <Info>💡 여기서 입력한 시세가 모든 탭에 자동 반영됩니다. 새로고침해도 저장됩니다.</Info>
      <Card title="메소마켓 시세" icon="💱">
        <Grid>
          <div><Lbl>본섭 1억당 원화</Lbl><Inp value={settings.mesoPerHundredMil} onChange={v=>set("mesoPerHundredMil",v)} prefix="₩" suffix="원/억"/></div>
          <div><Lbl>챌섭 1억당 원화</Lbl><Inp value={settings.challMesoRate} onChange={v=>set("challMesoRate",v)} prefix="₩" suffix="원/억"/></div>
        </Grid>
      </Card>
      <Card title="경매장 관세 변환비율" icon="🛃" accent>
        <Info color={C.red}>⚠ 매일 오전 10시 갱신 (9:55~10:05 구매 불가) — 직접 입력</Info>
        <Grid>
          <div><Lbl sub="메소 몇개=1메포">1메포 = 메소</Lbl><Inp value={settings.mepoToMeso} onChange={v=>set("mepoToMeso",v)} suffix="메소"/></div>
          <div><Lbl>메포 1개 원화</Lbl><Inp value={settings.mepoToKrw} onChange={v=>set("mepoToKrw",v)} prefix="₩" suffix="원"/></div>
        </Grid>
        <Div/>
        <Grid cols={3} gap={8}>
          <RBox label="1억=메포" value={settings.mepoToMeso?fmt(1e8/Number(settings.mepoToMeso),1)+" 메포":"-"} color={C.blue}/>
          <RBox label="1메포=원화" value={settings.mepoToKrw?"₩"+fmt(settings.mepoToKrw):"-"} color={C.purple}/>
          <RBox label="1억=원화" value={settings.mesoPerHundredMil?"₩"+fmt(settings.mesoPerHundredMil):"-"} color={C.green}/>
        </Grid>
      </Card>
      <Card title="기타 설정" icon="🔧">
        <Grid>
          <div><Lbl>경매장 수수료</Lbl><Inp value={settings.auctionFee} onChange={v=>set("auctionFee",v)} suffix="%"/></div>
          <div><Lbl>타섭 관세율</Lbl><Inp value={settings.tariffRate} onChange={v=>set("tariffRate",v)} suffix="%"/></div>
        </Grid>
      </Card>
      <Card title="시세 기록" icon="📅">
        <button onClick={save} style={{padding:"7px 14px",background:C.accentBg,border:`1px solid ${C.accent}44`,color:C.accent,borderRadius:8,cursor:"pointer",fontSize:13,fontWeight:600,marginBottom:10}}>📸 오늘 시세 저장</button>
        {hist.length===0?<div style={{color:C.textDim,fontSize:13}}>저장된 기록 없음</div>:(
          <div style={{maxHeight:180,overflowY:"auto"}}>
            {hist.map((h,i)=>(
              <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:`1px solid ${C.border}`,fontSize:12}}>
                <span style={{color:C.textMuted}}>{h.date}</span>
                <span style={{color:C.text,fontFamily:"monospace"}}>본섭₩{h.mesoRate} | 챌섭₩{h.challRate} | {h.mepoRate}메소/메포</span>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}

// ── 관세 계산기 ────────────────────────────────────
export function Tariff({settings}) {
  const [v,setV]=useState(""); const [u,setU]=useState("억")
  const p=parseMeso(v,u)
  const tr=Number(settings.tariffRate)/100||0.1
  const mpm=settings.mepoToMeso?1/Number(settings.mepoToMeso):0
  const mp=p>0?Math.max(10,Math.ceil(p*tr*mpm)):0
  const mpKrw=mp*Number(settings.mepoToKrw||0)
  const aKrw=(p/1e8)*Number(settings.mesoPerHundredMil||0)
  const fee=Number(settings.auctionFee)/100||0.05
  return(
    <div>
      <Card title="경매장 관세 계산기" icon="🛃" accent>
        <Info>타섭 아이템 구매 시 가격의 {settings.tariffRate||10}% → 메이플포인트 지불 | 최소 10메포</Info>
        <Lbl>아이템 가격</Lbl>
        <UInput value={v} onChange={(val,un)=>{setV(val);setU(un)}}/>
        {p>0&&(<>
          <Div/>
          <Grid gap={10}>
            <RBox label="아이템 가격" value={meso(p)} color={C.text}/>
            <RBox label="관세 메포" value={`${fmt(mp)} 메포`} color={C.accent} sub={`가격의 ${settings.tariffRate||10}%`}/>
            <RBox label="관세 원화" value={`₩${fmt(mpKrw)}`} color={C.red}/>
            <RBox label="총 실질 비용" value={`₩${fmt(aKrw+mpKrw)}`} color={C.red} sub="아이템+관세"/>
          </Grid>
          <Div/>
          <div style={{background:C.surface,borderRadius:8,padding:12}}>
            <Row label="내섭 구매" value={`₩${fmt(aKrw)}`}/>
            <Row label="타섭 구매 (관세포함)" value={`₩${fmt(aKrw+mpKrw)}`} color={C.red}/>
            <Row label="관세 차액" value={`₩${fmt(mpKrw)}`} color={C.accent}/>
            <Div m={6}/>
            <Row label="판매자 실수령" value={meso(p*(1-fee))} color={C.green}/>
            <Row label="수수료 차감" value={`-${meso(p*fee)}`} color={C.red}/>
          </div>
        </>)}
      </Card>
    </div>
  )
}

// ── 물통 수익 ──────────────────────────────────────
export function MesoMkt({settings}) {
  const [sell,setSell]=useState(settings.mesoPerHundredMil||"")
  const [buy,setBuy]=useState(settings.challMesoRate||"")
  const [amt,setAmt]=useState("")
  const fee=Number(settings.auctionFee)/100||0.05
  const s=Number(sell),b=Number(buy),a=Number(amt)
  const gross=s*a,feeAmt=gross*fee,net=gross-feeAmt,cost=b*a,profit=net-cost
  const roi=cost>0?(profit/cost)*100:0
  return(
    <div>
      <Card title="물통(메소마켓) 수익 계산기" icon="💰">
        <Grid cols={3}>
          <div><Lbl>본섭 판매가</Lbl><Inp value={sell} onChange={setSell} suffix="원/억"/></div>
          <div><Lbl>챌섭 구매가</Lbl><Inp value={buy} onChange={setBuy} suffix="원/억"/></div>
          <div><Lbl>거래량</Lbl><Inp value={amt} onChange={setAmt} suffix="억 메소"/></div>
        </Grid>
        {a>0&&s>0&&b>0&&(<>
          <Div/>
          <Grid gap={10}>
            <RBox label="총 판매액" value={`₩${fmt(gross)}`} color={C.text}/>
            <RBox label="수수료" value={`-₩${fmt(feeAmt)}`} color={C.red} sub={`${settings.auctionFee||5}%`}/>
            <RBox label="매입 비용" value={`-₩${fmt(cost)}`} color={C.red}/>
            <RBox label="억당 마진" value={`₩${fmt(s-b,1)}`} color={C.accent}/>
          </Grid>
          <div style={{marginTop:10}}>
            <RBox label="💵 순수익" value={profit>=0?`+₩${fmt(profit)}`:`-₩${fmt(Math.abs(profit))}`} color={profit>=0?C.green:C.red} sub={`ROI ${fmt(roi,1)}%`}/>
          </div>
        </>)}
      </Card>
    </div>
  )
}

// ── 진패키지 전략 ───────────────────────────────────
export function JinPkg({settings}) {
  const [av,setAv]=useState(""); const [au,setAu]=useState("억")
  const [cash,setCash]=useState("69800"); const [c2k,setC2k]=useState("10")
  const [cv,setCv]=useState(""); const [cu,setCu]=useState("억")
  const p=parseMeso(av,au)
  const tr=Number(settings.tariffRate)/100||0.1
  const mpm=settings.mepoToMeso?1/Number(settings.mepoToMeso):0
  const tMp=p>0?Math.max(10,Math.ceil(p*tr*mpm)):0
  const tKrw=tMp*Number(settings.mepoToKrw||0)
  const aKrw=(p/1e8)*Number(settings.mesoPerHundredMil||0)
  const A=Number(cash)*Number(c2k)
  const B=p>0?aKrw+tKrw:0
  const cs=parseMeso(cv,cu)
  const fee=Number(settings.auctionFee)/100||0.05
  const cRevMeso=cs*(1-fee)
  const cRevKrw=(cRevMeso/1e8)*Number(settings.challMesoRate||settings.mesoPerHundredMil||0)
  const C2=A-cRevKrw
  const opts=[
    {id:"A",lbl:"직접 캐시",cost:A,color:C.blue,icon:"💳",sub:`${fmt(cash)}캐시 × ₩${fmt(c2k)}`},
    ...(B>0?[{id:"B",lbl:"메소+관세메포",cost:B,color:C.purple,icon:"🛃",sub:`메소₩${fmt(aKrw)}+관세₩${fmt(tKrw)}`}]:[]),
    ...(cs>0?[{id:"C",lbl:"챌섭 선판매",cost:C2,color:C2<=0?C.green:C.accent,icon:"📈",sub:`구매₩${fmt(A)}-판매₩${fmt(cRevKrw)}`}]:[]),
  ]
  const cheap=opts.length>0?opts.reduce((a,b)=>a.cost<b.cost?a:b):null
  return(
    <div>
      <Card title="진패키지 전략 비교" icon="🎵" accent>
        <Grid>
          <div><Lbl>캐시 가격</Lbl><Inp value={cash} onChange={setCash} suffix="캐시"/></div>
          <div><Lbl>캐시 1개 원화</Lbl><Inp value={c2k} onChange={setC2k} prefix="₩" suffix="원"/></div>
          <div><Lbl>경매장 가격</Lbl><UInput value={av} onChange={(val,un)=>{setAv(val);setAu(un)}}/></div>
          <div><Lbl>챌섭 예상 판매가</Lbl><UInput value={cv} onChange={(val,un)=>{setCv(val);setCu(un)}}/></div>
        </Grid>
        <Div/>
        <Grid cols={opts.length||1} gap={10}>
          {opts.map(o=>(
            <div key={o.id} style={{background:o.color+"11",border:`1px solid ${o.color}44`,borderRadius:10,padding:14,position:"relative"}}>
              {cheap?.id===o.id&&<div style={{position:"absolute",top:8,right:8}}><span style={{display:"inline-block",padding:"1px 7px",borderRadius:20,fontSize:10,fontWeight:600,background:C.green+"22",color:C.green,border:`1px solid ${C.green}44`}}>✅ 최저가</span></div>}
              <div style={{fontSize:12,color:o.color,fontWeight:700,marginBottom:6}}>{o.icon} {o.lbl}</div>
              <div style={{fontSize:22,fontWeight:800,color:o.cost<=0?C.green:o.color,fontFamily:"monospace"}}>
                {o.cost<=0?`수익 +₩${fmt(Math.abs(o.cost))}`:`₩${fmt(o.cost)}`}
              </div>
              <div style={{fontSize:11,color:C.textMuted,marginTop:4}}>{o.sub}</div>
            </div>
          ))}
        </Grid>
        {B>0&&(<><Div/><div style={{background:C.surface,borderRadius:8,padding:12}}>
          <Row label="관세 메포" value={`${fmt(tMp)} 메포`} color={C.accent}/>
          <Row label="A vs B 차이" value={A>B?`B가 ₩${fmt(A-B)} 저렴`:`A가 ₩${fmt(B-A)} 저렴`} color={C.green} bold/>
        </div></>)}
      </Card>
    </div>
  )
}

// ── 자석펫 회수기간 ─────────────────────────────────
export function Pet({settings}) {
  const [pv,setPv]=useState(""); const [pu,setPu]=useState("억")
  const [pkrw,setPkrw]=useState("")
  const [ev,setEv]=useState(""); const [eu,setEu]=useState("만")
  const [hrs,setHrs]=useState("2")
  const pMeso=parseMeso(pv,pu)
  const pKrw=pkrw?Number(pkrw):(pMeso/1e8)*Number(settings.mesoPerHundredMil||0)
  const eph=parseMeso(ev,eu)
  const h=Number(hrs)
  const epd=eph*h
  const epdKrw=(epd/1e8)*Number(settings.mesoPerHundredMil||0)
  const rd=epd>0&&pMeso>0?pMeso/epd:0
  return(
    <div>
      <Card title="자석펫 회수기간 계산기" icon="🐾">
        <Grid>
          <div><Lbl>펫 가격 (메소)</Lbl><UInput value={pv} onChange={(val,un)=>{setPv(val);setPu(un)}}/></div>
          <div><Lbl sub="입력시 우선">펫 가격 (원화)</Lbl><Inp value={pkrw} onChange={setPkrw} prefix="₩" suffix="원"/></div>
          <div><Lbl>시간당 추가 메소</Lbl><UInput value={ev} onChange={(val,un)=>{setEv(val);setEu(un)}} units={["만","억","메소"]} du="만"/></div>
          <div><Lbl>하루 사냥 시간</Lbl><Inp value={hrs} onChange={setHrs} suffix="시간"/></div>
        </Grid>
        {(pv||pkrw)&&ev&&(<><Div/>
          <Grid cols={3} gap={10}>
            <RBox label="펫 비용" value={`₩${fmt(pKrw)}`} color={C.red} sub={meso(pMeso)}/>
            <RBox label="일일 추가수익" value={`₩${fmt(epdKrw,0)}`} color={C.green} sub={meso(epd)+"/일"}/>
            <RBox label="월 추가수익" value={`₩${fmt(epdKrw*30,0)}`} color={C.green} sub="30일"/>
          </Grid>
          <div style={{marginTop:10}}>
            <RBox label="⏱ 본전 회수 기간" value={rd>0?`${fmt(rd,1)}일`:"-"} color={rd<30?C.green:rd<90?C.accent:C.red} sub={rd>0?`약 ${fmt(rd/30,1)}개월`:""}/>
          </div>
          <Div/>
          <div style={{background:C.surface,borderRadius:8,padding:12}}>
            <div style={{fontSize:11,fontWeight:700,color:C.textMuted,marginBottom:6}}>📅 기간별 순수익</div>
            {[7,30,90,180].map(d=>{const pr=epdKrw*d-pKrw;return<Row key={d} label={`${d}일 후`} value={pr>=0?`+₩${fmt(pr)}`:`-₩${fmt(Math.abs(pr))}`} color={pr>=0?C.green:C.red}/>})}
          </div>
        </>)}
      </Card>
    </div>
  )
}
