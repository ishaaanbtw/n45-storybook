import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{It as n,w as r}from"./iframe-DJWm_V9f.js";import{a as i,i as a,r as o,t as s}from"./Showcase-Co7HmXDs.js";import{i as c,t as l}from"./X0Card-Do0lrihP.js";var u,d,f,p,m;function h(){return(h=e((()=>{n(),c(),i(),u=r(),d={title:`Components/Hardware/X0 Card`,component:l,parameters:{design:{type:`figma`,url:`https://www.figma.com/design/7mnDEkJxliYQyZPZDOIWXc/N45-Design-System?node-id=224-5721`},docs:{description:{component:'One X0 card at its true proportions, with its number. Use it in tap, backup and verification flows to show the status of each card.\n\n```tsx\n<X0Card number={2} state="loading" />\n```'}}},args:{state:`filled`,number:2,width:120},argTypes:{state:{control:`inline-radio`,options:[`filled`,`unfilled`,`correct`,`incorrect`,`loading`]},width:{control:{type:`range`,min:40,max:240,step:1}}}},f={},p={parameters:{controls:{disable:!0}},render:()=>u.jsxs(o,{children:[u.jsxs(s,{title:`States`,children:[u.jsx(a,{label:`Filled`,children:u.jsx(l,{number:1,state:`filled`,width:96})}),u.jsx(a,{label:`Unfilled`,children:u.jsx(l,{number:1,state:`unfilled`,width:96})}),u.jsx(a,{label:`Reading`,children:u.jsx(l,{number:1,state:`loading`,width:96})}),u.jsx(a,{label:`Correct`,children:u.jsx(l,{number:1,state:`correct`,width:96})}),u.jsx(a,{label:`Incorrect`,children:u.jsx(l,{number:1,state:`incorrect`,width:96})})]}),u.jsxs(s,{title:`A set of four`,gap:12,children:[u.jsx(l,{number:1,state:`correct`,width:64}),u.jsx(l,{number:2,state:`correct`,width:64}),u.jsx(l,{number:3,state:`loading`,width:64}),u.jsx(l,{number:4,state:`unfilled`,width:64})]})]})},m=[`Playground`,`Overview`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <Showcase>
      <Group title="States">
        <Specimen label="Filled"><X0Card number={1} state="filled" width={96} /></Specimen>
        <Specimen label="Unfilled"><X0Card number={1} state="unfilled" width={96} /></Specimen>
        <Specimen label="Reading"><X0Card number={1} state="loading" width={96} /></Specimen>
        <Specimen label="Correct"><X0Card number={1} state="correct" width={96} /></Specimen>
        <Specimen label="Incorrect"><X0Card number={1} state="incorrect" width={96} /></Specimen>
      </Group>
      <Group title="A set of four" gap={12}>
        <X0Card number={1} state="correct" width={64} />
        <X0Card number={2} state="correct" width={64} />
        <X0Card number={3} state="loading" width={64} />
        <X0Card number={4} state="unfilled" width={64} />
      </Group>
    </Showcase>
  ),
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as Overview,f as Playground,m as __namedExportsOrder,d as default};