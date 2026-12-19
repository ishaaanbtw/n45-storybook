import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{It as n,w as r}from"./iframe-DJWm_V9f.js";import{a as i,n as a,r as o,t as s}from"./Showcase-Co7HmXDs.js";import{n as c,t as l}from"./CyLockWaitProgress-CqCjIFFQ.js";var u,d,f,p,m,h,g;function _(){return(_=e((()=>{u=t(n()),c(),i(),d=r(),f={title:`Components/CyLock/Wait Progress`,component:l,decorators:[e=>d.jsx(a,{children:d.jsx(e,{})})],parameters:{design:{type:`figma`,url:`https://www.figma.com/design/7mnDEkJxliYQyZPZDOIWXc/N45-Design-System?node-id=884-15357`},docs:{description:{component:"How far along the security wait is, and when the next PIN attempt opens. Pass `startedAt` and `readyAt` for a live countdown.\n\n```tsx\n<CyLockWaitProgress startedAt={lockedAt} readyAt={nextAttemptAt} />\n```"}}},args:{readyEstimate:`Next attempt around Oct 21, 9:40 AM · about 36 h`,progress:.5},argTypes:{progress:{control:{type:`range`,min:0,max:1,step:.01}}}},p={},m={parameters:{controls:{disable:!0}},render:()=>d.jsxs(o,{children:[d.jsx(s,{title:`Just started`,direction:`column`,children:d.jsx(l,{progress:.12,readyEstimate:`Next attempt around Oct 21, 9:40 AM`})}),d.jsx(s,{title:`Almost done`,direction:`column`,children:d.jsx(l,{progress:.92,readyEstimate:`Next attempt around 9:40 PM, in about 3 h`})})]})},h={args:{readyEstimate:void 0,progress:void 0},render:e=>{let[t]=u.useState(()=>({start:Date.now()-6e4,end:Date.now()+6e4}));return d.jsx(l,{...e,startedAt:t.start,readyAt:t.end})}},g=[`Playground`,`Overview`,`LiveCountdown`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <Showcase>
      <Group title="Just started" direction="column">
        <CyLockWaitProgress progress={0.12} readyEstimate="Next attempt around Oct 21, 9:40 AM" />
      </Group>
      <Group title="Almost done" direction="column">
        <CyLockWaitProgress progress={0.92} readyEstimate="Next attempt around 9:40 PM, in about 3 h" />
      </Group>
    </Showcase>
  ),
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: { readyEstimate: undefined, progress: undefined },
  render: (args) => {
    const [t] = React.useState(() => ({ start: Date.now() - 60000, end: Date.now() + 60000 }));
    return <CyLockWaitProgress {...args} startedAt={t.start} readyAt={t.end} />;
  },
}`,...h.parameters?.docs?.source},description:{story:`A two-minute wait that started a minute ago. The bar fills every second.`,...h.parameters?.docs?.description}}}})))()}_();export{h as LiveCountdown,m as Overview,p as Playground,g as __namedExportsOrder,f as default};