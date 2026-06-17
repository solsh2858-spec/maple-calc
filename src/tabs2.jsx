import { useState, useEffect, useCallback } from 'react'
import { C,useLS,fmt,meso,parseMeso,Lbl,UInput,Inp,RBox,Card,Div,Row,Grid,Info } from './common.jsx'

// ── 스타포스 ───────────────────────────────────────
const SF={
  0:[1,0,0,0],1:[1,0,0,0],2:[1,0,0,0],3:[1,0,0,0],4:[1,0,0,0],
  5:[0.9,0.1,0,0],6:[0.9,0.1,0,0],7:[0.9,0.1,0,0],8:[0.9,0.1,0,0],9:[0.9,0.1,0,0],
  10:[0.45,0.55,0,0],11:[0.45,0.55,0,0],12:[0.45,0.55,0,0],13:[0.35,0.65,0,0],14:[0.30,0.70,0,0],
  15:[0.30,0,0.679,0.021],16:[0.30,0,0.679,0.021],17:[0.30,0,0.679,0.021],
  18:[0.30,0,0.672,0.028],19:[0.30,0,0.672,0.028],
  20:[0.30,0,0.63,0.07],21:[0.30,0,0.63,0.07],
  22:[0.03,0,0.776,0.194],23:[0.02,0,0.686,0.294],24:[0.01,0,0.594,0.396],
}
const sCost=(lv,star)=>{const b=lv>=160?3000:lv>=140?1500:lv>=120?800:400;return b*Math.pow(1.15,star)*10000}

export function Starforce({settings}) {
  const [lv,setLv]=useState("200"); const [fr,setFr]=useState("15"); const [to,setTo]=useState("22")
  const [disc,setDisc]=useState("0"); const [res,setRes]=useState(null)
  const f=Number(fr),t=Number(to),l=Number(lv),d=1-Number(disc)/100
  const simulate=useCallback(()=>{
    if(f>=t||f<0||t>25||l<=0)return null
    let tc=0,td=0
    for(let i=0;i<5000;i++){
      let cur=f,cost=0,dest=0,fail=0
      while(cur<t){
        const sf=SF[cur]||[0.3,0,0.679,0.021]
        cost+=sCost(l,cur)*d
        const r=Math.random()
        if(r<sf[0]){cur++;fail=0}
        else if(r<sf[0]+sf[1]){fail++;if(fail>=2){cur=Math.max(cur-1,0);fail=0}}
        else if(r<sf[0]+sf[1]+sf[2]){cur=Math.max(cur-1,0);fail=0}
        else{dest++;cur=Math.max(cur-2,0);fail=0;cost+=sCost(l,cur)*d}
        if(cost>1e15)break
      }
      tc+=cost;td+=dest
    }
    return{avg:tc/5000,dest:td/5000}
  },[f,t,l,d])
  useEffect(()=>{if(f<t&&f>=0&&t<=25&&l>0)setRes(simulate())},[f,t,l,d,simulate])
  const avgKrw=res?(res.avg/1e8)*Number(settings.mesoPerHundredMil||0):0
  return(
    <div>
      <Card title="스타포스 비용 계산기" icon="⭐" accent col={C.cyan}>
        <Info color={C.cyan}>시뮬레이션 5,000회 평균값 — 운에 따라 실제 차이 있음</Info>
        <Grid>
          <div><Lbl>장비 레벨</Lbl><Inp value={lv} onChange={setLv} suffix="레벨"/></div>
          <div><Lbl>이벤트 할인</Lbl><Inp value={disc} onChange={setDisc} suffix="%"/></div>
          <div><Lbl>시작 성수</Lbl><Inp value={fr} onChange={setFr} suffix="성"/></div>
          <div><Lbl>목표 성수</Lbl><Inp value={to} onChange={setTo} suffix="성"/></div>
        </Grid>
        {res&&(<><Div/>
          <Grid cols={3} gap={10}>
            <RBox label="평균 비용" value={meso(res.avg)} color={C.cyan}/>
            <RBox label="평균 비용 원화" value={`₩${fmt(avgKrw)}`} color={C.red}/>
            <RBox label="평균 파괴횟수" value={`${fmt(res.dest,2)}회`} color={res.dest>0.5?C.red:C.green}/>
          </Grid>
          <Div/><div style={{background:C.surface,borderRadius:8,padding:12}}>
            <div style={{fontSize:11,fontWeight:700,color:C.textMuted,marginBottom:6}}>📊 운별 비용 (참고)</div>
            <Row label="운 좋음 (×0.5)" value={meso(res.avg*0.5)} color={C.green}/>
            <Row label="평균" value={meso(res.avg)} color={C.accent}/>
            <Row label="운 나쁨 (×2.0)" value={meso(res.avg*2)} color={C.red}/>
          </div>
        </>)}
      </Card>
    </div>
  )
}

