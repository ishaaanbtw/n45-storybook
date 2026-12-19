import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{It as n,w as r}from"./iframe-DJWm_V9f.js";import{a as i,i as a,r as o,t as s}from"./Showcase-Co7HmXDs.js";import{n as c,t as l}from"./Badge-BXQQYcW0.js";var u,d,f,p,m;function h(){return(h=e((()=>{n(),c(),i(),u=r(),d={title:`Components/Chips & Badges/Badge`,component:l,parameters:{design:{type:`figma`,url:`https://www.figma.com/design/7mnDEkJxliYQyZPZDOIWXc/N45-Design-System?node-id=879-10506`},docs:{description:{component:'A small, non-interactive label. Use it for a 24h price change, a wallet status, or a count next to a heading.\n\n```tsx\n<Badge type="changeUp" label="+2.4%" />\n```'}}},args:{label:`+2.4%`,type:`changeUp`},argTypes:{type:{control:`inline-radio`,options:[`changeUp`,`changeDown`,`changeFlat`,`status`,`count`]}}},f={},p={parameters:{controls:{disable:!0}},render:()=>u.jsxs(o,{children:[u.jsxs(s,{title:`Price change`,children:[u.jsx(a,{label:`Up`,children:u.jsx(l,{type:`changeUp`,label:`+2.4%`})}),u.jsx(a,{label:`Down`,children:u.jsx(l,{type:`changeDown`,label:`-1.2%`})}),u.jsx(a,{label:`Flat`,children:u.jsx(l,{type:`changeFlat`,label:`0.0%`})})]}),u.jsxs(s,{title:`Labels`,children:[u.jsx(a,{label:`Status`,children:u.jsx(l,{type:`status`,label:`Primary`})}),u.jsx(a,{label:`Count`,children:u.jsx(l,{type:`count`,label:`12`})})]})]})},m=[`Playground`,`Overview`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <Showcase>
      <Group title="Price change">
        <Specimen label="Up"><Badge type="changeUp" label="+2.4%" /></Specimen>
        <Specimen label="Down"><Badge type="changeDown" label="-1.2%" /></Specimen>
        <Specimen label="Flat"><Badge type="changeFlat" label="0.0%" /></Specimen>
      </Group>
      <Group title="Labels">
        <Specimen label="Status"><Badge type="status" label="Primary" /></Specimen>
        <Specimen label="Count"><Badge type="count" label="12" /></Specimen>
      </Group>
    </Showcase>
  ),
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as Overview,f as Playground,m as __namedExportsOrder,d as default};