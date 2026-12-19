import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{It as n,w as r}from"./iframe-DJWm_V9f.js";import{a as i,i as a,r as o,t as s}from"./Showcase-Co7HmXDs.js";import{n as c,r as l}from"./CyLockCardAttempt-IgslMxkp.js";var u,d,f,p,m;function h(){return(h=e((()=>{n(),l(),i(),u=r(),d={title:`Components/CyLock/Card Attempt`,component:c,parameters:{design:{type:`figma`,url:`https://www.figma.com/design/7mnDEkJxliYQyZPZDOIWXc/N45-Design-System?node-id=925-39913`},docs:{description:{component:"One card and its remaining PIN attempts, shown as dots. Use it inside Card Attempts, and highlight the card the message is about.\n\n```tsx\n<CyLockCardAttempt cardNumber={1} attempts={1} highlight />\n```"}}},args:{cardNumber:1,attempts:2,highlight:!1},argTypes:{attempts:{control:`inline-radio`,options:[3,2,1,0]},cardNumber:{control:`inline-radio`,options:[1,2,3,4]}}},f={},p={parameters:{controls:{disable:!0}},render:()=>u.jsxs(o,{children:[u.jsxs(s,{title:`Attempts left`,gap:16,children:[u.jsx(a,{label:`All three`,children:u.jsx(c,{attempts:3})}),u.jsx(a,{label:`Two`,children:u.jsx(c,{attempts:2})}),u.jsx(a,{label:`One`,children:u.jsx(c,{attempts:1})}),u.jsx(a,{label:`None`,children:u.jsx(c,{attempts:0})})]}),u.jsxs(s,{title:`Highlight`,gap:16,children:[u.jsx(a,{label:`Low card`,children:u.jsx(c,{cardNumber:2,attempts:1,highlight:!0})}),u.jsx(a,{label:`Locked out`,children:u.jsx(c,{cardNumber:3,attempts:0,highlight:!0})})]})]})},m=[`Playground`,`Overview`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <Showcase>
      <Group title="Attempts left" gap={16}>
        <Specimen label="All three"><CyLockCardAttempt attempts={3} /></Specimen>
        <Specimen label="Two"><CyLockCardAttempt attempts={2} /></Specimen>
        <Specimen label="One"><CyLockCardAttempt attempts={1} /></Specimen>
        <Specimen label="None"><CyLockCardAttempt attempts={0} /></Specimen>
      </Group>
      <Group title="Highlight" gap={16}>
        <Specimen label="Low card"><CyLockCardAttempt cardNumber={2} attempts={1} highlight /></Specimen>
        <Specimen label="Locked out"><CyLockCardAttempt cardNumber={3} attempts={0} highlight /></Specimen>
      </Group>
    </Showcase>
  ),
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as Overview,f as Playground,m as __namedExportsOrder,d as default};