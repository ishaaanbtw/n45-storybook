import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{F as n,It as r,Lt as i,P as a,Rt as o,w as s}from"./iframe-DJWm_V9f.js";import{c,n as l,r as u,t as d,u as f}from"./Text-C9EFN7nF.js";import{a as p,i as m,n as h,r as g,t as _}from"./Showcase-Co7HmXDs.js";import{n as v,t as y}from"./Toggle-B8dilu-x.js";var b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{i(),r(),n(),v(),d(),f(),p(),b=s(),o(),{fn:x}=__STORYBOOK_MODULE_TEST__,S={title:`Components/Selection/Toggle`,component:y,parameters:{design:{type:`figma`,url:`https://www.figma.com/design/7mnDEkJxliYQyZPZDOIWXc/N45-Design-System?node-id=879-10486`},docs:{description:{component:'An on/off switch for settings that apply immediately, like App Lock. If the change needs a Save step, use Checkbox.\n\n```tsx\n<Toggle value={appLock} onChange={setAppLock} accessibilityLabel="App Lock" />\n```'}}},args:{onChange:x(),accessibilityLabel:`App Lock`}},C={},w={parameters:{controls:{disable:!0}},render:()=>b.jsx(g,{children:b.jsxs(_,{title:`States`,children:[b.jsx(m,{label:`Off`,children:b.jsx(y,{value:!1,accessibilityLabel:`Off`})}),b.jsx(m,{label:`On`,children:b.jsx(y,{value:!0,accessibilityLabel:`On`})}),b.jsx(m,{label:`Disabled`,children:b.jsx(y,{value:!0,disabled:!0,accessibilityLabel:`Disabled`})})]})})},T=({label:e,hint:t,defaultValue:n})=>b.jsxs(a,{style:{flexDirection:`row`,alignItems:`center`,justifyContent:`space-between`,paddingVertical:14,gap:16},children:[b.jsxs(a,{style:{flex:1,gap:2},children:[b.jsx(l,{variant:`bodySmMedium`,children:e}),b.jsx(l,{variant:`captionRegular`,color:c.text.tertiary,children:t})]}),b.jsx(y,{defaultValue:n,accessibilityLabel:e})]}),E={parameters:{controls:{disable:!0}},render:()=>b.jsxs(h,{children:[b.jsx(T,{label:`App Lock`,hint:`Ask for your passcode when the app opens`,defaultValue:!0}),b.jsx(T,{label:`Biometrics`,hint:`Unlock with Face ID`}),b.jsx(T,{label:`Hide balances`,hint:`Blur amounts on the home screen`})]})},D=[`Playground`,`Overview`,`InSettings`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <Showcase>
      <Group title="States">
        <Specimen label="Off"><Toggle value={false} accessibilityLabel="Off" /></Specimen>
        <Specimen label="On"><Toggle value accessibilityLabel="On" /></Specimen>
        <Specimen label="Disabled"><Toggle value disabled accessibilityLabel="Disabled" /></Specimen>
      </Group>
    </Showcase>
  ),
}`,...w.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <Phone>
      <Row label="App Lock" hint="Ask for your passcode when the app opens" defaultValue />
      <Row label="Biometrics" hint="Unlock with Face ID" />
      <Row label="Hide balances" hint="Blur amounts on the home screen" />
    </Phone>
  ),
}`,...E.parameters?.docs?.source},description:{story:`In settings rows, labelled by the row text. Tap to switch.`,...E.parameters?.docs?.description}}}})))()}O();export{E as InSettings,w as Overview,C as Playground,D as __namedExportsOrder,S as default};