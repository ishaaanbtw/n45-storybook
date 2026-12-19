import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{F as n,It as r,P as i,w as a}from"./iframe-DJWm_V9f.js";import{a as o,i as s,r as c,t as l}from"./Showcase-Co7HmXDs.js";import{n as u,t as d}from"./Alert-BWMbBjex.js";var f,p,m,h,g,_,v;function y(){return(y=e((()=>{r(),n(),u(),o(),f=a(),p=358,m={title:`Components/Feedback/Alert`,component:d,parameters:{design:{type:`figma`,url:`https://www.figma.com/design/7mnDEkJxliYQyZPZDOIWXc/N45-Design-System?node-id=851-8287`},docs:{description:{component:'A static callout for something the user should know on this screen. For messages that come and go after an action, use Snackbar.\n\n```tsx\n<Alert status="warning" message="Back up your PIN somewhere safe." />\n```'}}},decorators:[e=>f.jsx(i,{style:{width:p},children:f.jsx(e,{})})],args:{type:`inline`,status:`info`,message:`Back up your PIN somewhere safe.`,title:`New wallet setup`,emphasis:`Wallet names cannot be changed once created.`,showEmphasis:!0},argTypes:{type:{control:`inline-radio`,options:[`inline`,`card`,`cardWithTitle`]},status:{control:`inline-radio`,options:[`info`,`warning`,`neutral`,`success`,`error`]},icon:{control:`text`}}},h={},g={alignItems:`stretch`,width:p},_={decorators:[e=>f.jsx(e,{})],parameters:{controls:{disable:!0}},render:()=>f.jsxs(c,{children:[f.jsxs(l,{title:`Status`,direction:`column`,gap:24,children:[f.jsx(s,{label:`Info`,style:g,children:f.jsx(d,{status:`info`,message:`Network fees are higher than usual.`})}),f.jsx(s,{label:`Warning`,style:g,children:f.jsx(d,{status:`warning`,message:`Back up your PIN somewhere safe.`})}),f.jsx(s,{label:`Success`,style:g,children:f.jsx(d,{status:`success`,message:`Wallet backed up on all 4 cards.`})}),f.jsx(s,{label:`Error`,style:g,children:f.jsx(d,{status:`error`,message:`Card 2 could not be read. Try again.`})}),f.jsx(s,{label:`Neutral`,style:g,children:f.jsx(d,{status:`neutral`,message:`Prices update every 30 seconds.`})})]}),f.jsxs(l,{title:`Cards`,direction:`column`,gap:24,children:[f.jsx(s,{label:`Card`,style:g,children:f.jsx(d,{type:`card`,message:`You are about to create a new wallet on your X0 cards.`,emphasis:`Wallet names cannot be changed once created.`})}),f.jsx(s,{label:`Card with title`,style:g,children:f.jsx(d,{type:`cardWithTitle`,title:`New wallet setup`,message:`You are about to create a new wallet on your X0 cards.`,emphasis:`Wallet names cannot be changed once created.`})})]})]})},v=[`Playground`,`Overview`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  decorators: [(S) => <S />],
  parameters: { controls: { disable: true } },
  render: () => (
    <Showcase>
      <Group title="Status" direction="column" gap={24}>
        <Specimen label="Info" style={full}><Alert status="info" message="Network fees are higher than usual." /></Specimen>
        <Specimen label="Warning" style={full}><Alert status="warning" message="Back up your PIN somewhere safe." /></Specimen>
        <Specimen label="Success" style={full}><Alert status="success" message="Wallet backed up on all 4 cards." /></Specimen>
        <Specimen label="Error" style={full}><Alert status="error" message="Card 2 could not be read. Try again." /></Specimen>
        <Specimen label="Neutral" style={full}><Alert status="neutral" message="Prices update every 30 seconds." /></Specimen>
      </Group>
      <Group title="Cards" direction="column" gap={24}>
        <Specimen label="Card" style={full}>
          <Alert type="card" message="You are about to create a new wallet on your X0 cards." emphasis="Wallet names cannot be changed once created." />
        </Specimen>
        <Specimen label="Card with title" style={full}>
          <Alert type="cardWithTitle" title="New wallet setup" message="You are about to create a new wallet on your X0 cards." emphasis="Wallet names cannot be changed once created." />
        </Specimen>
      </Group>
    </Showcase>
  ),
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as Overview,h as Playground,v as __namedExportsOrder,m as default};