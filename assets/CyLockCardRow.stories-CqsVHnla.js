import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{It as n,w as r}from"./iframe-DJWm_V9f.js";import{a as i,n as a,r as o,t as s}from"./Showcase-Co7HmXDs.js";import{n as c,t as l}from"./CyLockCardRow-DYMvIigp.js";var u,d,f,p,m;function h(){return(h=e((()=>{n(),c(),i(),u=r(),d={title:`Components/CyLock/Card Row`,component:l,decorators:[e=>u.jsx(a,{children:u.jsx(e,{})})],parameters:{design:{type:`figma`,url:`https://www.figma.com/design/7mnDEkJxliYQyZPZDOIWXc/N45-Design-System?node-id=913-39326`},docs:{description:{component:'Which card unlocks a wallet, and how many PIN attempts it has left. Use it on Lock Details.\n\n```tsx\n<CyLockCardRow cardNumber={2} walletName="Main Wallet" attemptsLeft={2} />\n```'}}},args:{cardNumber:2,walletName:`Main Wallet`,attemptsLeft:2,locked:!0},argTypes:{cardNumber:{control:`inline-radio`,options:[1,2,3,4]},attemptsLeft:{control:`inline-radio`,options:[0,1,2,3]}}},f={},p={parameters:{controls:{disable:!0}},render:()=>u.jsxs(o,{children:[u.jsxs(s,{title:`Locked`,direction:`column`,gap:12,children:[u.jsx(l,{attemptsLeft:2}),u.jsx(l,{attemptsLeft:0,attemptsLabel:`No attempts left`})]}),u.jsx(s,{title:`Unlocked`,direction:`column`,children:u.jsx(l,{attemptsLeft:3,locked:!1,supportingCopy:`Card 2 unlocked Main Wallet`})})]})},m=[`Playground`,`Overview`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <Showcase>
      <Group title="Locked" direction="column" gap={12}>
        <CyLockCardRow attemptsLeft={2} />
        <CyLockCardRow attemptsLeft={0} attemptsLabel="No attempts left" />
      </Group>
      <Group title="Unlocked" direction="column">
        <CyLockCardRow attemptsLeft={3} locked={false} supportingCopy="Card 2 unlocked Main Wallet" />
      </Group>
    </Showcase>
  ),
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as Overview,f as Playground,m as __namedExportsOrder,d as default};