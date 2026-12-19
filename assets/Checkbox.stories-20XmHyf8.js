import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{F as n,It as r,Lt as i,P as a,Rt as o,w as s}from"./iframe-DJWm_V9f.js";import{c,n as l,r as u,t as d,u as f}from"./Text-C9EFN7nF.js";import{a as p,i as m,n as h,r as g,t as _}from"./Showcase-Co7HmXDs.js";import{n as v,t as y}from"./Checkbox-Drj6lSgq.js";var b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{i(),r(),n(),v(),d(),f(),p(),b=s(),o(),{fn:x}=__STORYBOOK_MODULE_TEST__,S={title:`Components/Selection/Checkbox`,component:y,parameters:{design:{type:`figma`,url:`https://www.figma.com/design/7mnDEkJxliYQyZPZDOIWXc/N45-Design-System?node-id=879-10498`},docs:{description:{component:'A checkbox for picking several items from a list, like accounts to import. For one choice use Radio; for an instant setting use Toggle.\n\n```tsx\n<Checkbox checked={selected} onChange={setSelected} accessibilityLabel="Ethereum 1" />\n```'}}},args:{onChange:x(),accessibilityLabel:`Ethereum 1`}},C={},w={parameters:{controls:{disable:!0}},render:()=>b.jsx(g,{children:b.jsxs(_,{title:`States`,children:[b.jsx(m,{label:`Unchecked`,children:b.jsx(y,{checked:!1,accessibilityLabel:`Unchecked`})}),b.jsx(m,{label:`Checked`,children:b.jsx(y,{checked:!0,accessibilityLabel:`Checked`})}),b.jsx(m,{label:`Disabled`,children:b.jsx(y,{checked:!0,disabled:!0,accessibilityLabel:`Disabled`})})]})})},T=({name:e,balance:t,defaultChecked:n})=>b.jsxs(a,{style:{flexDirection:`row`,alignItems:`center`,gap:16,paddingVertical:14},children:[b.jsxs(a,{style:{flex:1,gap:2},children:[b.jsx(l,{variant:`bodySmMedium`,children:e}),b.jsx(l,{variant:`captionRegular`,color:c.text.tertiary,children:t})]}),b.jsx(y,{defaultChecked:n,accessibilityLabel:e})]}),E={parameters:{controls:{disable:!0}},render:()=>b.jsxs(h,{children:[b.jsx(T,{name:`Ethereum 1`,balance:`1.204 ETH`,defaultChecked:!0}),b.jsx(T,{name:`Ethereum 2`,balance:`0.031 ETH`,defaultChecked:!0}),b.jsx(T,{name:`Bitcoin 1`,balance:`0.0821 BTC`})]})},D=[`Playground`,`Overview`,`AccountList`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <Showcase>
      <Group title="States">
        <Specimen label="Unchecked"><Checkbox checked={false} accessibilityLabel="Unchecked" /></Specimen>
        <Specimen label="Checked"><Checkbox checked accessibilityLabel="Checked" /></Specimen>
        <Specimen label="Disabled"><Checkbox checked disabled accessibilityLabel="Disabled" /></Specimen>
      </Group>
    </Showcase>
  ),
}`,...w.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <Phone>
      <Account name="Ethereum 1" balance="1.204 ETH" defaultChecked />
      <Account name="Ethereum 2" balance="0.031 ETH" defaultChecked />
      <Account name="Bitcoin 1" balance="0.0821 BTC" />
    </Phone>
  ),
}`,...E.parameters?.docs?.source},description:{story:`Choosing which accounts to import. Tap to select several.`,...E.parameters?.docs?.description}}}})))()}O();export{E as AccountList,w as Overview,C as Playground,D as __namedExportsOrder,S as default};