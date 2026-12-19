import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{It as n,w as r}from"./iframe-DJWm_V9f.js";import{a as i,i as a,r as o,t as s}from"./Showcase-Co7HmXDs.js";import{n as c,t as l}from"./CardVisualization-BOw5t90f.js";var u,d,f,p,m;function h(){return(h=e((()=>{n(),c(),i(),u=r(),d={title:`Components/Hardware/Card Visualization`,component:l,parameters:{design:{type:`figma`,url:`https://www.figma.com/design/7mnDEkJxliYQyZPZDOIWXc/N45-Design-System?node-id=347-52`},docs:{description:{component:"The hero of every “Tap your X0 card” step: a card with a status halo. Drive `state` from the NFC session.\n\n```tsx\n<CardVisualization state={reading ? 'active' : 'default'} />\n```"}}},args:{state:`default`},argTypes:{state:{control:`inline-radio`,options:[`default`,`active`,`finished`,`error`]}}},f={},p={parameters:{controls:{disable:!0}},render:()=>u.jsxs(o,{children:[u.jsxs(s,{title:`Tap states`,gap:24,children:[u.jsx(a,{label:`Waiting for tap`,children:u.jsx(l,{state:`default`})}),u.jsx(a,{label:`Reading`,children:u.jsx(l,{state:`active`})})]}),u.jsxs(s,{gap:24,children:[u.jsx(a,{label:`Couldn’t read`,children:u.jsx(l,{state:`error`})}),u.jsx(a,{label:`Done`,children:u.jsx(l,{state:`finished`})})]})]})},m=[`Playground`,`Overview`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <Showcase>
      <Group title="Tap states" gap={24}>
        <Specimen label="Waiting for tap"><CardVisualization state="default" /></Specimen>
        <Specimen label="Reading"><CardVisualization state="active" /></Specimen>
      </Group>
      <Group gap={24}>
        <Specimen label="Couldn’t read"><CardVisualization state="error" /></Specimen>
        <Specimen label="Done"><CardVisualization state="finished" /></Specimen>
      </Group>
    </Showcase>
  ),
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as Overview,f as Playground,m as __namedExportsOrder,d as default};