import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{F as n,It as r,P as i,w as a}from"./iframe-DJWm_V9f.js";import{c as o,n as s,r as c,t as l,u}from"./Text-C9EFN7nF.js";import{a as d,i as f,n as p,r as m,t as h}from"./Showcase-Co7HmXDs.js";import{n as g,t as _}from"./BulletListItem-CebzuhYr.js";function v(){return(v=e((()=>{g()})))()}var y,b;function x(){return(x=e((()=>{r(),n(),u(),l(),v(),y=a(),b=({heading:e,showHeading:t=!0,items:n,children:r,style:a})=>y.jsxs(i,{style:[{gap:16,alignSelf:`stretch`},a],children:[t&&!!e&&y.jsx(s,{variant:`labelLgSemibold`,color:o.text.tertiary,accessibilityRole:`header`,children:e}),y.jsxs(i,{style:{gap:8},accessibilityRole:`list`,children:[n?.map(({key:e,...t},n)=>y.jsx(_,{...t},e??`${n}`)),r]})]})})))()}var S,C,w,T,E;function D(){return(D=e((()=>{r(),x(),v(),d(),S=a(),C={title:`Components/Content/Bullet List`,component:b,parameters:{design:{type:`figma`,url:`https://www.figma.com/design/7mnDEkJxliYQyZPZDOIWXc/N45-Design-System?node-id=884-14181`},docs:{description:{component:`A short list with an optional heading, for requirements, tips and checklists.

\`\`\`tsx
<BulletList heading="PIN requirements" items={[{ text: '4 to 8 characters' }]} />
\`\`\``}}},decorators:[e=>S.jsx(p,{children:S.jsx(e,{})})],args:{heading:`PIN requirements`,showHeading:!0,items:[{text:`4 to 8 characters`},{text:`Letters and numbers allowed`},{text:`Avoid repeating digits like 1111`}]},argTypes:{children:{control:!1}}},w={},T={parameters:{controls:{disable:!0}},render:()=>S.jsx(m,{children:S.jsxs(h,{direction:`column`,gap:40,children:[S.jsx(f,{label:`Requirements`,style:{alignItems:`stretch`},children:S.jsx(b,{heading:`PIN requirements`,items:[{text:`4 to 8 characters`},{text:`Letters and numbers allowed`}]})}),S.jsx(f,{label:`Checklist`,style:{alignItems:`stretch`},children:S.jsx(b,{heading:`Before you start`,items:[{marker:`check`,color:`success`,text:`X0 Vault is charged`},{marker:`check`,color:`success`,text:`All four X1 cards are with you`},{marker:`check`,color:`neutral`,text:`You are somewhere private`}]})}),S.jsx(f,{label:`Steps`,style:{alignItems:`stretch`},children:S.jsxs(b,{children:[S.jsx(_,{marker:`number`,number:`1.`,color:`neutral`,text:`Open the Cypherock app`}),S.jsx(_,{marker:`number`,number:`2.`,color:`neutral`,text:`Connect your X0 Vault`}),S.jsx(_,{marker:`number`,number:`3.`,color:`neutral`,text:`Tap a card when asked`})]})})]})})},E=[`Playground`,`Overview`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <Showcase>
      <Group direction="column" gap={40}>
        <Specimen label="Requirements" style={{ alignItems: 'stretch' }}>
          <BulletList heading="PIN requirements" items={[{ text: '4 to 8 characters' }, { text: 'Letters and numbers allowed' }]} />
        </Specimen>
        <Specimen label="Checklist" style={{ alignItems: 'stretch' }}>
          <BulletList
            heading="Before you start"
            items={[
              { marker: 'check', color: 'success', text: 'X0 Vault is charged' },
              { marker: 'check', color: 'success', text: 'All four X1 cards are with you' },
              { marker: 'check', color: 'neutral', text: 'You are somewhere private' },
            ]}
          />
        </Specimen>
        <Specimen label="Steps" style={{ alignItems: 'stretch' }}>
          <BulletList>
            <BulletListItem marker="number" number="1." color="neutral" text="Open the Cypherock app" />
            <BulletListItem marker="number" number="2." color="neutral" text="Connect your X0 Vault" />
            <BulletListItem marker="number" number="3." color="neutral" text="Tap a card when asked" />
          </BulletList>
        </Specimen>
      </Group>
    </Showcase>
  ),
}`,...T.parameters?.docs?.source}}}})))()}D();export{T as Overview,w as Playground,E as __namedExportsOrder,C as default};