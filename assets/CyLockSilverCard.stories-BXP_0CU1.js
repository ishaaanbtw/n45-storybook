import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{It as n,w as r}from"./iframe-DJWm_V9f.js";import{a as i,i as a,r as o,t as s}from"./Showcase-Co7HmXDs.js";import{n as c,t as l}from"./CyLockSilverCard-BvwXuuyg.js";var u,d,f,p,m;function h(){return(h=e((()=>{n(),c(),i(),u=r(),d={title:`Components/CyLock/Silver Card`,component:l,parameters:{design:{type:`figma`,url:`https://www.figma.com/design/7mnDEkJxliYQyZPZDOIWXc/N45-Design-System?node-id=898-27911`},docs:{description:{component:"The real silver X0 card art. Use it whenever a screen needs to show which card is meant.\n\n```tsx\n<CyLockSilverCard number={2} width={62} />\n```"}}},args:{number:2,width:124,orientation:`portrait`,shadow:!0},argTypes:{number:{control:`inline-radio`,options:[1,2,3,4]},orientation:{control:`inline-radio`,options:[`portrait`,`landscape`]},width:{control:{type:`range`,min:20,max:240,step:2}},shadowOpacity:{control:{type:`range`,min:0,max:1,step:.05}}}},f={},p={parameters:{controls:{disable:!0}},render:()=>u.jsxs(o,{children:[u.jsx(s,{title:`The four cards`,gap:20,children:[1,2,3,4].map(e=>u.jsx(l,{number:e,width:88},e))}),u.jsxs(s,{title:`Sizes in use`,gap:32,children:[u.jsx(a,{label:`Hero`,children:u.jsx(l,{number:2,width:124})}),u.jsx(a,{label:`Identity`,children:u.jsx(l,{number:2,width:62,shadowOpacity:.45})}),u.jsx(a,{label:`Row`,children:u.jsx(l,{number:2,width:48,orientation:`landscape`,shadowOpacity:.5})}),u.jsx(a,{label:`Attempt`,children:u.jsx(l,{number:2,width:26})})]})]})},m=[`Playground`,`Overview`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <Showcase>
      <Group title="The four cards" gap={20}>
        {([1, 2, 3, 4] as const).map((n) => <CyLockSilverCard key={n} number={n} width={88} />)}
      </Group>
      <Group title="Sizes in use" gap={32}>
        <Specimen label="Hero"><CyLockSilverCard number={2} width={124} /></Specimen>
        <Specimen label="Identity"><CyLockSilverCard number={2} width={62} shadowOpacity={0.45} /></Specimen>
        <Specimen label="Row"><CyLockSilverCard number={2} width={48} orientation="landscape" shadowOpacity={0.5} /></Specimen>
        <Specimen label="Attempt"><CyLockSilverCard number={2} width={26} /></Specimen>
      </Group>
    </Showcase>
  ),
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as Overview,f as Playground,m as __namedExportsOrder,d as default};