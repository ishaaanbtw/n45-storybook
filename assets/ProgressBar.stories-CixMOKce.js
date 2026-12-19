import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{F as n,It as r,P as i,w as a}from"./iframe-DJWm_V9f.js";import{n as o,t as s}from"./Animated-DyhKWaL6.js";import{n as c,t as l}from"./palette-Ch22DBqY.js";import{n as u,t as d}from"./component-CG2SF6HR.js";import{a as f,i as p,r as m,t as h}from"./Showcase-Co7HmXDs.js";import{n as g,t as _}from"./Button-BeRlX-Vh.js";import{t as v}from"./Button-DGC2CFk4.js";var y,b,x,S;function C(){return(C=e((()=>{y=t(r()),o(),n(),u(),l(),b=a(),x=4,S=({value:e=0,steps:t,currentStep:n=1,state:r=`default`,animated:a=!0,style:o,accessibilityLabel:l})=>{let u=r===`error`?d.progress.error:c.system.tide,f=Math.max(0,Math.min(1,e)),p=y.useRef(new s.Value(f)).current;return y.useEffect(()=>{t||(a?s.timing(p,{toValue:f,duration:300,useNativeDriver:!1}).start():p.setValue(f))},[f,a,t,p]),t?b.jsx(i,{accessibilityRole:`progressbar`,accessibilityLabel:l,accessibilityValue:{min:0,max:t,now:n,text:`Step ${n} of ${t}`},style:[{flexDirection:`row`,gap:8,alignSelf:`stretch`},o],children:Array.from({length:t},(e,t)=>{let r=t+1,a=r<n?d.progress.completed:r===n?u:d.progress.track;return b.jsx(i,{style:{flex:1,height:x,borderRadius:2,backgroundColor:a}},t)})}):b.jsx(i,{accessibilityRole:`progressbar`,accessibilityLabel:l,accessibilityValue:{min:0,max:100,now:Math.round(f*100)},style:[{height:x,borderRadius:2,backgroundColor:d.progress.track,overflow:`hidden`,alignSelf:`stretch`},o],children:b.jsx(s.View,{style:{height:x,borderRadius:2,backgroundColor:u,width:p.interpolate({inputRange:[0,1],outputRange:[`0%`,`100%`]})}})})}})))()}var w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{w=t(r()),n(),C(),v(),f(),T=a(),E=343,D={alignItems:`stretch`,width:E},O={title:`Components/Feedback/ProgressBar`,component:S,parameters:{design:{type:`figma`,url:`https://www.figma.com/design/7mnDEkJxliYQyZPZDOIWXc/N45-Design-System?node-id=587-147`},docs:{description:{component:"A thin progress line. Use steps at the top of multi-step flows like wallet setup, or a continuous value for tasks like syncing.\n\n```tsx\n<ProgressBar steps={4} currentStep={2} />\n```"}}},decorators:[e=>T.jsx(i,{style:{width:E},children:T.jsx(e,{})})],args:{value:.4,state:`default`,animated:!0,accessibilityLabel:`Sync progress`},argTypes:{value:{control:{type:`range`,min:0,max:1,step:.05}},steps:{control:`select`,options:[void 0,3,4,5]},currentStep:{control:{type:`number`,min:1,max:5}},state:{control:`inline-radio`,options:[`default`,`error`]}}},k={},A={decorators:[e=>T.jsx(e,{})],parameters:{controls:{disable:!0}},render:()=>T.jsxs(m,{children:[T.jsxs(h,{title:`Steps`,direction:`column`,gap:28,children:[T.jsx(p,{label:`Step 1 of 4`,style:D,children:T.jsx(S,{steps:4,currentStep:1})}),T.jsx(p,{label:`Step 3 of 4`,style:D,children:T.jsx(S,{steps:4,currentStep:3})}),T.jsx(p,{label:`Error on step 3`,style:D,children:T.jsx(S,{steps:4,currentStep:3,state:`error`})})]}),T.jsxs(h,{title:`Continuous`,direction:`column`,gap:28,children:[T.jsx(p,{label:`60%`,style:D,children:T.jsx(S,{value:.6})}),T.jsx(p,{label:`Error`,style:D,children:T.jsx(S,{value:.7,state:`error`})})]})]})},j={render:e=>{let[t,n]=w.useState(0),[r,a]=w.useState(0);return w.useEffect(()=>{n(0);let e=setInterval(()=>n(e=>e>=1?1:+(e+.1).toFixed(2)),400);return()=>clearInterval(e)},[r]),T.jsxs(i,{style:{gap:24},children:[T.jsx(p,{label:`Syncing ${Math.round(t*100)}%`,style:{alignItems:`stretch`},children:T.jsx(S,{...e,value:t})}),T.jsx(i,{style:{alignItems:`flex-start`},children:T.jsx(_,{label:`Restart`,type:`secondary`,shape:`pill`,size:`small`,onPress:()=>a(e=>e+1)})})]})}},M=[`Playground`,`Overview`,`Animated`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  decorators: [(S) => <S />],
  parameters: { controls: { disable: true } },
  render: () => (
    <Showcase>
      <Group title="Steps" direction="column" gap={28}>
        <Specimen label="Step 1 of 4" style={full}><ProgressBar steps={4} currentStep={1} /></Specimen>
        <Specimen label="Step 3 of 4" style={full}><ProgressBar steps={4} currentStep={3} /></Specimen>
        <Specimen label="Error on step 3" style={full}><ProgressBar steps={4} currentStep={3} state="error" /></Specimen>
      </Group>
      <Group title="Continuous" direction="column" gap={28}>
        <Specimen label="60%" style={full}><ProgressBar value={0.6} /></Specimen>
        <Specimen label="Error" style={full}><ProgressBar value={0.7} state="error" /></Specimen>
      </Group>
    </Showcase>
  ),
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const [v, setV] = useState(0);
    const [run, setRun] = useState(0);
    useEffect(() => {
      setV(0);
      const t = setInterval(() => setV((x) => (x >= 1 ? 1 : +(x + 0.1).toFixed(2))), 400);
      return () => clearInterval(t);
    }, [run]);
    return (
      <View style={{ gap: 24 }}>
        <Specimen label={\`Syncing \${Math.round(v * 100)}%\`} style={{ alignItems: 'stretch' }}>
          <ProgressBar {...args} value={v} />
        </Specimen>
        <View style={{ alignItems: 'flex-start' }}>
          <Button label="Restart" type="secondary" shape="pill" size="small" onPress={() => setRun((r) => r + 1)} />
        </View>
      </View>
    );
  },
}`,...j.parameters?.docs?.source},description:{story:`Fills over time; press Restart to run again.`,...j.parameters?.docs?.description}}}})))()}N();export{j as Animated,A as Overview,k as Playground,M as __namedExportsOrder,O as default};