import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{It as n,w as r}from"./iframe-DJWm_V9f.js";import{a as i,n as a,r as o,t as s}from"./Showcase-Co7HmXDs.js";import{n as c,t as l}from"./CyLockCardAttempts-Dj_RzKOb.js";var u,d,f,p,m,h,g;function _(){return(_=e((()=>{u=t(n()),c(),i(),d=r(),f={title:`Components/CyLock/Card Attempts`,component:l,decorators:[e=>d.jsx(a,{children:d.jsx(e,{})})],parameters:{design:{type:`figma`,url:`https://www.figma.com/design/7mnDEkJxliYQyZPZDOIWXc/N45-Design-System?node-id=925-39914`},docs:{description:{component:"PIN attempts left on each of the four cards. Show it in the PIN sheet only when a card is low, or right after a wrong PIN.\n\n```tsx\n<CyLockCardAttempts cards={[{ attempts: 1, highlight: true }, { attempts: 3 }, { attempts: 3 }, { attempts: 3 }]} />\n```"}}},args:{heading:`Attempts on your cards`}},p={},m={parameters:{controls:{disable:!0}},render:()=>d.jsxs(o,{children:[d.jsx(s,{title:`One card is low`,direction:`column`,children:d.jsx(l,{})}),d.jsx(s,{title:`After a wrong PIN`,direction:`column`,children:d.jsx(l,{heading:`Card 2 has 2 attempts left`,cards:[{attempts:3},{attempts:2,highlight:!0},{attempts:3},{attempts:3}]})})]})},h={render:e=>{let[t,n]=u.useState(1),r=[1,3,2,3];return d.jsx(l,{...e,cards:r.map((e,n)=>({attempts:e,highlight:n+1===t})),onCardPress:n})}},g=[`Playground`,`Overview`,`Interactive`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <Showcase>
      <Group title="One card is low" direction="column">
        <CyLockCardAttempts />
      </Group>
      <Group title="After a wrong PIN" direction="column">
        <CyLockCardAttempts heading="Card 2 has 2 attempts left" cards={[{ attempts: 3 }, { attempts: 2, highlight: true }, { attempts: 3 }, { attempts: 3 }]} />
      </Group>
    </Showcase>
  ),
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const [sel, setSel] = useState<CyLockCardNumber>(1);
    const attempts = [1, 3, 2, 3] as const;
    return (
      <CyLockCardAttempts
        {...args}
        cards={attempts.map((a, i) => ({ attempts: a, highlight: i + 1 === sel }))}
        onCardPress={setSel}
      />
    );
  },
}`,...h.parameters?.docs?.source},description:{story:`Tap a card to highlight it.`,...h.parameters?.docs?.description}}}})))()}_();export{h as Interactive,m as Overview,p as Playground,g as __namedExportsOrder,f as default};