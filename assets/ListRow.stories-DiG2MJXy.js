import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{It as n,Lt as r,Rt as i,w as a}from"./iframe-DJWm_V9f.js";import{n as o,t as s}from"./palette-Ch22DBqY.js";import{a as c,n as l,r as u,t as d}from"./Showcase-Co7HmXDs.js";import{i as f,n as p,r as m}from"./ListRow-BSLrvYwm.js";import{n as h,t as g}from"./coins-CYxmX3e5.js";import{n as _,t as v}from"./SettingsGroup-m1AFjLGJ.js";function y(){return(y=e((()=>{_()})))()}var b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{r(),b=t(n()),m(),g(),y(),c(),s(),x=a(),i(),{fn:S}=__STORYBOOK_MODULE_TEST__,C={title:`Components/Lists/List Row`,component:p,parameters:{design:{type:`figma`,url:`https://www.figma.com/design/7mnDEkJxliYQyZPZDOIWXc/N45-Design-System?node-id=886-16854`},docs:{description:{component:'One row for every list in the app: assets, accounts, wallets, transactions, options, details and settings. Pick a `type`, then a `variant` within it.\n\n```tsx\n<ListRow type="asset" image={btc} title="Bitcoin" value="0.21 BTC" onPress={open} />\n```'}}},decorators:[e=>x.jsx(l,{children:x.jsx(e,{})})],args:{type:`asset`,variant:`balanceTrailing`,title:`Bitcoin`,subtitle:`0.2140 BTC`,value:`0.2140 BTC`,valueSecondary:`$12,430.25`,image:h.bitcoin,onPress:S()},argTypes:{type:{control:`select`,options:Object.keys(f)},variant:{control:`select`,options:[...new Set(Object.values(f).flat())]},changeDirection:{control:`inline-radio`,options:[`up`,`down`,`flat`]},icon:{control:`text`},image:{control:!1},leading:{control:!1},trailing:{control:!1}}},w={},T={parameters:{controls:{disable:!0}},render:()=>x.jsxs(u,{children:[x.jsxs(d,{title:`Assets`,direction:`column`,gap:8,children:[x.jsx(p,{type:`asset`,variant:`balance`,image:h.bitcoin,title:`Bitcoin`,subtitle:`0.2140 BTC`}),x.jsx(p,{type:`asset`,variant:`balanceTrailing`,image:h.ethereum,title:`Ethereum`,value:`3.12 ETH`,valueSecondary:`$9,840.12`}),x.jsx(p,{type:`asset`,variant:`market`,coinColor:o.crypto.bitcoin,coinSymbol:`₿`,title:`Bitcoin`,ticker:`BTC`,subtitle:`24h vol $48.2B`,value:`$61,420`,change:`+2.4%`}),x.jsx(p,{type:`asset`,variant:`market`,coinColor:o.crypto.ethereum,coinSymbol:`Ξ`,title:`Ethereum`,ticker:`ETH`,subtitle:`24h vol $21.7B`,value:`$3,154`,change:`-0.6%`,changeDirection:`down`}),x.jsx(p,{type:`asset`,variant:`market`,coinColor:o.crypto.tether,coinSymbol:`₮`,title:`Tether`,ticker:`USDT`,subtitle:`24h vol $62.1B`,value:`$1.00`,change:`0.0%`,changeDirection:`flat`})]}),x.jsxs(d,{title:`Wallets`,direction:`column`,gap:8,children:[x.jsx(p,{type:`wallet`,variant:`primary`,title:`Main wallet`,value:`$12,430.25`,valueSecondary:`26 assets`,onMorePress:S()}),x.jsx(p,{type:`wallet`,variant:`found`,title:`Wallet 5`,subtitle:`Found on card 4`,value:`$4,250.80`,valueSecondary:`14 assets`})]}),x.jsxs(d,{title:`Transactions`,direction:`column`,gap:0,children:[x.jsx(p,{type:`transaction`,variant:`swap`,title:`Swap`,subtitle:`BTC → ETH`,value:`-0.021 BTC`,valueSecondary:`$1,280.00`}),x.jsx(p,{type:`transaction`,variant:`receive`,icon:`arrow_down`,title:`Received`,subtitle:`From bc1q…ynyq`,value:`+0.021 BTC`,valueSecondary:`$1,280.00`})]}),x.jsxs(d,{title:`Accounts`,direction:`column`,gap:8,children:[x.jsx(p,{type:`account`,variant:`selected`,title:`Bitcoin 1`,badge:`Native SegWit`,subtitle:`bc1q…ynyq`,value:`$1,240.00`}),x.jsx(p,{type:`account`,variant:`default`,title:`Bitcoin 2`,badge:`Taproot`,subtitle:`bc1p…8kd2`,value:`$0.00`})]}),x.jsxs(d,{title:`Details`,direction:`column`,gap:0,children:[x.jsx(p,{type:`detail`,title:`From`,value:`Main wallet`}),x.jsx(p,{type:`detail`,title:`Network fee`,value:`0.00012 BTC`,valueSecondary:`$7.40`})]}),x.jsx(d,{title:`Option`,direction:`column`,children:x.jsx(p,{type:`option`,icon:`add_circle`,title:`Create a new wallet`,subtitle:`Generates a new secret recovery phrase.`})})]})},E={parameters:{controls:{disable:!0}},render:function(){let[e,t]=b.useState(!0);return x.jsxs(v,{children:[x.jsx(p,{type:`settings`,variant:`toggle`,icon:`lock`,title:`App lock`,subtitle:`Ask for authentication on open.`,toggleValue:e,onToggleChange:t}),x.jsx(p,{type:`settings`,variant:`chevron`,icon:`fingerprint`,title:`Set passcode`,subtitle:`Used to unlock the app.`,onPress:S()}),x.jsx(p,{type:`settings`,variant:`value`,icon:`information`,title:`Lock after`,value:`1 minute`,onPress:S()})]})}},D={parameters:{controls:{disable:!0}},render:function(){let[e,t]=b.useState({a:!0,b:!1}),n=(n,r,i,a,o)=>x.jsx(p,{type:`account`,variant:e[n]?`selected`:`default`,title:r,badge:i,subtitle:a,value:o,onPress:()=>t(e=>({...e,[n]:!e[n]}))},n);return x.jsxs(d,{direction:`column`,gap:8,children:[n(`a`,`Bitcoin 1`,`Native SegWit`,`bc1q…ynyq`,`$1,240.00`),n(`b`,`Bitcoin 2`,`Taproot`,`bc1p…8kd2`,`$0.00`)]})}},O=[`Playground`,`Overview`,`Settings`,`SelectAccounts`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <Showcase>
      <Group title="Assets" direction="column" gap={8}>
        <ListRow type="asset" variant="balance" image={sampleCoins.bitcoin} title="Bitcoin" subtitle="0.2140 BTC" />
        <ListRow type="asset" variant="balanceTrailing" image={sampleCoins.ethereum} title="Ethereum" value="3.12 ETH" valueSecondary="$9,840.12" />
        <ListRow type="asset" variant="market" coinColor={palette.crypto.bitcoin} coinSymbol="₿" title="Bitcoin" ticker="BTC" subtitle="24h vol $48.2B" value="$61,420" change="+2.4%" />
        <ListRow type="asset" variant="market" coinColor={palette.crypto.ethereum} coinSymbol="Ξ" title="Ethereum" ticker="ETH" subtitle="24h vol $21.7B" value="$3,154" change="-0.6%" changeDirection="down" />
        <ListRow type="asset" variant="market" coinColor={palette.crypto.tether} coinSymbol="₮" title="Tether" ticker="USDT" subtitle="24h vol $62.1B" value="$1.00" change="0.0%" changeDirection="flat" />
      </Group>
      <Group title="Wallets" direction="column" gap={8}>
        <ListRow type="wallet" variant="primary" title="Main wallet" value="$12,430.25" valueSecondary="26 assets" onMorePress={fn()} />
        <ListRow type="wallet" variant="found" title="Wallet 5" subtitle="Found on card 4" value="$4,250.80" valueSecondary="14 assets" />
      </Group>
      <Group title="Transactions" direction="column" gap={0}>
        <ListRow type="transaction" variant="swap" title="Swap" subtitle="BTC → ETH" value="-0.021 BTC" valueSecondary="$1,280.00" />
        <ListRow type="transaction" variant="receive" icon="arrow_down" title="Received" subtitle="From bc1q…ynyq" value="+0.021 BTC" valueSecondary="$1,280.00" />
      </Group>
      <Group title="Accounts" direction="column" gap={8}>
        <ListRow type="account" variant="selected" title="Bitcoin 1" badge="Native SegWit" subtitle="bc1q…ynyq" value="$1,240.00" />
        <ListRow type="account" variant="default" title="Bitcoin 2" badge="Taproot" subtitle="bc1p…8kd2" value="$0.00" />
      </Group>
      <Group title="Details" direction="column" gap={0}>
        <ListRow type="detail" title="From" value="Main wallet" />
        <ListRow type="detail" title="Network fee" value="0.00012 BTC" valueSecondary="$7.40" />
      </Group>
      <Group title="Option" direction="column">
        <ListRow type="option" icon="add_circle" title="Create a new wallet" subtitle="Generates a new secret recovery phrase." />
      </Group>
    </Showcase>
  ),
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: function Render() {
    const [on, setOn] = useState(true);
    return (
      <SettingsGroup>
        <ListRow type="settings" variant="toggle" icon="lock" title="App lock" subtitle="Ask for authentication on open." toggleValue={on} onToggleChange={setOn} />
        <ListRow type="settings" variant="chevron" icon="fingerprint" title="Set passcode" subtitle="Used to unlock the app." onPress={fn()} />
        <ListRow type="settings" variant="value" icon="information" title="Lock after" value="1 minute" onPress={fn()} />
      </SettingsGroup>
    );
  },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: function Render() {
    const [sel, setSel] = useState<Record<string, boolean>>({ a: true, b: false });
    const row = (k: string, title: string, badge: string, subtitle: string, value: string) => (
      <ListRow
        key={k} type="account" variant={sel[k] ? 'selected' : 'default'} title={title} badge={badge} subtitle={subtitle} value={value}
        onPress={() => setSel((s) => ({ ...s, [k]: !s[k] }))}
      />
    );
    return (
      <Group direction="column" gap={8}>
        {row('a', 'Bitcoin 1', 'Native SegWit', 'bc1q…ynyq', '$1,240.00')}
        {row('b', 'Bitcoin 2', 'Taproot', 'bc1p…8kd2', '$0.00')}
      </Group>
    );
  },
}`,...D.parameters?.docs?.source}}}})))()}k();export{T as Overview,w as Playground,D as SelectAccounts,E as Settings,O as __namedExportsOrder,C as default};