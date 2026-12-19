import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{F as n,It as r,Lt as i,P as a,Rt as o,w as s}from"./iframe-DJWm_V9f.js";import{c,n as l,r as u,t as d,u as f}from"./Text-C9EFN7nF.js";import{n as p,t as m}from"./Pressable-BGWdYNJk.js";import{n as h,r as g,t as _}from"./Icon-Dyfgsf75.js";import{a as v,i as y,n as b,r as x,t as S}from"./Showcase-Co7HmXDs.js";var C,w,T;function E(){return(E=e((()=>{C=t(r()),p(),n(),f(),_(),w=s(),T=({checked:e,defaultChecked:t=!1,onChange:n,allowUncheck:r,disabled:i,style:o,...s})=>{let[l,u]=C.useState(t),d=e??l;return w.jsx(m,{accessibilityRole:`radio`,accessibilityState:{checked:d,disabled:!!i},"aria-checked":d,disabled:i,hitSlop:10,onPress:()=>{let t=!r||!d;t!==d&&(e===void 0&&u(t),n?.(t))},...s,style:[{alignSelf:`flex-start`,opacity:i?.4:1},o],children:w.jsx(a,{style:{width:24,height:24,alignItems:`center`,justifyContent:`center`},children:d?w.jsx(h,{name:`check_circle`,variant:`fill`,size:24,color:c.icon.accent}):w.jsx(a,{style:{width:20,height:20,borderRadius:10,borderWidth:1.5,borderColor:c.icon.secondary}})})})}})))()}var D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{i(),D=t(r()),n(),E(),d(),v(),O=s(),o(),{fn:k}=__STORYBOOK_MODULE_TEST__,A={title:`Components/Selection/Radio`,component:T,parameters:{design:{type:`figma`,url:`https://www.figma.com/design/7mnDEkJxliYQyZPZDOIWXc/N45-Design-System?node-id=886-17844`},docs:{description:{component:"A round control for picking one option from a group, or for acknowledging a warning with `allowUncheck`.\n\n```tsx\n<Radio checked={network === 'ethereum'} onChange={() => setNetwork('ethereum')} accessibilityLabel=\"Ethereum\" />\n```"}}},args:{onChange:k(),accessibilityLabel:`I understand the risk`,allowUncheck:!0}},j={},M={parameters:{controls:{disable:!0}},render:()=>O.jsx(x,{children:O.jsxs(S,{title:`States`,children:[O.jsx(y,{label:`Unselected`,children:O.jsx(T,{checked:!1,accessibilityLabel:`Unselected`})}),O.jsx(y,{label:`Selected`,children:O.jsx(T,{checked:!0,accessibilityLabel:`Selected`})}),O.jsx(y,{label:`Disabled`,children:O.jsx(T,{checked:!0,disabled:!0,accessibilityLabel:`Disabled`})})]})})},N={parameters:{controls:{disable:!0}},render:()=>{let[e,t]=D.useState(`Ethereum`);return O.jsx(b,{children:[`Ethereum`,`Arbitrum`,`Base`].map(n=>O.jsxs(a,{style:{flexDirection:`row`,alignItems:`center`,justifyContent:`space-between`,paddingVertical:14},children:[O.jsx(l,{variant:`bodySmMedium`,children:n}),O.jsx(T,{checked:e===n,onChange:()=>t(n),accessibilityLabel:n})]},n))})}},P={parameters:{controls:{disable:!0}},render:()=>O.jsx(b,{children:[`I understand this address is new to my wallet`,`I have checked the address on my X0`].map(e=>O.jsxs(a,{style:{flexDirection:`row`,alignItems:`center`,gap:16,paddingVertical:14},children:[O.jsx(T,{allowUncheck:!0,accessibilityLabel:e}),O.jsx(l,{variant:`bodySmRegular`,style:{flex:1},children:e})]},e))})},F=[`Playground`,`Overview`,`SingleChoice`,`Acknowledge`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <Showcase>
      <Group title="States">
        <Specimen label="Unselected"><Radio checked={false} accessibilityLabel="Unselected" /></Specimen>
        <Specimen label="Selected"><Radio checked accessibilityLabel="Selected" /></Specimen>
        <Specimen label="Disabled"><Radio checked disabled accessibilityLabel="Disabled" /></Specimen>
      </Group>
    </Showcase>
  ),
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => {
    const [network, setNetwork] = useState('Ethereum');
    return (
      <Phone>
        {['Ethereum', 'Arbitrum', 'Base'].map((n) => (
          <View key={n} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 14 }}>
            <Text variant="bodySmMedium">{n}</Text>
            <Radio checked={network === n} onChange={() => setNetwork(n)} accessibilityLabel={n} />
          </View>
        ))}
      </Phone>
    );
  },
}`,...N.parameters?.docs?.source},description:{story:`One choice from a group. Selecting one clears the others.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <Phone>
      {['I understand this address is new to my wallet', 'I have checked the address on my X0'].map((t) => (
        <View key={t} style={{ flexDirection: 'row', alignItems: 'center', gap: 16, paddingVertical: 14 }}>
          <Radio allowUncheck accessibilityLabel={t} />
          <Text variant="bodySmRegular" style={{ flex: 1 }}>{t}</Text>
        </View>
      ))}
    </Phone>
  ),
}`,...P.parameters?.docs?.source},description:{story:`Acknowledgement rows: a second tap clears the radio.`,...P.parameters?.docs?.description}}}})))()}I();export{P as Acknowledge,M as Overview,j as Playground,N as SingleChoice,F as __namedExportsOrder,A as default};