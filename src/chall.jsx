import { useState } from 'react'
import { C } from './common.jsx'

function Section({title,icon,children,color=C.accent}) {
  const [open,setOpen]=useState(true)
  return(
    <div style={{background:C.card,border:`1px solid ${color}44`,borderRadius:12,marginBottom:12,overflow:"hidden"}}>
      <div onClick={()=>setOpen(o=>!o)} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"12px 16px",cursor:"pointer",borderBottom:open?`1px solid ${C.border}`:"none"}}>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <span style={{fontSize:16}}>{icon}</span>
          <span style={{fontSize:13,fontWeight:700,color}}>{title}</span>
        </div>
        <span style={{color:C.textDim,fontSize:12}}>{open?"▲":"▼"}</span>
      </div>
      {open&&<div style={{padding:"14px 16px"}}>{children}</div>}
    </div>
  )
}

const Tip=({children,color=C.accent,icon="💡"})=>(
  <div style={{background:color+"11",border:`1px solid ${color}33`,borderRadius:8,padding:"9px 13px",marginBottom:10,fontSize:12,color,display:"flex",gap:8}}>
    <span style={{flexShrink:0}}>{icon}</span><span>{children}</span>
  </div>
)

function STable({rows,heads}) {
  return(
    <div style={{overflowX:"auto",marginBottom:8}}>
      <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
        {heads&&<thead><tr>{heads.map((h,i)=><th key={i} style={{padding:"6px 10px",background:C.surface,color:C.textMuted,textAlign:"left",borderBottom:`1px solid ${C.border}`,whiteSpace:"nowrap"}}>{h}</th>)}</tr></thead>}
        <tbody>
          {rows.map((row,i)=>(
            <tr key={i} style={{borderBottom:`1px solid ${C.border}`,background:i%2===0?C.bg:"transparent"}}>
              {row.map((cell,j)=><td key={j} style={{padding:"7px 10px",color:j===0?C.accent:C.text,fontWeight:j===0?600:400}}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const Bul=({children,color=C.green})=>(
  <div style={{display:"flex",gap:8,marginBottom:6,fontSize:12,color:C.text}}>
    <span style={{color,flexShrink:0,marginTop:1}}>▸</span><span>{children}</span>
  </div>
)

const StepBadge=({n,color=C.accent})=>(
  <span style={{display:"inline-flex",alignItems:"center",justifyContent:"center",width:22,height:22,borderRadius:"50%",background:color,color:"#0d1117",fontSize:11,fontWeight:800,marginRight:6,flexShrink:0}}>{n}</span>
)

export function ChallGuide() {
  return(
    <div>
      <div style={{background:C.accentBg,border:`1px solid ${C.accent}44`,borderRadius:10,padding:"12px 16px",marginBottom:14,fontSize:13,color:C.accent,fontWeight:600}}>
        🏆 챌린저스 시즌4 종합 공략 | 2026.06.18~09.16 (약 3개월)
      </div>

      <Section title="시즌4 핵심 변경사항" icon="🆕" color={C.cyan}>
        <Tip color={C.cyan} icon="⭐">이번 시즌 최대 변경: 경매장 본섭 통합 + 하이퍼버닝 280까지 1+1 + 솔 야누스 30렙 지원</Tip>
        <STable heads={["항목","내용"]} rows={[
          ["경매장","본섭과 통합 → 본섭 템 구매 가능 (타섭 관세 10% 메포 부과)"],
          ["하이퍼버닝","260까지 1+4 → 이번엔 280까지 버닝 비욘드(1+1) 추가"],
          ["솔 야누스","260렙 달성 후 30레벨 무료 지원 → 사냥 극락"],
          ["시즌 보스","메이린 추가 (노말 270렙, 하드 280렙 입장)"],
          ["챌린저 보상","솔 야누스 20레벨 스킬권 (뉴비 필수 목표)"],
          ["챌섭 패스","일반 몬스터 데미지 +200%, 블루베리 농장 입장권 지급"],
          ["명의당","이번 시즌부터 ID당 → 명의당으로 변경"],
        ]}/>
      </Section>

      <Section title="시작 즉시 할 일 체크리스트 (순서 중요)" icon="✅" color={C.green}>
        <Tip color={C.red} icon="⚠">순서 틀리면 손해! 특히 버닝 비욘드는 반드시 260에서 즉시 지정!</Tip>
        {[
          {n:1,t:"캐릭 생성 시 하이퍼버닝 지정 → 이벤트 [하이퍼 블링크] 클릭 → 200렙 달성",c:C.green},
          {n:2,t:"이벤트 탭 → 아이템버닝 플러스 수령 (무기/방어구 장비)",c:C.green},
          {n:3,t:"의문의 결계 퀘스트 완료",c:C.green},
          {n:4,t:"하이퍼버닝 MAX 보상 전부 수령 후 장착 → 아케인심볼 계속 받아서 끼기",c:C.green},
          {n:5,t:"신입용병지원 미션 보상 수령 → 자석펫 여기서 받음!",c:C.accent},
          {n:6,t:"웰컴패키지 고려 (투명셋+인벤풀+헤쿠성쿠피부+비약 합산 약 1만원)",c:C.blue},
          {n:7,t:"카벨린드 최대한 빨리 잡기 → 유니크 엠블렘/보조무기 지급",c:C.accent},
          {n:"!",t:"260 달성 직후 최우선: 버닝 비욘드 즉시 지정 (261에 지정 시 279에 종료됨!)",c:C.red},
          {n:8,t:"260 달성 후: 제네시스 패스 구매 (보스 잡기 전에 사야 함)",c:C.accent},
          {n:9,t:"챌린저스 패스 구매 (일몹뎀 +200%, 블루베리 농장 입장권 획득)",c:C.accent},
          {n:10,t:"솔 야누스 30레벨 수령 → 사냥 극락 시작",c:C.green},
        ].map(({n,t,c})=>(
          <div key={n} style={{display:"flex",alignItems:"flex-start",marginBottom:8,gap:6}}>
            <StepBadge n={n} color={c}/>
            <span style={{fontSize:12,color:C.text,paddingTop:2}}>{t}</span>
          </div>
        ))}
      </Section>

      <Section title="레벨별 상세 진행 루트" icon="📈" color={C.blue}>
        <STable heads={["구간","방법","핵심 팁"]} rows={[
          ["~30렙","스토리 스킵","30렙 달성 후 하이퍼버닝 지정 가능"],
          ["30→200","하이퍼 블링크","이벤트 UI 버튼 한 번으로 200렙 즉시"],
          ["200→240","황금딸기농장(딸농)","101~259렙 전용 | 코인샵 주 5장 + PC방 주 5장"],
          ["200→210","딸농 2~3판","하이퍼버닝 1+4 효과로 빠르게 통과"],
          ["210→240","일퀘+주간퀘+딸농 병행","에버니움 코인 1000마리=400개→딸농 2장 교환"],
          ["240→250","셀라스 깡사냥","별삼심·끝추심 사냥터 / VIP 부스터 250까지"],
          ["250→255","극성비(극한 성장의 비약)","썸머선물 극성비 이 구간 사용 최적"],
          ["255→260","리멘 몬파 7판(익몬)","세끝 1-4, 2-5 인기 / 1-7·세계의 눈물 하단1 꿀통"],
          ["260→261","⚠ 버닝 비욘드 즉시 지정!","260 달성 즉시 지정! 261에 하면 279 종료"],
          ["260→272","솔 야누스 수령 + 사냥","세르니움→아르크스→오디움 순서로 길뚫"],
          ["272→280","🫐 블루베리 농장 입장권","260~299렙 전용 | 챌린저스 패스에서 획득"],
          ["272→280 상세","약 18~20개면 280 달성","272렙 1판당 약 4~5% 경험치"],
          ["280","하드 메이린 입장 가능","챌린저 달성 필수 관문"],
          ["280→284","야누스 + 깡사냥","메소스·클로킨 등 280구간 사냥터"],
        ]}/>
        <Tip color={C.blue} icon="🗺">딸농(황금딸기) ~259 → 블루베리 농장 260+ | 사냥터: 셀라스→리멘(세끝)→세르니움→아르크스→오디움→클로킨→메소스</Tip>
        <Tip color={C.green} icon="🫐">블루베리 vs 딸농 구분 중요! 황금딸기=101~259 / 블루베리=260~299 / 메카딸기=280~299</Tip>
      </Section>

      <Section title="챌린저 티어 달성 조건 (92,000점)" icon="🏅" color={C.accent}>
        <Tip color={C.accent} icon="🎯">챌린저 달성 보상: 솔 야누스 20레벨 스킬권 — 뉴비 최우선 목표</Tip>
        <STable heads={["루트","레벨","필요 보스","점수"]} rows={[
          ["최속 루트","284렙","검밑솔 + 노세 + 이칼 + 이적자 + 하드 메이린","92,000+"],
          ["사냥 루트","285렙","노세 + 이칼 + (이대 or 하세) + 하드 메이린","92,000+"],
          ["만렙 루트","290렙","노세만 깨도 레벨 점수로 챌린저 가능","92,000+"],
        ]}/>
        <STable heads={["티어","점수 기준","주요 달성 조건"]} rows={[
          ["에메랄드","~10,000점","기본 미션만"],
          ["사파이어(신규)","~20,000점","일퀘+보스 기본"],
          ["다이아몬드","~40,000점","하드 보스 진입"],
          ["마스터","~65,000점","검밑솔+노말메이린"],
          ["챌린저","92,000점~","하드 메이린 필수"],
        ]}/>
      </Section>

      <Section title="보스 진행 순서" icon="⚔️" color={C.red}>
        <Tip color={C.blue} icon="📌">연습모드 활용: 노말 스데미 이하 패턴 먼저 익히기</Tip>
        <STable heads={["순서","보스","권장 레벨","비고"]} rows={[
          ["1","자쿰·4카루타·매그너스·파풀라투스","200~","노말, 1인격 연습"],
          ["2","노말 스우·데미안","235~","아이템버닝 퀘스트 병행"],
          ["3","노말 루시드·윌","250~","하드 보스 입문"],
          ["4","노말 더스크·듄켈","260~","6차전직 후 진입"],
          ["5","이지 세렌","265~","그란디스 진입"],
          ["6","검은마법사 하드 밑 솔플","270~","챌린저 핵심 점수"],
          ["7","노말 세렌·이지 칼로스","275~","마스터→챌린저 분기"],
          ["8","이지 대적자 or 하드 세렌","278~","직업 상성 선택"],
          ["9","노말 메이린","270+","챌린저스 전용 시즌 보스"],
          ["10","하드 메이린 (필수)","280","챌린저 달성 필수 조건"],
        ]}/>
      </Section>

      <Section title="장비 세팅 우선순위" icon="🛡️" color={C.purple}>
        <Tip color={C.red} icon="⚠">경매장 통합으로 본섭 수요 폭증 → 초반에 살수록 유리</Tip>
        <div style={{marginBottom:10}}>
          <div style={{fontSize:12,fontWeight:700,color:C.purple,marginBottom:6}}>무보엠</div>
          <Bul color={C.accent}>무기: 제네시스 패스 → 도전자 무기 쓰다가 해방 후 제네무기. 패스 플러스 큐브로 5줄 가능</Bul>
          <Bul color={C.red}>보조무기: 무조건 사먹어라. 5줄 기대값 500억+ → 직작 불가</Bul>
          <Bul color={C.red}>엠블렘: 미트라 사먹어라. 기본 엠블렘 유니크 공9%만 쓰고 대기</Bul>
        </div>
        <div style={{marginBottom:10}}>
          <div style={{fontSize:12,fontWeight:700,color:C.purple,marginBottom:6}}>방어구 & 악세</div>
          <Bul>아이템버닝 22성 → 9월까지 별도 방어구 불필요</Bul>
          <Bul color={C.accent}>악세 목표: 18성 + 100급추옵 + 유니크 15~18% + 에디 에픽 2줄</Bul>
        </div>
        <div>
          <div style={{fontSize:12,fontWeight:700,color:C.purple,marginBottom:6}}>반지 세팅</div>
          <Bul color={C.green}>이벤링 4개 기본 지급 (하버MAX 2개 + 신입용병 1개 + 출석 1개)</Bul>
          <Bul color={C.accent}>코인샵에서 레전잠 최대 3개 구매 → 4개 모두 레전드리</Bul>
          <Bul>1개 주스탯 27%+ 스펙링 / 나머지 3개 드메용</Bul>
        </div>
      </Section>

      <Section title="코인샵 구매 우선순위" icon="🪙" color={C.cyan}>
        <Tip color={C.cyan} icon="💰">코인 주 3,000개 수급 | 총 8주 최대 24,000개 | 아껴 써야 함</Tip>
        <STable heads={["순위","아이템","이유"]} rows={[
          ["🥇 1순위","이벤링 레전잠 (최대 3개)","레전드리 이벤링 4개 필수"],
          ["🥇 1순위","이벤링 명장 큐브 100개","이벤링 옵션 세팅"],
          ["🥈 2순위","황금딸기농장 입장권 주 5장","유니온 캐릭 200렙 육성"],
          ["🥈 2순위","프리미엄 펫장비 스크롤 10장","공격력 40+ 확보"],
          ["🥉 3순위","카르마 명장의 큐브","해방무기 잠재 세팅"],
          ["🥉 3순위","카르마 수상한 에디셔널 큐브","에디 옵션 세팅"],
          ["❌ 비추","17성 스타포스 주문서","가격 대비 효율 나쁨"],
        ]}/>
      </Section>

      <Section title="직업 추천" icon="👤" color={C.blue}>
        <STable heads={["추천","직업","이유"]} rows={[
          ["★★★","보마(바운드라 마스터)","유챔 직업, 운용 쉽고 딜 좋음"],
          ["★★★","렌","사냥 최강급, 리멘에서 260런 빠름"],
          ["★★★","썬콜(선더브레이커)","안정적인 유챔 딜러"],
          ["★★☆","레테 (신직업)","소환수형 마법사, 성능 미검증"],
          ["주의","제로","하이퍼버닝 패널티 있음"],
        ]}/>
      </Section>

      <Section title="경험치 도핑 & 주간 루틴" icon="⚗️" color={C.green}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
          <div style={{background:C.bg,borderRadius:8,padding:12}}>
            <div style={{fontSize:12,fontWeight:700,color:C.accent,marginBottom:8}}>경험치 도핑</div>
            <Bul>홀리심볼 30렙 +35% (필수)</Bul>
            <Bul>정령의 펜던트 (준필수)</Bul>
            <Bul color={C.accent}>MVP 경험치 BM + PC방 훈장</Bul>
            <Bul>VIP부스터: 셀라스 구간 사용</Bul>
            <Bul>극성비: 250~255 구간</Bul>
            <Bul color={C.blue}>🫐 블루베리: 272~280 (18~20개)</Bul>
          </div>
          <div style={{background:C.bg,borderRadius:8,padding:12}}>
            <div style={{fontSize:12,fontWeight:700,color:C.accent,marginBottom:8}}>주간 루틴</div>
            <Bul>의문의 결계 제어봉 매일 3개</Bul>
            <Bul>출석 이벤트 자동 체크</Bul>
            <Bul>코인샵 딸농 5장 구매</Bul>
            <Bul>PC방 딸농 추가 5장</Bul>
            <Bul>주간 보스 풀클리어</Bul>
            <Bul color={C.green}>메이린 주 1회 (ID당)</Bul>
          </div>
        </div>
      </Section>

      <Section title="리프 준비" icon="🌊" color={C.blue}>
        <Tip color={C.blue} icon="📌">최초 선택 월드로만 이동 가능! 신중하게 결정 (에오스·핼리오스 제외)</Tip>
        <Bul>리프 가능 캐릭터: 최대 5개</Bul>
        <Bul color={C.accent}>도시섭 권장: 스카니아·루나·엘리시움·크로아</Bul>
        <Bul>종료 리프 기간: 2026년 9월 17일 ~ 9월 30일</Bul>
        <Bul color={C.green}>챌섭 메소/아이템 → 챌섭 리프 탭에서 실질 가치 확인</Bul>
      </Section>
    </div>
  )
}
