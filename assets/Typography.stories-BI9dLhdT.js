import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{F as n,It as r,P as i,w as a}from"./iframe-DJWm_V9f.js";import{a as o,c as s,n as c,o as l,r as u,s as d,t as f,u as p}from"./Text-C9EFN7nF.js";var m,h,g,_;function v(){return(v=e((()=>{r(),n(),f(),p(),o(),m=a(),h={title:`Foundations/Typography`,parameters:{layout:`padded`,controls:{disable:!0},docs:{description:{component:'Two families: **Host Grotesk** for numbers, headings and labels; **Plus Jakarta Sans** for body copy, captions and overlines.\n\nEach Figma text style is a `variant` of `<Text>`:\n\n```tsx\nimport { Text, colors } from \'@n45/design-system\';\n<Text variant="headingLgBold">Portfolio</Text>\n<Text variant="bodySmRegular" color={colors.text.secondary}>Updated just now</Text>\n```\n\nOn iOS/Android, bundle the font files named `HostGrotesk-<Weight>` and `PlusJakartaSans-<Weight>` (e.g. with expo-font); `<Text>` picks the right one.'}}}},g={render:()=>m.jsx(i,{style:{gap:20},children:Object.keys(l).map(e=>{let t=l[e];return m.jsxs(i,{style:{flexDirection:`row`,alignItems:`center`,gap:24,borderBottomWidth:1,borderColor:s.border.subtle,paddingBottom:16},children:[m.jsxs(i,{style:{width:240},children:[m.jsx(c,{variant:`captionSemibold`,children:e}),m.jsx(c,{variant:`captionRegular`,color:s.text.secondary,children:d[e]}),m.jsx(c,{variant:`captionRegular`,color:s.text.tertiary,children:`${t.fontFamily} ${t.fontWeight} · ${t.fontSize}/${t.lineHeight??`auto`}${t.letterSpacing?` · ${t.letterSpacing}`:``}`})]}),m.jsx(c,{variant:e,style:{flex:1},children:e.startsWith(`numeric`)?`$12,480.50`:`Your keys, your crypto`})]},e)})})},_=[`Scale`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => (
    <View style={{ gap: 20 }}>
      {(Object.keys(typography) as TypographyVariant[]).map((v) => {
        const t = typography[v] as { fontFamily: string; fontWeight: string; fontSize: number; lineHeight?: number; letterSpacing?: number };
        return (
          <View key={v} style={{ flexDirection: 'row', alignItems: 'center', gap: 24, borderBottomWidth: 1, borderColor: colors.border.subtle, paddingBottom: 16 }}>
            <View style={{ width: 240 }}>
              <Text variant="captionSemibold">{v}</Text>
              <Text variant="captionRegular" color={colors.text.secondary}>{typographyFigmaNames[v]}</Text>
              <Text variant="captionRegular" color={colors.text.tertiary}>{\`\${t.fontFamily} \${t.fontWeight} · \${t.fontSize}/\${t.lineHeight ?? 'auto'}\${t.letterSpacing ? \` · \${t.letterSpacing}\` : ''}\`}</Text>
            </View>
            <Text variant={v} style={{ flex: 1 }}>{v.startsWith('numeric') ? '$12,480.50' : 'Your keys, your crypto'}</Text>
          </View>
        );
      })}
    </View>
  ),
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as Scale,_ as __namedExportsOrder,h as default};