import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{It as n,w as r}from"./iframe-DJWm_V9f.js";import{a as i,n as a,r as o,t as s}from"./Showcase-Co7HmXDs.js";import{n as c,t as l}from"./CyLockCardIdentity-D8TDkLOn.js";var u,d,f,p,m;function h(){return(h=e((()=>{n(),c(),i(),u=r(),d={title:`Components/CyLock/Card Identity`,component:l,decorators:[e=>u.jsx(a,{children:u.jsx(e,{})})],parameters:{design:{type:`figma`,url:`https://www.figma.com/design/7mnDEkJxliYQyZPZDOIWXc/N45-Design-System?node-id=884-15356`},docs:{description:{component:'Tells people which X0 card to tap. Put it at the top of an unlock step.\n\n```tsx\n<CyLockCardIdentity cardNumber={2} supportingCopy="Unlock with this card only" />\n```'}}},args:{cardNumber:2,supportingCopy:`Unlock with this card only`},argTypes:{cardNumber:{control:`inline-radio`,options:[1,2,3,4]}}},f={},p={parameters:{controls:{disable:!0}},render:()=>u.jsxs(o,{children:[u.jsx(s,{title:`Unlock step`,direction:`column`,children:u.jsx(l,{cardNumber:2})}),u.jsx(s,{title:`Tap guidance`,direction:`column`,children:u.jsx(l,{cardNumber:4,supportingCopy:`Hold Card 4 to the back of your phone`})})]})},m=[`Playground`,`Overview`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <Showcase>
      <Group title="Unlock step" direction="column">
        <CyLockCardIdentity cardNumber={2} />
      </Group>
      <Group title="Tap guidance" direction="column">
        <CyLockCardIdentity cardNumber={4} supportingCopy="Hold Card 4 to the back of your phone" />
      </Group>
    </Showcase>
  ),
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as Overview,f as Playground,m as __namedExportsOrder,d as default};