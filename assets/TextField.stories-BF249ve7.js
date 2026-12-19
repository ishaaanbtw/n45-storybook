import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{F as n,It as r,Lt as i,P as a,Rt as o,w as s}from"./iframe-DJWm_V9f.js";import{n as c,t as l}from"./TextField-BSAG2YUb.js";import{a as u,i as d,n as f,r as p,t as m}from"./Showcase-Co7HmXDs.js";var h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{i(),r(),n(),c(),u(),h=s(),o(),{fn:g}=__STORYBOOK_MODULE_TEST__,_=343,v=({label:e,children:t})=>h.jsx(d,{label:e,style:{width:_,alignItems:`stretch`},children:t}),y=[e=>h.jsx(a,{style:{width:_},children:h.jsx(e,{})})],b={title:`Components/Inputs/Text Field`,component:l,parameters:{design:{type:`figma`,url:`https://www.figma.com/design/7mnDEkJxliYQyZPZDOIWXc/N45-Design-System?node-id=50-17826`},docs:{description:{component:'Free-text entry for amounts, names, addresses and passwords. Also comes as a search bar and a multi-line text area.\n\n```tsx\n<TextField label="Amount" placeholder="0.00" rightText="ETH" value={amount} onChangeText={setAmount} />\n```'}}},args:{label:`Amount`,placeholder:`0.00`,rightText:`ETH`,type:`field`,keyboardType:`decimal-pad`,onChangeText:g()},argTypes:{type:{control:`inline-radio`,options:[`field`,`searchBar`,`textArea`]},status:{control:`inline-radio`,options:[`none`,`error`,`success`,`warning`,`incomplete`]},forceState:{control:`select`,options:[void 0,`default`,`focused`,`filled`,`disabled`,`readOnly`,`error`,`success`,`warning`,`loading`,`permissionDenied`,`incomplete`,`expiredSession`,`characterCount`,`overLimit`,`required`,`search`]},leftIcon:{control:`text`},rightIcon:{control:`text`}}},x={decorators:y},S={parameters:{controls:{disable:!0}},render:()=>h.jsxs(p,{children:[h.jsxs(m,{title:`Types`,children:[h.jsx(v,{label:`Field`,children:h.jsx(l,{label:`Amount`,placeholder:`0.00`,rightText:`ETH`})}),h.jsx(v,{label:`Password`,children:h.jsx(l,{label:`Password`,placeholder:`Enter password`,secure:!0})}),h.jsx(v,{label:`Search bar`,children:h.jsx(l,{type:`searchBar`,placeholder:`Search tokens`})}),h.jsx(v,{label:`Text area`,children:h.jsx(l,{type:`textArea`,label:`Note`,placeholder:`Add a note for this transfer`})})]}),h.jsxs(m,{title:`States`,children:[h.jsx(v,{label:`Focused`,children:h.jsx(l,{label:`Amount`,placeholder:`0.00`,rightText:`ETH`,forceState:`focused`})}),h.jsx(v,{label:`Error`,children:h.jsx(l,{label:`Amount`,defaultValue:`4.2`,rightText:`ETH`,status:`error`,helperText:`Not enough ETH. Balance is 1.204`})}),h.jsx(v,{label:`Success`,children:h.jsx(l,{label:`Wallet name`,defaultValue:`Savings`,status:`success`,helperText:`Name is available`})}),h.jsx(v,{label:`Loading`,children:h.jsx(l,{label:`Recipient`,defaultValue:`vitalik.eth`,loading:!0})}),h.jsx(v,{label:`Read only`,children:h.jsx(l,{label:`Network`,defaultValue:`Ethereum`,readOnly:!0})}),h.jsx(v,{label:`Disabled`,children:h.jsx(l,{label:`Amount`,placeholder:`0.00`,rightText:`ETH`,disabled:!0})})]})]})},C={decorators:y,args:{label:`Wallet name`,placeholder:`Name your wallet`,rightText:void 0,keyboardType:`default`,showCharacterCount:!0,maxLength:20,defaultValue:`Cold storage`,helperText:`Only you can see this`}},w={decorators:y,args:{label:`Referral code`,placeholder:`Enter code`,rightText:void 0,keyboardType:`default`,applyLabel:`Apply`,onApply:g(),onDismiss:g()}},T={parameters:{controls:{disable:!0}},render:()=>h.jsxs(f,{gap:20,children:[h.jsx(l,{label:`Recipient`,placeholder:`Address or ENS name`}),h.jsx(l,{label:`Amount`,placeholder:`0.00`,rightText:`ETH`,keyboardType:`decimal-pad`,helperText:`Balance 1.204 ETH`}),h.jsx(l,{type:`textArea`,label:`Note`,placeholder:`Optional`})]})},E=[`Playground`,`Overview`,`CharacterCount`,`WithApply`,`Form`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{ decorators: sized }`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <Showcase>
      <Group title="Types">
        <Field label="Field"><TextField label="Amount" placeholder="0.00" rightText="ETH" /></Field>
        <Field label="Password"><TextField label="Password" placeholder="Enter password" secure /></Field>
        <Field label="Search bar"><TextField type="searchBar" placeholder="Search tokens" /></Field>
        <Field label="Text area"><TextField type="textArea" label="Note" placeholder="Add a note for this transfer" /></Field>
      </Group>
      <Group title="States">
        <Field label="Focused"><TextField label="Amount" placeholder="0.00" rightText="ETH" forceState="focused" /></Field>
        <Field label="Error"><TextField label="Amount" defaultValue="4.2" rightText="ETH" status="error" helperText="Not enough ETH. Balance is 1.204" /></Field>
        <Field label="Success"><TextField label="Wallet name" defaultValue="Savings" status="success" helperText="Name is available" /></Field>
        <Field label="Loading"><TextField label="Recipient" defaultValue="vitalik.eth" loading /></Field>
        <Field label="Read only"><TextField label="Network" defaultValue="Ethereum" readOnly /></Field>
        <Field label="Disabled"><TextField label="Amount" placeholder="0.00" rightText="ETH" disabled /></Field>
      </Group>
    </Showcase>
  ),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  decorators: sized,
  args: { label: 'Wallet name', placeholder: 'Name your wallet', rightText: undefined, keyboardType: 'default', showCharacterCount: true, maxLength: 20, defaultValue: 'Cold storage', helperText: 'Only you can see this' },
}`,...C.parameters?.docs?.source},description:{story:`Live counter: type past 20 characters to see the over-limit state.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  decorators: sized,
  args: { label: 'Referral code', placeholder: 'Enter code', rightText: undefined, keyboardType: 'default', applyLabel: 'Apply', onApply: fn(), onDismiss: fn() },
}`,...w.parameters?.docs?.source},description:{story:`An inline Apply action, for codes and quick confirms.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <Phone gap={20}>
      <TextField label="Recipient" placeholder="Address or ENS name" />
      <TextField label="Amount" placeholder="0.00" rightText="ETH" keyboardType="decimal-pad" helperText="Balance 1.204 ETH" />
      <TextField type="textArea" label="Note" placeholder="Optional" />
    </Phone>
  ),
}`,...T.parameters?.docs?.source},description:{story:`A short form: fields stack 20px apart at phone width.`,...T.parameters?.docs?.description}}}})))()}D();export{C as CharacterCount,T as Form,S as Overview,x as Playground,w as WithApply,E as __namedExportsOrder,b as default};