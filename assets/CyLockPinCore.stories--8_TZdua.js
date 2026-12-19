import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{It as n,Lt as r,Rt as i,w as a}from"./iframe-DJWm_V9f.js";import{a as o,n as s,r as c,t as l}from"./Showcase-Co7HmXDs.js";import{n as u,t as d}from"./CyLockPinCore-CgAgnAwD.js";var f,p,m,h,g,_;function v(){return(v=e((()=>{r(),n(),u(),o(),f=a(),i(),{fn:p}=__STORYBOOK_MODULE_TEST__,m={title:`Components/CyLock/PIN Core`,component:d,decorators:[e=>f.jsx(s,{children:f.jsx(e,{})})],parameters:{design:{type:`figma`,url:`https://www.figma.com/design/7mnDEkJxliYQyZPZDOIWXc/N45-Design-System?node-id=884-15355`},docs:{description:{component:'The PIN entry step of a CyLock flow. Use `withNotice` after a wrong PIN and `confirm` when setting a new one.\n\n```tsx\n<CyLockPinCore state="withNotice" onComplete={verify} />\n```'}}},args:{state:`default`,stepNumber:1,title:`Enter PIN for Main Wallet`,maxLength:8,onChangePin:p(),onComplete:p()},argTypes:{state:{control:`inline-radio`,options:[`default`,`withNotice`,`confirm`]},forceFocused:{control:`select`,options:[void 0,!0,!1]}}},h={},g={parameters:{controls:{disable:!0}},render:()=>f.jsxs(c,{children:[f.jsx(l,{title:`First entry`,direction:`column`,children:f.jsx(d,{})}),f.jsx(l,{title:`After a wrong PIN`,direction:`column`,children:f.jsx(d,{state:`withNotice`,pin:`1234`})}),f.jsx(l,{title:`Set a new PIN`,direction:`column`,children:f.jsx(d,{state:`confirm`,stepNumber:2,title:`Set a PIN for Main Wallet`,pin:`12345678`,confirmPin:`1234`})})]})},_=[`Playground`,`Overview`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <Showcase>
      <Group title="First entry" direction="column">
        <CyLockPinCore />
      </Group>
      <Group title="After a wrong PIN" direction="column">
        <CyLockPinCore state="withNotice" pin="1234" />
      </Group>
      <Group title="Set a new PIN" direction="column">
        <CyLockPinCore state="confirm" stepNumber={2} title="Set a PIN for Main Wallet" pin="12345678" confirmPin="1234" />
      </Group>
    </Showcase>
  ),
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as Overview,h as Playground,_ as __namedExportsOrder,m as default};