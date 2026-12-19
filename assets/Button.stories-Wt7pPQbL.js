import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{F as n,It as r,Lt as i,P as a,Rt as o,w as s}from"./iframe-DJWm_V9f.js";import{c,u as l}from"./Text-C9EFN7nF.js";import{a as u,i as d,n as f,r as p,t as m}from"./Showcase-Co7HmXDs.js";import{n as h,t as g}from"./Button-BeRlX-Vh.js";var _,v,y,b,x,S,C;function w(){return(w=e((()=>{i(),r(),n(),l(),h(),u(),_=s(),o(),{fn:v}=__STORYBOOK_MODULE_TEST__,y={title:`Components/Actions/Button`,component:g,parameters:{design:{type:`figma`,url:`https://www.figma.com/design/7mnDEkJxliYQyZPZDOIWXc/N45-Design-System?node-id=94-26888`},docs:{description:{component:'Triggers an action. Use **primary** once per screen for the main action, **secondary** for alternatives, **tertiary** for quiet ones like “Skip”.\n\n```tsx\n<Button label="Continue" showRightArrow onPress={next} />\n```'}}},args:{label:`Continue`,type:`primary`,shape:`rectangle`,size:`default`,onPress:v()},argTypes:{type:{control:`inline-radio`,options:[`primary`,`secondary`,`tertiary`]},shape:{control:`inline-radio`,options:[`rectangle`,`pill`]},size:{control:`inline-radio`,options:[`default`,`small`]},forceState:{control:`select`,options:[void 0,`default`,`hover`,`pressed`,`disabled`]},leftIcon:{control:`text`}}},b={},x={parameters:{controls:{disable:!0}},render:()=>_.jsxs(p,{children:[_.jsxs(m,{title:`Types`,children:[_.jsx(d,{label:`Primary`,children:_.jsx(g,{label:`Continue`})}),_.jsx(d,{label:`Secondary`,children:_.jsx(g,{label:`Continue`,type:`secondary`})}),_.jsx(d,{label:`Tertiary`,children:_.jsx(g,{label:`Skip`,type:`tertiary`})})]}),_.jsxs(m,{title:`Shape & size`,children:[_.jsx(d,{label:`Pill`,children:_.jsx(g,{label:`Continue`,shape:`pill`})}),_.jsx(d,{label:`Small`,children:_.jsx(g,{label:`Edit`,type:`secondary`,shape:`pill`,size:`small`})}),_.jsx(d,{label:`With icons`,children:_.jsx(g,{label:`Add wallet`,leftIcon:`add`,showRightArrow:!0})})]}),_.jsxs(m,{title:`States`,children:[_.jsx(d,{label:`Hover`,children:_.jsx(g,{label:`Continue`,forceState:`hover`})}),_.jsx(d,{label:`Pressed`,children:_.jsx(g,{label:`Continue`,forceState:`pressed`})}),_.jsx(d,{label:`Disabled`,children:_.jsx(g,{label:`Continue`,disabled:!0})})]}),_.jsxs(m,{title:`Alignment (style wins)`,children:[_.jsx(d,{label:`alignSelf: center`,children:_.jsx(a,{style:{width:240,paddingVertical:8,borderWidth:1,borderColor:c.border.default,borderStyle:`dashed`},children:_.jsx(g,{label:`Centered`,type:`secondary`,style:{alignSelf:`center`}})})}),_.jsx(d,{label:`alignSelf: flex-end`,children:_.jsx(a,{style:{width:240,paddingVertical:8,borderWidth:1,borderColor:c.border.default,borderStyle:`dashed`},children:_.jsx(g,{label:`End`,type:`secondary`,style:{alignSelf:`flex-end`}})})})]})]})},S={args:{fullWidth:!0,shape:`pill`},decorators:[e=>_.jsx(f,{children:_.jsx(e,{})})]},C=[`Playground`,`Overview`,`FullWidth`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <Showcase>
      <Group title="Types">
        <Specimen label="Primary"><Button label="Continue" /></Specimen>
        <Specimen label="Secondary"><Button label="Continue" type="secondary" /></Specimen>
        <Specimen label="Tertiary"><Button label="Skip" type="tertiary" /></Specimen>
      </Group>
      <Group title="Shape & size">
        <Specimen label="Pill"><Button label="Continue" shape="pill" /></Specimen>
        <Specimen label="Small"><Button label="Edit" type="secondary" shape="pill" size="small" /></Specimen>
        <Specimen label="With icons"><Button label="Add wallet" leftIcon="add" showRightArrow /></Specimen>
      </Group>
      <Group title="States">
        <Specimen label="Hover"><Button label="Continue" forceState="hover" /></Specimen>
        <Specimen label="Pressed"><Button label="Continue" forceState="pressed" /></Specimen>
        <Specimen label="Disabled"><Button label="Continue" disabled /></Specimen>
      </Group>
      <Group title="Alignment (style wins)">
        <Specimen label="alignSelf: center">
          <View style={{ width: 240, paddingVertical: 8, borderWidth: 1, borderColor: colors.border.default, borderStyle: 'dashed' }}>
            <Button label="Centered" type="secondary" style={{ alignSelf: 'center' }} />
          </View>
        </Specimen>
        <Specimen label="alignSelf: flex-end">
          <View style={{ width: 240, paddingVertical: 8, borderWidth: 1, borderColor: colors.border.default, borderStyle: 'dashed' }}>
            <Button label="End" type="secondary" style={{ alignSelf: 'flex-end' }} />
          </View>
        </Specimen>
      </Group>
    </Showcase>
  ),
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: { fullWidth: true, shape: 'pill' },
  decorators: [(S) => <Phone><S /></Phone>],
}`,...S.parameters?.docs?.source}}}})))()}w();export{S as FullWidth,x as Overview,b as Playground,C as __namedExportsOrder,y as default};