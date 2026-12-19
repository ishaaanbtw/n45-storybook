import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{It as n,w as r}from"./iframe-DJWm_V9f.js";import{a as i,i as a,r as o,t as s}from"./Showcase-Co7HmXDs.js";import{i as c,n as l}from"./DeviceIndicator-Cq1opwap.js";var u,d,f,p,m;function h(){return(h=e((()=>{n(),c(),i(),u=r(),d={title:`Components/Hardware/Device Indicator`,component:l,parameters:{design:{type:`figma`,url:`https://www.figma.com/design/7mnDEkJxliYQyZPZDOIWXc/N45-Design-System?node-id=884-15451`},docs:{description:{component:'Shows which Cypherock device is paired and whether it is reachable. Use it in headers and the device picker.\n\n```tsx\n<DeviceIndicator device="x1" state="connected" />\n```'}}},args:{device:`x1`,state:`connected`},argTypes:{device:{control:`inline-radio`,options:[`x1`,`x0`]},state:{control:`inline-radio`,options:[`default`,`connected`,`disconnected`]}}},f={},p={parameters:{controls:{disable:!0}},render:()=>u.jsxs(o,{children:[u.jsxs(s,{title:`X1 Vault`,children:[u.jsx(a,{label:`Paired`,children:u.jsx(l,{device:`x1`})}),u.jsx(a,{label:`Connected`,children:u.jsx(l,{device:`x1`,state:`connected`})}),u.jsx(a,{label:`Disconnected`,children:u.jsx(l,{device:`x1`,state:`disconnected`})})]}),u.jsxs(s,{title:`X0 cards`,children:[u.jsx(a,{label:`Paired`,children:u.jsx(l,{device:`x0`})}),u.jsx(a,{label:`Connected`,children:u.jsx(l,{device:`x0`,state:`connected`})}),u.jsx(a,{label:`Disconnected`,children:u.jsx(l,{device:`x0`,state:`disconnected`})})]})]})},m=[`Playground`,`Overview`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <Showcase>
      <Group title="X1 Vault">
        <Specimen label="Paired"><DeviceIndicator device="x1" /></Specimen>
        <Specimen label="Connected"><DeviceIndicator device="x1" state="connected" /></Specimen>
        <Specimen label="Disconnected"><DeviceIndicator device="x1" state="disconnected" /></Specimen>
      </Group>
      <Group title="X0 cards">
        <Specimen label="Paired"><DeviceIndicator device="x0" /></Specimen>
        <Specimen label="Connected"><DeviceIndicator device="x0" state="connected" /></Specimen>
        <Specimen label="Disconnected"><DeviceIndicator device="x0" state="disconnected" /></Specimen>
      </Group>
    </Showcase>
  ),
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as Overview,f as Playground,m as __namedExportsOrder,d as default};