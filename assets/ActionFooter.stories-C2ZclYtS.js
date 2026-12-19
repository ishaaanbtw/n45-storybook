import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{F as n,It as r,Lt as i,P as a,Rt as o,w as s}from"./iframe-DJWm_V9f.js";import{a as c,i as l,n as u,r as d,t as f}from"./Showcase-Co7HmXDs.js";import{n as p,t as m}from"./Button-BeRlX-Vh.js";import{t as h}from"./Button-DGC2CFk4.js";import{n as g,t as _}from"./HomeIndicator-mxkVosPV.js";var v,y;function b(){return(b=e((()=>{r(),n(),h(),v=s(),y=({label:e=`Continue`,onPress:t,type:n=`primary`,disabled:r,leftIcon:i,showRightArrow:o,secondaryLabel:s,onSecondaryPress:c,style:l})=>v.jsxs(a,{style:[{paddingHorizontal:20,gap:12,alignSelf:`stretch`},l],children:[v.jsx(m,{label:e,type:n,shape:`pill`,fullWidth:!0,disabled:r,leftIcon:i,showRightArrow:o,onPress:t}),!!s&&v.jsx(m,{label:s,type:`tertiary`,shape:`pill`,fullWidth:!0,onPress:c})]})})))()}function x(){return(x=e((()=>{g()})))()}var S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{i(),r(),n(),b(),x(),c(),S=s(),o(),{fn:C}=__STORYBOOK_MODULE_TEST__,w={alignItems:`stretch`,width:375},T={title:`Components/Overlays/ActionFooter`,component:y,parameters:{design:{type:`figma`,url:`https://www.figma.com/design/7mnDEkJxliYQyZPZDOIWXc/N45-Design-System?node-id=879-10544`},docs:{description:{component:'The sticky main action at the bottom of a flow step or form. Keep it disabled until the step is valid.\n\n```tsx\n<ActionFooter label="Continue" disabled={!valid} onPress={next} />\n```'}}},args:{label:`Continue`,type:`primary`,onPress:C(),onSecondaryPress:C()},argTypes:{type:{control:`inline-radio`,options:[`primary`,`secondary`,`tertiary`]},leftIcon:{control:`text`}}},E={decorators:[e=>S.jsx(u,{children:S.jsx(e,{})})]},D={parameters:{controls:{disable:!0}},render:()=>S.jsx(d,{children:S.jsxs(f,{title:`Variants`,direction:`column`,gap:32,children:[S.jsx(l,{label:`Default`,style:w,children:S.jsx(y,{label:`Continue`})}),S.jsx(l,{label:`With arrow`,style:w,children:S.jsx(y,{label:`Review transaction`,showRightArrow:!0})}),S.jsx(l,{label:`With secondary`,style:w,children:S.jsx(y,{label:`Back up now`,secondaryLabel:`Skip for now`})}),S.jsx(l,{label:`Disabled`,style:w,children:S.jsx(y,{label:`Continue`,disabled:!0})})]})})},O={args:{label:`Send 0.0026 BTC`},render:e=>S.jsx(u,{children:S.jsxs(a,{style:{height:320,justifyContent:`flex-end`},children:[S.jsx(y,{...e}),S.jsx(_,{})]})})},k=[`Playground`,`Overview`,`OnScreen`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{ decorators: [(S) => <Phone><S /></Phone>] }`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <Showcase>
      <Group title="Variants" direction="column" gap={32}>
        <Specimen label="Default" style={full}><ActionFooter label="Continue" /></Specimen>
        <Specimen label="With arrow" style={full}><ActionFooter label="Review transaction" showRightArrow /></Specimen>
        <Specimen label="With secondary" style={full}><ActionFooter label="Back up now" secondaryLabel="Skip for now" /></Specimen>
        <Specimen label="Disabled" style={full}><ActionFooter label="Continue" disabled /></Specimen>
      </Group>
    </Showcase>
  ),
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: { label: 'Send 0.0026 BTC' },
  render: (args) => (
    <Phone>
      <View style={{ height: 320, justifyContent: 'flex-end' }}>
        <ActionFooter {...args} />
        <HomeIndicator />
      </View>
    </Phone>
  ),
}`,...O.parameters?.docs?.source},description:{story:`At the bottom of a screen, above the home indicator.`,...O.parameters?.docs?.description}}}})))()}A();export{O as OnScreen,D as Overview,E as Playground,k as __namedExportsOrder,T as default};