import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{F as n,It as r,Lt as i,P as a,Rt as o,w as s}from"./iframe-DJWm_V9f.js";import{n as c,t as l}from"./Pressable-BGWdYNJk.js";import{a as u,i as d,r as f,t as p}from"./Showcase-Co7HmXDs.js";import{i as m,r as h,t as g}from"./DeviceIndicator-Cq1opwap.js";function _(){return(_=e((()=>{m()})))()}var v,y,b;function x(){return(x=e((()=>{r(),c(),n(),_(),v=s(),y={x1:`X1 Vault`,x0:`X0 cards`},b=({device:e=`x1`,onPress:t,accessibilityLabel:n,forceState:r,style:i})=>v.jsx(l,{accessibilityRole:`button`,accessibilityLabel:n??`Switch device, current: ${y[e]}`,onPress:t,style:{alignSelf:`flex-start`},children:({pressed:t})=>{let n=r??(t?`pressed`:`default`);return v.jsx(a,{style:[h,{opacity:n===`pressed`?.7:1,transform:[{scale:n===`pressed`?.96:1}]},i],children:v.jsx(g,{device:e})})}})})))()}var S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{i(),S=t(r()),x(),u(),C=s(),o(),{fn:w}=__STORYBOOK_MODULE_TEST__,T={title:`Components/Hardware/Device Switch`,component:b,parameters:{design:{type:`figma`,url:`https://www.figma.com/design/7mnDEkJxliYQyZPZDOIWXc/N45-Design-System?node-id=884-15458`},docs:{description:{component:"A pressable device glyph that lets the user switch between their X1 Vault and X0 cards. For connection status, use Device Indicator.\n\n```tsx\n<DeviceSwitch device={device} onPress={toggleDevice} />\n```"}}},args:{device:`x1`,onPress:w()},argTypes:{device:{control:`inline-radio`,options:[`x1`,`x0`]},forceState:{control:`select`,options:[void 0,`default`,`pressed`]}}},E={},D={parameters:{controls:{disable:!0}},render:()=>C.jsxs(f,{children:[C.jsxs(p,{title:`Devices`,children:[C.jsx(d,{label:`X1 Vault`,children:C.jsx(b,{device:`x1`})}),C.jsx(d,{label:`X0 cards`,children:C.jsx(b,{device:`x0`})})]}),C.jsxs(p,{title:`States`,children:[C.jsx(d,{label:`Default`,children:C.jsx(b,{device:`x1`,forceState:`default`})}),C.jsx(d,{label:`Pressed`,children:C.jsx(b,{device:`x1`,forceState:`pressed`})})]})]})},O={render:e=>{let[t,n]=S.useState(`x1`);return C.jsx(b,{...e,device:t,onPress:()=>{e.onPress?.(),n(t===`x1`?`x0`:`x1`)}})}},k=[`Playground`,`Overview`,`Interactive`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <Showcase>
      <Group title="Devices">
        <Specimen label="X1 Vault"><DeviceSwitch device="x1" /></Specimen>
        <Specimen label="X0 cards"><DeviceSwitch device="x0" /></Specimen>
      </Group>
      <Group title="States">
        <Specimen label="Default"><DeviceSwitch device="x1" forceState="default" /></Specimen>
        <Specimen label="Pressed"><DeviceSwitch device="x1" forceState="pressed" /></Specimen>
      </Group>
    </Showcase>
  ),
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const [device, setDevice] = useState<CypherockDevice>('x1');
    return <DeviceSwitch {...args} device={device} onPress={() => { args.onPress?.(); setDevice(device === 'x1' ? 'x0' : 'x1'); }} />;
  },
}`,...O.parameters?.docs?.source},description:{story:`Press to switch between X1 and X0.`,...O.parameters?.docs?.description}}}})))()}A();export{O as Interactive,D as Overview,E as Playground,k as __namedExportsOrder,T as default};