// ── 보스 수익 ──────────────────────────────────────
const BOSSES=[
  {n:"이지 시그너스",w:9250000},{n:"노말 히어로즈",w:18000000},{n:"이지 파풀라투스",w:23000000},
  {n:"이지 매그너스",w:45000000},{n:"하드 파풀라투스",w:90000000},{n:"노말 시그너스",w:70000000},
  {n:"이지 루시드",w:120000000},{n:"노말 매그너스",w:160000000},{n:"노말 루시드",w:230000000},
  {n:"하드 루시드",w:350000000},{n:"이지 윌",w:230000000},{n:"노말 윌",w:380000000},
  {n:"하드 윌",w:500000000},{n:"노말 더스크",w:380000000},{n:"카오스 더스크",w:700000000},
  {n:"이지 진힐라",w:250000000},{n:"노말 진힐라",w:400000000},{n:"하드 진힐라",w:600000000},
  {n:"이지 데미안",w:450000000},{n:"노말 데미안",w:700000000},{n:"하드 데미안",w:1200000000},
  {n:"이지 검은마법사",w:700000000},{n:"노말 검은마법사",w:1200000000},{n:"하드 검은마법사",w:2000000000},
  {n:"이지 세렌",w:900000000},{n:"노말 세렌",w:1500000000},{n:"하드 세렌",w:2500000000},
  {n:"이지 칼로스",w:1200000000},{n:"노말 칼로스",w:2000000000},{n:"카오스 칼로스",w:3500000000},
  {n:"이지 카링",w:1500000000},{n:"노말 카링",w:2500000000},{n:"하드 카링",w:4000000000},
]
export function Boss({settings}) {
  const [sel,setSel]=useLS("maple_boss",{})
  const [time,setTime]=useState({})
  const tog=(n)=>setSel(p=>({...p,[n]:!p[n]}))
  const totalW=BOSSES.filter(b=>sel[b.n]).reduce((s,b)=>s+b.w,0)
  const totalKrw=(totalW/1e8)*Number(settings.mesoPerHundredMil||0)
  const totalMin=Object.entries(time).filter(([n])=>sel[n]).reduce((s,[,t])=>s+Number(t||0),0)
  const hrKrw=totalMin>0?(totalKrw/(totalMin/60)):0
  return(
    <div>
      <Card title="보스 주간 수익 계산기" icon="👾">
        <Info color={C.blue}>보스 선택 → 주간 메소 수익 합산 | 분 입력 시 시급 계산</Info>
        <div style={{maxHeight:300,overflowY:"auto",border:`1px solid ${C.border}`,borderRadius:8,padding:4}}>
          {BOSSES.map(b=>(
            <div key={b.n} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"5px 10px",borderRadius:6,background:sel[b.n]?C.greenBg:"transparent",cursor:"pointer"}} onClick={()=>tog(b.n)}>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <span style={{fontSize:13}}>{sel[b.n]?"✅":"⬜"}</span>
                <span style={{fontSize:12,color:sel[b.n]?C.text:C.textMuted}}>{b.n}</span>
              </div>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <span style={{fontSize:11,color:C.green,fontFamily:"monospace"}}>{meso(b.w)}</span>
                {sel[b.n]&&<input type="number" value={time[b.n]||""} onChange={e=>{e.stopPropagation();setTime(p=>({...p,[b.n]:e.target.value}))}} onClick={e=>e.stopPropagation()} placeholder="분"
                  style={{width:44,background:C.bg,border:`1px solid ${C.border}`,borderRadius:4,color:C.text,padding:"2px 5px",fontSize:11,outline:"none"}}/>}
              </div>
            </div>
          ))}
        </div>
        {totalW>0&&(<><Div/>
          <Grid cols={3} gap={10}>
            <RBox label="주간 메소" value={meso(totalW)} color={C.green}/>
            <RBox label="주간 원화" value={`₩${fmt(totalKrw)}`} color={C.green}/>
            <RBox label="월간 원화(×4)" value={`₩${fmt(totalKrw*4)}`} color={C.accent}/>
          </Grid>
          {totalMin>0&&<div style={{marginTop:10}}><RBox label="⏱ 시급" value={`₩${fmt(hrKrw)}/h`} color={C.cyan} sub={`주 ${fmt(totalMin)}분 기준`}/></div>}
        </>)}
      </Card>
    </div>
  )
}

