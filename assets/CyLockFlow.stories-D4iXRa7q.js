import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{F as n,It as r,P as i,w as a}from"./iframe-DJWm_V9f.js";import{c as o,n as s,r as c,t as l,u}from"./Text-C9EFN7nF.js";import{n as d,t as f}from"./Button-BeRlX-Vh.js";import{t as p}from"./Button-DGC2CFk4.js";import{n as m,t as h}from"./CyLockCardAttempts-Dj_RzKOb.js";import{t as g}from"./CyLockCardAttempts-DOXt0xky.js";import{n as _,t as v}from"./CyLockCardIdentity-D8TDkLOn.js";import{n as y,r as b,t as x}from"./CyLockCardRow-DYMvIigp.js";import{n as S,t as C}from"./CyLockIllustration-DkktXiFd.js";import{a as w}from"./useCyLockCountdown-eGCyzOUn.js";import{n as T,t as E}from"./CyLockWaitReadout-Beb_3_09.js";import{n as D,t as O}from"./CyLockWaitProgress-CqCjIFFQ.js";import{n as k,t as A}from"./CyLockPinCore-CgAgnAwD.js";function j(){return(j=e((()=>{S()})))()}function M(){return(M=e((()=>{T()})))()}function N(){return(N=e((()=>{D(),w()})))()}function P(){return(P=e((()=>{y(),b()})))()}function F(){return(F=e((()=>{_()})))()}function I(){return(I=e((()=>{k()})))()}var L,R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{L=t(r()),n(),u(),l(),p(),j(),M(),N(),P(),F(),I(),g(),R=a(),z={title:`Components/CyLock/Flow Example`,parameters:{layout:`fullscreen`,design:{type:`figma`,url:`https://www.figma.com/design/7mnDEkJxliYQyZPZDOIWXc/N45-Design-System?node-id=884-15345`},docs:{description:{component:"How the CyLock parts combine into one journey, from a locked wallet to an unlocked one. Use it as a reference when building those screens.\n\n```tsx\n<CyLockWaitReadout startedAt={lockedAt} readyAt={nextAttemptAt} onReady={showPin} />\n```"}}}},B=({title:e,children:t})=>R.jsxs(i,{style:{width:375,gap:16},children:[R.jsx(s,{variant:`captionMedium`,color:o.text.tertiary,children:e}),t]}),V=({title:e,body:t})=>R.jsxs(i,{style:{gap:6},children:[R.jsx(s,{variant:`headingLgBold`,color:o.text.primary,children:e}),R.jsx(s,{variant:`bodySmRegular`,color:o.text.secondary,children:t})]}),H=(e,t)=>{let[n]=L.useState(()=>({start:Date.now()+e,end:Date.now()+t}));return n},U={render:()=>{let e=H(-36e5,108e5);return R.jsxs(i,{style:{flexDirection:`row`,columnGap:64,rowGap:72,padding:48,flexWrap:`wrap`},children:[R.jsxs(B,{title:`1  Wallet locked`,children:[R.jsx(i,{style:{alignItems:`center`},children:R.jsx(C,{state:`locked`,width:375})}),R.jsx(V,{title:`Main Wallet is locked`,body:`3 wrong PINs on Card 2. Your funds are safe. You can try again after the security wait.`}),R.jsx(E,{startedAt:e.start,readyAt:e.end}),R.jsx(x,{cardNumber:2,attemptsLeft:0})]}),R.jsxs(B,{title:`2  Lock details`,children:[R.jsx(i,{style:{alignItems:`center`},children:R.jsx(C,{state:`waiting`,width:375})}),R.jsx(v,{cardNumber:2}),R.jsx(O,{startedAt:e.start,readyAt:e.end}),R.jsx(s,{variant:`captionRegular`,color:o.text.tertiary,children:`Keep the app open and your phone charging. Progress is saved as it goes.`})]}),R.jsxs(B,{title:`3  Try PIN`,children:[R.jsx(i,{style:{alignItems:`center`},children:R.jsx(C,{state:`ready`,width:375})}),R.jsx(A,{state:`withNotice`,notice:`Card 2 has 1 attempt left. A wrong PIN on Card 2 will lock Main Wallet.`}),R.jsx(h,{cards:[{attempts:3},{attempts:1,highlight:!0},{attempts:3},{attempts:3}]})]}),R.jsxs(B,{title:`4  Unlocked`,children:[R.jsx(i,{style:{alignItems:`center`},children:R.jsx(C,{state:`unlocked`,width:375})}),R.jsx(V,{title:`Main Wallet is unlocked`,body:`Card 2 accepted your PIN. All four cards are ready to use again.`}),R.jsx(E,{stage:`ready`,label:`Security wait`,time:`Done`,detail:`Your PIN attempts are reset`}),R.jsx(x,{cardNumber:2,attemptsLeft:3,locked:!1,supportingCopy:`Card 2 unlocked Main Wallet`}),R.jsx(f,{label:`Go to wallet`,fullWidth:!0})]})]})}},W={render:()=>{let[e,t]=L.useState(`locked`),[n,r]=L.useState(()=>({start:Date.now(),end:Date.now()+1e4})),[a,o]=L.useState(!1),[s,c]=L.useState(2),[l,u]=L.useState(``),d=()=>{t(`locked`),o(!1),c(2),u(``),r({start:Date.now(),end:Date.now()+1e4})};return R.jsxs(i,{style:{padding:48},children:[e===`locked`&&R.jsxs(B,{title:`Wallet locked`,children:[R.jsx(i,{style:{alignItems:`center`},children:R.jsx(C,{state:a?`ready`:`waiting`,width:375})}),R.jsx(V,{title:`Main Wallet is locked`,body:`Try again with Card 2 after the security wait.`}),R.jsx(E,{startedAt:n.start,readyAt:n.end,onReady:()=>o(!0)}),R.jsx(x,{cardNumber:2,attemptsLeft:s}),R.jsx(f,{label:`Try PIN`,fullWidth:!0,disabled:!a,onPress:()=>t(`pin`)})]}),e===`pin`&&R.jsxs(B,{title:`Try PIN`,children:[R.jsx(A,{state:s<3?`withNotice`:`default`,notice:`Card 2 has ${s} attempt${s===1?``:`s`} left. A wrong PIN on Card 2 will lock Main Wallet.`,maxLength:4,pin:l,onChangePin:u,autoFocus:!0,onComplete:e=>{e===`1234`?t(`unlocked`):(c(e=>Math.max(0,e-1)),u(``),s-1<=0&&d())}}),R.jsx(h,{cards:[{attempts:3},{attempts:s,highlight:!0},{attempts:3},{attempts:3}]})]}),e===`unlocked`&&R.jsxs(B,{title:`Unlocked`,children:[R.jsx(i,{style:{alignItems:`center`},children:R.jsx(C,{state:`unlocked`,width:375})}),R.jsx(V,{title:`Main Wallet is unlocked`,body:`Card 2 accepted your PIN.`}),R.jsx(f,{label:`Start again`,type:`secondary`,fullWidth:!0,onPress:d})]})]})}},G=[`Journey`,`Interactive`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => {
    const longWait = useWait(-3600000, 3 * 3600000);
    return (
      <View style={{ flexDirection: 'row', columnGap: 64, rowGap: 72, padding: 48, flexWrap: 'wrap' }}>
        <Screen title="1  Wallet locked">
          <View style={{ alignItems: 'center' }}><CyLockIllustration state="locked" width={375} /></View>
          <Heading title="Main Wallet is locked" body="3 wrong PINs on Card 2. Your funds are safe. You can try again after the security wait." />
          <CyLockWaitReadout startedAt={longWait.start} readyAt={longWait.end} />
          <CyLockCardRow cardNumber={2} attemptsLeft={0} />
        </Screen>
        <Screen title="2  Lock details">
          <View style={{ alignItems: 'center' }}><CyLockIllustration state="waiting" width={375} /></View>
          <CyLockCardIdentity cardNumber={2} />
          <CyLockWaitProgress startedAt={longWait.start} readyAt={longWait.end} />
          <Text variant="captionRegular" color={colors.text.tertiary}>Keep the app open and your phone charging. Progress is saved as it goes.</Text>
        </Screen>
        <Screen title="3  Try PIN">
          <View style={{ alignItems: 'center' }}><CyLockIllustration state="ready" width={375} /></View>
          <CyLockPinCore state="withNotice" notice="Card 2 has 1 attempt left. A wrong PIN on Card 2 will lock Main Wallet." />
          <CyLockCardAttempts cards={[{ attempts: 3 }, { attempts: 1, highlight: true }, { attempts: 3 }, { attempts: 3 }]} />
        </Screen>
        <Screen title="4  Unlocked">
          <View style={{ alignItems: 'center' }}><CyLockIllustration state="unlocked" width={375} /></View>
          <Heading title="Main Wallet is unlocked" body="Card 2 accepted your PIN. All four cards are ready to use again." />
          <CyLockWaitReadout stage="ready" label="Security wait" time="Done" detail="Your PIN attempts are reset" />
          <CyLockCardRow cardNumber={2} attemptsLeft={3} locked={false} supportingCopy="Card 2 unlocked Main Wallet" />
          <Button label="Go to wallet" fullWidth />
        </Screen>
      </View>
    );
  },
}`,...U.parameters?.docs?.source},description:{story:`The four CyLock screens side by side, with live countdowns.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [step, setStep] = useState<Step>('locked');
    const [wait, setWait] = useState(() => ({ start: Date.now(), end: Date.now() + 10000 }));
    const [ready, setReady] = useState(false);
    const [left, setLeft] = useState(2);
    const [pin, setPin] = useState('');
    const reset = () => { setStep('locked'); setReady(false); setLeft(2); setPin(''); setWait({ start: Date.now(), end: Date.now() + 10000 }); };
    return (
      <View style={{ padding: 48 }}>
        {step === 'locked' && (
          <Screen title="Wallet locked">
            <View style={{ alignItems: 'center' }}><CyLockIllustration state={ready ? 'ready' : 'waiting'} width={375} /></View>
            <Heading title="Main Wallet is locked" body="Try again with Card 2 after the security wait." />
            <CyLockWaitReadout startedAt={wait.start} readyAt={wait.end} onReady={() => setReady(true)} />
            <CyLockCardRow cardNumber={2} attemptsLeft={left} />
            <Button label="Try PIN" fullWidth disabled={!ready} onPress={() => setStep('pin')} />
          </Screen>
        )}
        {step === 'pin' && (
          <Screen title="Try PIN">
            <CyLockPinCore
              state={left < 3 ? 'withNotice' : 'default'}
              notice={\`Card 2 has \${left} attempt\${left === 1 ? '' : 's'} left. A wrong PIN on Card 2 will lock Main Wallet.\`}
              maxLength={4}
              pin={pin}
              onChangePin={setPin}
              autoFocus
              onComplete={(p) => {
                if (p === '1234') setStep('unlocked');
                else { setLeft((l) => Math.max(0, l - 1)); setPin(''); if (left - 1 <= 0) reset(); }
              }}
            />
            <CyLockCardAttempts cards={[{ attempts: 3 }, { attempts: left as 0 | 1 | 2 | 3, highlight: true }, { attempts: 3 }, { attempts: 3 }]} />
          </Screen>
        )}
        {step === 'unlocked' && (
          <Screen title="Unlocked">
            <View style={{ alignItems: 'center' }}><CyLockIllustration state="unlocked" width={375} /></View>
            <Heading title="Main Wallet is unlocked" body="Card 2 accepted your PIN." />
            <Button label="Start again" type="secondary" fullWidth onPress={reset} />
          </Screen>
        )}
      </View>
    );
  },
}`,...W.parameters?.docs?.source},description:{story:`One screen you can walk through: a 10-second wait, then enter any 4-digit PIN (1234 is correct).`,...W.parameters?.docs?.description}}}})))()}K();export{W as Interactive,U as Journey,G as __namedExportsOrder,z as default};