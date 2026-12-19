import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{F as n,It as r,P as i,w as a}from"./iframe-DJWm_V9f.js";import{a as o,i as s,r as c,t as l}from"./Showcase-Co7HmXDs.js";import{n as u,t as d}from"./BulletListItem-CebzuhYr.js";var f,p,m,h,g,_;function v(){return(v=e((()=>{r(),n(),u(),o(),f=a(),p={title:`Components/Content/Bullet List Item`,component:d,parameters:{design:{type:`figma`,url:`https://www.figma.com/design/7mnDEkJxliYQyZPZDOIWXc/N45-Design-System?node-id=886-18170`},docs:{description:{component:'One line of a Bullet List: a dot, number or check followed by text that wraps under itself.\n\n```tsx\n<BulletListItem marker="check" color="success" text="4 to 8 characters" />\n```'}}},decorators:[e=>f.jsx(i,{style:{width:320},children:f.jsx(e,{})})],args:{text:`4 to 8 characters`,marker:`dot`,color:`accent`,number:`1.`},argTypes:{marker:{control:`inline-radio`,options:[`dot`,`number`,`check`]},color:{control:`inline-radio`,options:[`accent`,`neutral`,`success`]}}},m={},h={alignItems:`stretch`},g={parameters:{controls:{disable:!0}},render:()=>f.jsxs(c,{children:[f.jsxs(l,{title:`Markers`,direction:`column`,gap:24,children:[f.jsx(s,{label:`Dot`,style:h,children:f.jsx(d,{text:`4 to 8 characters`})}),f.jsx(s,{label:`Number`,style:h,children:f.jsx(d,{marker:`number`,number:`2.`,color:`neutral`,text:`Connect your X0 Vault`})}),f.jsx(s,{label:`Check`,style:h,children:f.jsx(d,{marker:`check`,color:`success`,text:`Card verified`})})]}),f.jsx(l,{title:`Long text`,direction:`column`,children:f.jsx(s,{style:h,children:f.jsx(d,{text:`Never share your PIN with anyone, including Cypherock support. We will never ask for it.`})})})]})},_=[`Playground`,`Overview`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{}`,...m.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <Showcase>
      <Group title="Markers" direction="column" gap={24}>
        <Specimen label="Dot" style={wide}><BulletListItem text="4 to 8 characters" /></Specimen>
        <Specimen label="Number" style={wide}><BulletListItem marker="number" number="2." color="neutral" text="Connect your X0 Vault" /></Specimen>
        <Specimen label="Check" style={wide}><BulletListItem marker="check" color="success" text="Card verified" /></Specimen>
      </Group>
      <Group title="Long text" direction="column">
        <Specimen style={wide}>
          <BulletListItem text="Never share your PIN with anyone, including Cypherock support. We will never ask for it." />
        </Specimen>
      </Group>
    </Showcase>
  ),
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as Overview,m as Playground,_ as __namedExportsOrder,p as default};