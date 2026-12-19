import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{F as n,It as r,P as i,w as a}from"./iframe-DJWm_V9f.js";import{c as o,u as s}from"./Text-C9EFN7nF.js";import{a as c,i as l,r as u,t as d}from"./Showcase-Co7HmXDs.js";import{n as f,t as p}from"./CardArtContactless-72oHbFdv.js";var m,h,g,_,v;function y(){return(y=e((()=>{r(),n(),f(),s(),c(),m=a(),h={title:`Components/Hardware/Card Art Contactless`,component:p,parameters:{design:{type:`figma`,url:`https://www.figma.com/design/7mnDEkJxliYQyZPZDOIWXc/N45-Design-System?node-id=884-15463`},docs:{description:{component:"The contactless symbol drawn on X0 card artwork. Use it only inside a card face; for UI, use an Icon.\n\n```tsx\n<CardArtContactless size={32} color={colors.surface.ground} />\n```"}}},args:{size:32},argTypes:{size:{control:{type:`range`,min:16,max:96,step:1}},color:{control:`color`}}},g={},_={parameters:{controls:{disable:!0}},render:()=>m.jsxs(u,{children:[m.jsxs(d,{title:`Colour`,children:[m.jsx(l,{label:`On a dark card`,children:m.jsx(p,{size:40})}),m.jsx(l,{label:`On a light card`,children:m.jsx(i,{style:{width:72,height:72,borderRadius:12,backgroundColor:o.icon.onDark,alignItems:`center`,justifyContent:`center`},children:m.jsx(p,{size:40,color:o.surface.ground})})})]}),m.jsxs(d,{title:`Sizes`,children:[m.jsx(l,{label:`24`,children:m.jsx(p,{size:24})}),m.jsx(l,{label:`32`,children:m.jsx(p,{size:32})}),m.jsx(l,{label:`48`,children:m.jsx(p,{size:48})})]})]})},v=[`Playground`,`Overview`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <Showcase>
      <Group title="Colour">
        <Specimen label="On a dark card"><CardArtContactless size={40} /></Specimen>
        <Specimen label="On a light card">
          <View style={{ width: 72, height: 72, borderRadius: 12, backgroundColor: colors.icon.onDark, alignItems: 'center', justifyContent: 'center' }}>
            <CardArtContactless size={40} color={colors.surface.ground} />
          </View>
        </Specimen>
      </Group>
      <Group title="Sizes">
        <Specimen label="24"><CardArtContactless size={24} /></Specimen>
        <Specimen label="32"><CardArtContactless size={32} /></Specimen>
        <Specimen label="48"><CardArtContactless size={48} /></Specimen>
      </Group>
    </Showcase>
  ),
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as Overview,g as Playground,v as __namedExportsOrder,h as default};