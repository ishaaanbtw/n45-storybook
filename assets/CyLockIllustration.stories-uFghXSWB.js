import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{It as n,w as r}from"./iframe-DJWm_V9f.js";import{a as i,i as a,r as o,t as s}from"./Showcase-Co7HmXDs.js";import{n as c,t as l}from"./CyLockIllustration-DkktXiFd.js";var u,d,f,p,m;function h(){return(h=e((()=>{n(),c(),i(),u=r(),d={title:`Components/CyLock/Illustration`,component:l,parameters:{design:{type:`figma`,url:`https://www.figma.com/design/7mnDEkJxliYQyZPZDOIWXc/N45-Design-System?node-id=899-28148`},docs:{description:{component:'Hero art for each moment of the CyLock journey, in the silver glass X0 style. Use `mini` as a small glyph in lists and banners.\n\n```tsx\n<CyLockIllustration state="locked" />\n```'}}},args:{state:`locked`},argTypes:{state:{control:`inline-radio`,options:[`locked`,`waiting`,`ready`,`unlocked`,`mini`]}}},f={},p={parameters:{controls:{disable:!0}},render:()=>u.jsxs(o,{children:[u.jsxs(s,{title:`Journey`,gap:24,children:[u.jsx(a,{label:`Locked`,children:u.jsx(l,{state:`locked`,width:280})}),u.jsx(a,{label:`Security wait`,children:u.jsx(l,{state:`waiting`,width:280})})]}),u.jsxs(s,{gap:24,children:[u.jsx(a,{label:`Ready to try`,children:u.jsx(l,{state:`ready`,width:280})}),u.jsx(a,{label:`Unlocked`,children:u.jsx(l,{state:`unlocked`,width:280})})]}),u.jsx(s,{title:`Glyph`,children:u.jsx(a,{label:`Mini`,children:u.jsx(l,{state:`mini`})})})]})},m=[`Playground`,`Overview`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <Showcase>
      <Group title="Journey" gap={24}>
        <Specimen label="Locked"><CyLockIllustration state="locked" width={280} /></Specimen>
        <Specimen label="Security wait"><CyLockIllustration state="waiting" width={280} /></Specimen>
      </Group>
      <Group gap={24}>
        <Specimen label="Ready to try"><CyLockIllustration state="ready" width={280} /></Specimen>
        <Specimen label="Unlocked"><CyLockIllustration state="unlocked" width={280} /></Specimen>
      </Group>
      <Group title="Glyph">
        <Specimen label="Mini"><CyLockIllustration state="mini" /></Specimen>
      </Group>
    </Showcase>
  ),
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as Overview,f as Playground,m as __namedExportsOrder,d as default};