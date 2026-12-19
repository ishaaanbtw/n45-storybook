import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{F as n,It as r,P as i,w as a}from"./iframe-DJWm_V9f.js";import{c as o,n as s,r as c,t as l,u}from"./Text-C9EFN7nF.js";import{a as d,i as f,r as p,t as m}from"./Showcase-Co7HmXDs.js";var h,g;function _(){return(_=e((()=>{r(),n(),u(),h=a(),g=({orientation:e=`horizontal`,color:t=o.divider.default,style:n})=>h.jsx(i,{accessibilityRole:`none`,style:[e===`horizontal`?{height:1,alignSelf:`stretch`}:{width:1,alignSelf:`stretch`},{backgroundColor:t},n]})})))()}var v,y,b,x,S;function C(){return(C=e((()=>{r(),n(),_(),l(),d(),u(),v=a(),y={title:`Components/Content/Divider`,component:g,parameters:{design:{type:`figma`,url:`https://www.figma.com/design/7mnDEkJxliYQyZPZDOIWXc/N45-Design-System?node-id=879-10542`},docs:{description:{component:"A 1px line that separates stacked rows, or the two halves of a card when vertical. It stretches to its container.\n\n```tsx\n<Divider />\n```"}}},args:{orientation:`horizontal`},argTypes:{orientation:{control:`inline-radio`,options:[`horizontal`,`vertical`]},color:{control:`color`}}},b={render:e=>v.jsx(i,{style:{width:320,height:64,justifyContent:`center`,alignItems:`center`,flexDirection:e.orientation===`vertical`?`row`:`column`},children:v.jsx(g,{...e})})},x={parameters:{controls:{disable:!0}},render:()=>v.jsx(p,{width:320,children:v.jsxs(m,{direction:`column`,gap:40,children:[v.jsx(f,{label:`Horizontal`,style:{alignItems:`stretch`},children:v.jsxs(i,{style:{gap:14},children:[v.jsx(s,{variant:`bodySmMedium`,children:`Network`}),v.jsx(g,{}),v.jsx(s,{variant:`bodySmMedium`,children:`Bitcoin`})]})}),v.jsx(f,{label:`Vertical`,style:{alignItems:`stretch`},children:v.jsxs(i,{style:{flexDirection:`row`,height:56,alignItems:`center`},children:[v.jsx(s,{variant:`bodySmMedium`,color:o.text.secondary,align:`center`,style:{flex:1},children:`Send`}),v.jsx(g,{orientation:`vertical`,style:{marginVertical:12}}),v.jsx(s,{variant:`bodySmMedium`,color:o.text.secondary,align:`center`,style:{flex:1},children:`Receive`})]})})]})})},S=[`Playground`,`Overview`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <View style={{ width: 320, height: 64, justifyContent: 'center', alignItems: 'center', flexDirection: args.orientation === 'vertical' ? 'row' : 'column' }}>
      <Divider {...args} />
    </View>
  ),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <Showcase width={320}>
      <Group direction="column" gap={40}>
        <Specimen label="Horizontal" style={{ alignItems: 'stretch' }}>
          <View style={{ gap: 14 }}>
            <Text variant="bodySmMedium">Network</Text>
            <Divider />
            <Text variant="bodySmMedium">Bitcoin</Text>
          </View>
        </Specimen>
        <Specimen label="Vertical" style={{ alignItems: 'stretch' }}>
          <View style={{ flexDirection: 'row', height: 56, alignItems: 'center' }}>
            <Text variant="bodySmMedium" color={colors.text.secondary} align="center" style={{ flex: 1 }}>Send</Text>
            <Divider orientation="vertical" style={{ marginVertical: 12 }} />
            <Text variant="bodySmMedium" color={colors.text.secondary} align="center" style={{ flex: 1 }}>Receive</Text>
          </View>
        </Specimen>
      </Group>
    </Showcase>
  ),
}`,...x.parameters?.docs?.source}}}})))()}C();export{x as Overview,b as Playground,S as __namedExportsOrder,y as default};