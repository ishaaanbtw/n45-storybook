import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{F as n,It as r,P as i,w as a}from"./iframe-DJWm_V9f.js";import{a as o,i as s,n as c,r as l,t as u}from"./Showcase-Co7HmXDs.js";import{n as d,t as f}from"./InstructionStep-iJnywVxV.js";var p,m,h,g,_;function v(){return(v=e((()=>{r(),n(),d(),o(),p=a(),m={title:`Components/Content/Instruction Step`,component:f,parameters:{design:{type:`figma`,url:`https://www.figma.com/design/7mnDEkJxliYQyZPZDOIWXc/N45-Design-System?node-id=884-14172`},docs:{description:{component:'A numbered step that explains part of a flow before the user starts it. Stack timeline steps and mark the final one `position="last"`.\n\n```tsx\n<InstructionStep number={1} icon="wallet_3" title="Enter your PIN" description="…" />\n```'}}},decorators:[e=>p.jsx(c,{children:p.jsx(e,{})})],args:{variant:`timeline`,position:`last`,number:1,icon:`wallet_3`,title:`Enter your wallet PIN`,description:`You will be asked for the PIN and passphrase of the selected wallet.`,showDescription:!0,showIcon:!0},argTypes:{variant:{control:`inline-radio`,options:[`timeline`,`heading`]},position:{control:`inline-radio`,options:[`default`,`last`]},icon:{control:`text`}}},h={},g={parameters:{controls:{disable:!0}},render:()=>p.jsxs(l,{children:[p.jsx(u,{title:`Timeline`,direction:`column`,children:p.jsxs(i,{children:[p.jsx(f,{number:1,icon:`wallet_3`,title:`Enter your wallet PIN`,description:`You will be asked for the PIN and passphrase of the selected wallet.`}),p.jsx(f,{number:2,icon:`finger_tap`,title:`Tap any X1 card`,description:`Hold one of your cards to the X0 Vault to verify.`}),p.jsx(f,{number:3,icon:`delete`,position:`last`,title:`Wallet is deleted`,description:`Once verified, the wallet and its data are removed from this device.`})]})}),p.jsx(u,{title:`Heading`,direction:`column`,children:p.jsx(s,{style:{alignItems:`stretch`},children:p.jsx(f,{variant:`heading`,number:1,title:`Write down your recovery phrase`,description:`Keep it offline, somewhere only you can reach.`})})})]})},_=[`Playground`,`Overview`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <Showcase>
      <Group title="Timeline" direction="column">
        <View>
          <InstructionStep number={1} icon="wallet_3" title="Enter your wallet PIN" description="You will be asked for the PIN and passphrase of the selected wallet." />
          <InstructionStep number={2} icon="finger_tap" title="Tap any X1 card" description="Hold one of your cards to the X0 Vault to verify." />
          <InstructionStep number={3} icon="delete" position="last" title="Wallet is deleted" description="Once verified, the wallet and its data are removed from this device." />
        </View>
      </Group>
      <Group title="Heading" direction="column">
        <Specimen style={{ alignItems: 'stretch' }}>
          <InstructionStep variant="heading" number={1} title="Write down your recovery phrase" description="Keep it offline, somewhere only you can reach." />
        </Specimen>
      </Group>
    </Showcase>
  ),
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as Overview,h as Playground,_ as __namedExportsOrder,m as default};