import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{It as n,Lt as r,Rt as i,w as a}from"./iframe-DJWm_V9f.js";import{a as o,n as s,r as c,t as l}from"./Showcase-Co7HmXDs.js";import{n as u,t as d}from"./CyLockWaitReadout-Beb_3_09.js";var f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{r(),f=t(n()),u(),o(),p=a(),i(),{fn:m}=__STORYBOOK_MODULE_TEST__,h={title:`Components/CyLock/Wait Readout`,component:d,decorators:[e=>p.jsx(s,{children:p.jsx(e,{})})],parameters:{design:{type:`figma`,url:`https://www.figma.com/design/7mnDEkJxliYQyZPZDOIWXc/N45-Design-System?node-id=925-40216`},docs:{description:{component:"The big readout of a wallet’s security wait. Pass `readyAt` and it counts down live, then switches to Ready on its own.\n\n```tsx\n<CyLockWaitReadout startedAt={lockedAt} readyAt={nextAttemptAt} onReady={refresh} />\n```"}}},args:{label:`Next attempt ready around`,time:`9:40 PM`,detail:`about 1 h · progress is saved as it goes`,stage:`waiting`,onReady:m()},argTypes:{stage:{control:`inline-radio`,options:[`waiting`,`ready`]}}},g={},_={parameters:{controls:{disable:!0}},render:()=>p.jsxs(c,{children:[p.jsx(l,{title:`Short wait`,direction:`column`,children:p.jsx(d,{stage:`waiting`,label:`Ready in`,time:`2:14`,detail:`62% saved`})}),p.jsx(l,{title:`Long wait`,direction:`column`,children:p.jsx(d,{stage:`waiting`,time:`Oct 21, 9:40 AM`,detail:`about 36 h · progress is saved as it goes`})}),p.jsx(l,{title:`Ready`,direction:`column`,children:p.jsx(d,{stage:`ready`,label:`Next attempt`,time:`Ready`,detail:`Tap your card to try your PIN`})})]})},v={args:{label:void 0,time:void 0,detail:void 0,stage:void 0},render:e=>{let[t]=f.useState(()=>({start:Date.now()-52e3,end:Date.now()+8e3}));return p.jsx(d,{...e,startedAt:t.start,readyAt:t.end})}},y=[`Playground`,`Overview`,`LiveCountdown`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <Showcase>
      <Group title="Short wait" direction="column">
        <CyLockWaitReadout stage="waiting" label="Ready in" time="2:14" detail="62% saved" />
      </Group>
      <Group title="Long wait" direction="column">
        <CyLockWaitReadout stage="waiting" time="Oct 21, 9:40 AM" detail="about 36 h · progress is saved as it goes" />
      </Group>
      <Group title="Ready" direction="column">
        <CyLockWaitReadout stage="ready" label="Next attempt" time="Ready" detail="Tap your card to try your PIN" />
      </Group>
    </Showcase>
  ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: { label: undefined, time: undefined, detail: undefined, stage: undefined },
  render: (args) => {
    const [t] = React.useState(() => ({ start: Date.now() - 52000, end: Date.now() + 8000 }));
    return <CyLockWaitReadout {...args} startedAt={t.start} readyAt={t.end} />;
  },
}`,...v.parameters?.docs?.source},description:{story:`A live countdown that finishes in 8 seconds, then switches to Ready.`,...v.parameters?.docs?.description}}}})))()}b();export{v as LiveCountdown,_ as Overview,g as Playground,y as __namedExportsOrder,h as default};