// ── 심볼 ───────────────────────────────────────────
const ARCANE_SYM=["소멸의 여로","츄츄 아일랜드","레헬른","아르카나","모라스","에스페라"]
const SACRED_SYM=["세르니움","아르크스","오디움","강의 마을","호텔 아르크스","클로킨","메소스"]
const ARCANE_REQ=[0,12,15,20,27,36,47,60,75,92,111,132,155,180,207,236,267,300,335,372]
const SACRED_REQ=[0,20,30,45,60,80,100,125,150,180,210]

export function Symbol({settings}) {
  const [type,setType]=useState("arcane")
  const [cur,setCur]=useState("1"); const [curP,setCurP]=useState("0")
  const [tgt,setTgt]=useState("20"); const [daily,setDaily]=useState("25")
  const [pc,setPc]=useState("100000")
  const req=type==="arcane"?ARCANE_REQ:SACRED_REQ
  const maxLv=type==="arcane"?20:11
  const syms=type==="arcane"?ARCANE_SYM:SACRED_SYM
  const [sym,setSym]=useState(ARCANE_SYM[0])
  const c=Math.min(Number(cur),maxLv-1),t2=Math.min(Number(tgt),maxLv),cp=Number(curP),dp=Number(daily)
  const need=Math.max(0,req.slice(c,t2).reduce((s,v)=>s+v,0)-cp)
  const days=dp>0?Math.ceil(need/dp):0
  const mesoNeed=need*Number(pc)
  const mesoKrw=(mesoNeed/1e8)*Number(settings.mesoPerHundredMil||0)
  const switchType=(tp)=>{setType(tp);setSym(tp==="arcane"?ARCANE_SYM[0]:SACRED_SYM[0]);setTgt(tp==="arcane"?"20":"11")}
  return(
    <div>
      <Card title="심볼 성장 계산기" icon="🔮">
        <div style={{display:"flex",gap:8,marginBottom:12}}>
          {["arcane","sacred"].map(tp=>(
            <button key={tp} onClick={()=>switchType(tp)}
              style={{padding:"5px 14px",borderRadius:20,border:`1px solid ${type===tp?C.purple:C.border}`,background:type===tp?C.purpleBg:"transparent",color:type===tp?C.purple:C.textMuted,fontSize:12,cursor:"pointer"}}>
              {tp==="arcane"?"아케인":"사크레드"}
            </button>
          ))}
        </div>
        <div style={{marginBottom:12}}>
          <Lbl>심볼 선택</Lbl>
          <select value={sym} onChange={e=>setSym(e.target.value)} style={{width:"100%",background:C.bg,border:`1px solid ${C.border}`,borderRadius:8,color:C.text,padding:"9px 10px",fontSize:14,outline:"none"}}>
            {syms.map(s=><option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <Grid>
          <div><Lbl>현재 레벨</Lbl><Inp value={cur} onChange={setCur} suffix={`/ ${maxLv}`}/></div>
          <div><Lbl>보유 조각</Lbl><Inp value={curP} onChange={setCurP} suffix="개"/></div>
          <div><Lbl>목표 레벨</Lbl><Inp value={tgt} onChange={setTgt} suffix={`/ ${maxLv}`}/></div>
          <div><Lbl>일일 획득 조각</Lbl><Inp value={daily} onChange={setDaily} suffix="개/일"/></div>
        </Grid>
        <div style={{marginTop:10}}><Lbl>조각 1개 경매장 가격</Lbl><Inp value={pc} onChange={setPc} suffix="메소"/></div>
        {cur&&tgt&&(<><Div/>
          <Grid cols={3} gap={10}>
            <RBox label="필요 조각" value={`${fmt(need)}개`} color={C.purple}/>
            <RBox label="소요 일수" value={days>0?`${fmt(days)}일`:"-"} color={C.blue} sub={days>0?`약 ${fmt(days/30,1)}개월`:""}/>
            <RBox label="메소 구매 비용" value={meso(mesoNeed)} color={C.red} sub={`₩${fmt(mesoKrw)}`}/>
          </Grid>
        </>)}
      </Card>
    </div>
  )
}

// ── 챌섭 리프 ──────────────────────────────────────
export function Leap({settings}) {
  const [mv,setMv]=useState(""); const [mu,setMu]=useState("억")
  const [items,setItems]=useState([{name:"",val:"",unit:"억"}])
  const challM=parseMeso(mv,mu)
  const challKrw=(challM/1e8)*Number(settings.challMesoRate||settings.mesoPerHundredMil||0)
  const totalIM=items.reduce((s,it)=>s+parseMeso(it.val,it.unit),0)
  const tr=Number(settings.tariffRate)/100||0.1
  const mpm=settings.mepoToMeso?1/Number(settings.mepoToMeso):0
  const tMp=totalIM>0?Math.max(10,Math.ceil(totalIM*tr*mpm)):0
  const tKrw=tMp*Number(settings.mepoToKrw||0)
  const iKrw=(totalIM/1e8)*Number(settings.mesoPerHundredMil||0)
  const total=challKrw+iKrw-tKrw
  const addItem=()=>setItems(p=>[...p,{name:"",val:"",unit:"억"}])
  const upd=(i,k,v)=>setItems(p=>p.map((it,idx)=>idx===i?{...it,[k]:v}:it))
  return(
    <div>
      <Card title="챌섭 리프 가치 계산기" icon="🌊">
        <Info color={C.blue}>챌섭→본섭 리프 시 실질 가치 (아이템 관세 차감)</Info>
        <div style={{marginBottom:12}}><Lbl>챌섭 보유 메소</Lbl><UInput value={mv} onChange={(val,un)=>{setMv(val);setMu(un)}}/></div>
        <Lbl>보유 아이템 (경매장 메소 가치)</Lbl>
        {items.map((it,i)=>(
          <div key={i} style={{display:"flex",gap:8,marginBottom:6,alignItems:"center"}}>
            <input value={it.name} onChange={e=>upd(i,"name",e.target.value)} placeholder="아이템명"
              style={{background:C.bg,border:`1px solid ${C.border}`,borderRadius:8,color:C.text,padding:"8px 10px",fontSize:13,outline:"none",width:110}}/>
            <div style={{flex:1}}><UInput value={it.val} onChange={(val,un)=>{upd(i,"val",val);upd(i,"unit",un)}}/></div>
            {items.length>1&&<button onClick={()=>setItems(p=>p.filter((_,idx)=>idx!==i))} style={{background:C.redBg,border:`1px solid ${C.red}44`,color:C.red,borderRadius:6,padding:"6px 10px",cursor:"pointer",fontSize:12}}>✕</button>}
          </div>
        ))}
        <button onClick={addItem} style={{marginTop:4,padding:"5px 12px",background:C.accentBg,border:`1px dashed ${C.accent}66`,color:C.accent,borderRadius:8,cursor:"pointer",fontSize:12}}>+ 아이템 추가</button>
        {(mv||totalIM>0)&&(<><Div/>
          <Grid gap={10}>
            <RBox label="챌섭 메소 원화" value={`₩${fmt(challKrw)}`} color={C.blue} sub={meso(challM)}/>
            <RBox label="아이템 가치" value={`₩${fmt(iKrw)}`} color={C.blue} sub={meso(totalIM)}/>
            <RBox label="관세" value={`${fmt(tMp)}메포=₩${fmt(tKrw)}`} color={C.red}/>
            <RBox label="💎 실질 리프 가치" value={`₩${fmt(total)}`} color={C.green} sub="관세 차감 후"/>
          </Grid>
        </>)}
      </Card>
    </div>
  )
}

// ── 장비 효율 ──────────────────────────────────────
const EI={name:"",price:"",pu:"억",stat:"",atk:"",boss:"",ied:""}
export function Equip({settings}) {
  const [items,setItems]=useLS("maple_equip",[{...EI,name:"아이템 1"},{...EI,name:"아이템 2"}])
  const upd=(i,k,v)=>setItems(p=>p.map((it,idx)=>idx===i?{...it,[k]:v}:it))
  const add=()=>setItems(p=>[...p,{...EI,name:`아이템 ${p.length+1}`}])
  const del=(i)=>setItems(p=>p.filter((_,idx)=>idx!==i))
  const proc=items.map(it=>{
    const pm=parseMeso(it.price,it.pu||"억")
    const pk=(pm/1e8)*Number(settings.mesoPerHundredMil||0)
    const st=Number(it.stat)||0,at=Number(it.atk)||0
    const tot=st+at*4
    const mps=tot>0&&pm>0?pm/tot:0
    const kps=tot>0&&pk>0?pk/tot:0
    return{...it,pm,pk,tot,mps,kps}
  })
  const ranked=[...proc].filter(x=>x.mps>0).sort((a,b)=>a.mps-b.mps)
  return(
    <div>
      <Card title="장비 효율 비교표" icon="📊">
        <Info color={C.blue}>공/마 1 = 주스탯 4 환산 | 메소당 스탯 낮을수록 가성비 좋음</Info>
        {items.map((it,i)=>{
          const p=proc[i]; const rk=ranked.findIndex(r=>r.name===it.name&&r.pm===p.pm)
          return(
            <div key={i} style={{background:C.bg,border:`1px solid ${rk===0?C.green:rk===1?C.accent:C.border}`,borderRadius:10,padding:14,marginBottom:10}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
                <div style={{display:"flex",gap:6}}>
                  {rk===0&&<span style={{display:"inline-block",padding:"1px 7px",borderRadius:20,fontSize:10,fontWeight:600,background:C.green+"22",color:C.green,border:`1px solid ${C.green}44`}}>🏆 1위</span>}
                  {rk===1&&<span style={{display:"inline-block",padding:"1px 7px",borderRadius:20,fontSize:10,fontWeight:600,background:C.accent+"22",color:C.accent,border:`1px solid ${C.accent}44`}}>🥈 2위</span>}
                  {rk===2&&<span style={{display:"inline-block",padding:"1px 7px",borderRadius:20,fontSize:10,fontWeight:600,background:C.blue+"22",color:C.blue,border:`1px solid ${C.blue}44`}}>🥉 3위</span>}
                </div>
                <button onClick={()=>del(i)} style={{background:C.redBg,border:`1px solid ${C.red}44`,color:C.red,borderRadius:6,padding:"2px 8px",cursor:"pointer",fontSize:11}}>삭제</button>
              </div>
              <Grid cols={3} gap={8}>
                <div><Lbl>아이템명</Lbl><Inp value={it.name} onChange={v=>upd(i,"name",v)} type="text" ph="아이템명"/></div>
                <div><Lbl>가격</Lbl><UInput value={it.price} onChange={(v,u)=>{upd(i,"price",v);upd(i,"pu",u)}} du={it.pu||"억"}/></div>
                <div><Lbl>주스탯</Lbl><Inp value={it.stat} onChange={v=>upd(i,"stat",v)} suffix="스탯"/></div>
                <div><Lbl>공/마력</Lbl><Inp value={it.atk} onChange={v=>upd(i,"atk",v)} suffix="공마"/></div>
                <div><Lbl>보스딜%</Lbl><Inp value={it.boss} onChange={v=>upd(i,"boss",v)} suffix="%"/></div>
                <div><Lbl>방무%</Lbl><Inp value={it.ied} onChange={v=>upd(i,"ied",v)} suffix="%"/></div>
              </Grid>
              {it.price&&(it.stat||it.atk)&&(
                <Grid cols={3} gap={8} style={{marginTop:10}}>
                  <RBox label="환산 총스탯" value={fmt(p.tot)} color={C.blue} sub="공마×4+스탯"/>
                  <RBox label="메소당 스탯" value={p.mps>0?`${fmt(p.mps,0)}메소`:"-"} color={C.accent}/>
                  <RBox label="원화당 스탯" value={p.kps>0?`₩${fmt(p.kps,0)}`:"-"} color={C.purple}/>
                </Grid>
              )}
            </div>
          )
        })}
        <button onClick={add} style={{width:"100%",padding:"10px",background:C.accentBg,border:`1px dashed ${C.accent}66`,color:C.accent,borderRadius:8,cursor:"pointer",fontSize:13,fontWeight:600}}>+ 아이템 추가</button>
        {ranked.length>=2&&(<><Div/><div style={{background:C.surface,borderRadius:8,padding:12}}>
          <div style={{fontSize:11,fontWeight:700,color:C.textMuted,marginBottom:6}}>📊 효율 랭킹</div>
          {ranked.map((it,i)=>(
            <div key={it.name+i} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:i<ranked.length-1?`1px solid ${C.border}`:"none"}}>
              <span style={{fontSize:12,color:C.text}}>{i+1}위 {it.name}</span>
              <div>
                <span style={{fontSize:12,fontWeight:700,color:i===0?C.green:C.text,fontFamily:"monospace"}}>{fmt(it.mps,0)}메소/스탯</span>
                {Number(it.boss)>0&&<span style={{fontSize:10,color:C.purple,marginLeft:6}}>보딜+{it.boss}%</span>}
                {Number(it.ied)>0&&<span style={{fontSize:10,color:C.blue,marginLeft:4}}>방무+{it.ied}%</span>}
              </div>
            </div>
          ))}
        </div></>)}
      </Card>
    </div>
  )
}
