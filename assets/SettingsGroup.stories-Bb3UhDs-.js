import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{It as n,Lt as r,Rt as i,w as a}from"./iframe-DJWm_V9f.js";import{a as o,n as s}from"./Showcase-Co7HmXDs.js";import{n as c,t as l}from"./SettingsGroup-m1AFjLGJ.js";var u,d,f,p,m,h;function g(){return(g=e((()=>{r(),u=t(n()),c(),o(),d=a(),i(),{fn:f}=__STORYBOOK_MODULE_TEST__,p={title:`Components/Lists/Settings Group`,component:l,parameters:{design:{type:`figma`,url:`https://www.figma.com/design/7mnDEkJxliYQyZPZDOIWXc/N45-Design-System?node-id=884-13080`},docs:{description:{component:`A rounded card of related settings rows, separated by dividers. Use one per block on a Settings screen.

\`\`\`tsx
<SettingsGroup items={[
  { variant: 'toggle', icon: 'lock', title: 'App lock', toggleValue: on, onToggleChange: setOn },
]} />
\`\`\``}}},decorators:[e=>d.jsx(s,{children:d.jsx(e,{})})],argTypes:{items:{control:!1},children:{control:!1}}},m={render:function(){let[e,t]=u.useState(!0);return d.jsx(l,{items:[{variant:`toggle`,icon:`lock`,title:`App lock`,subtitle:`Ask for authentication on open.`,toggleValue:e,onToggleChange:t},{variant:`chevron`,icon:`fingerprint`,title:`Set passcode`,subtitle:`Used to unlock the app.`,onPress:f()},{variant:`value`,icon:`information`,title:`Lock after`,value:`1 minute`,onPress:f()}]})}},h=[`Playground`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [on, setOn] = useState(true);
    return (
      <SettingsGroup
        items={[
          { variant: 'toggle', icon: 'lock', title: 'App lock', subtitle: 'Ask for authentication on open.', toggleValue: on, onToggleChange: setOn },
          { variant: 'chevron', icon: 'fingerprint', title: 'Set passcode', subtitle: 'Used to unlock the app.', onPress: fn() },
          { variant: 'value', icon: 'information', title: 'Lock after', value: '1 minute', onPress: fn() },
        ]}
      />
    );
  },
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as Playground,h as __namedExportsOrder,p as default};