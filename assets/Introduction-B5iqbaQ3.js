import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{d as t,o as n,s as r,u as i,w as a}from"./iframe-DJWm_V9f.js";function o(e){let r={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(n,{title:`Introduction`}),`
`,c.jsx(r.h1,{id:`n45-design-system`,children:`N45 Design System`}),`
`,c.jsxs(r.p,{children:[`N45 is the design system behind Cypherock's apps: dark, precise and calm. This Storybook is the coded version of the `,c.jsx(r.a,{href:`https://www.figma.com/design/7mnDEkJxliYQyZPZDOIWXc/N45-Design-System`,rel:`nofollow`,children:`N45 Figma library`}),`. Every component here is a working `,c.jsx(r.strong,{children:`React Native`}),` component that runs on iOS, Android and the web.`]}),`
`,c.jsx(r.h2,{id:`whats-inside`,children:`What's inside`}),`
`,c.jsxs(r.p,{children:[`| Section | What you'll find |
| --- | --- |
| `,c.jsx(r.strong,{children:`Foundations`}),` | Colours (palette → semantic → component tokens), typography, spacing, radius, icon sizes, elevation |
| `,c.jsx(r.strong,{children:`Components`}),` | Every component from Figma, with all its variants, live controls, usage notes and a link to its Figma source |
| `,c.jsx(r.strong,{children:`Icons`}),` | All 751 icons in fill and unfilled styles, searchable |`]}),`
`,c.jsx(r.h2,{id:`install`,children:`Install`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-bash`,children:`npm install @n45/design-system react-native-svg
`})}),`
`,c.jsxs(r.p,{children:[`Load the fonts `,c.jsx(r.strong,{children:`Host Grotesk`}),` and `,c.jsx(r.strong,{children:`Plus Jakarta Sans`}),` (Google Fonts). On native, register them per weight as `,c.jsx(r.code,{children:`HostGrotesk-Regular | Medium | SemiBold | Bold`}),` and `,c.jsx(r.code,{children:`PlusJakartaSans-…`}),`, for example with `,c.jsx(r.code,{children:`expo-font`}),`.`]}),`
`,c.jsx(r.h2,{id:`use`,children:`Use`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-tsx`,children:`import { Button, Text, Icon, colors, spacing } from '@n45/design-system';

export function Empty() {
  return (
    <View style={{ padding: spacing[4], gap: spacing[3], backgroundColor: colors.background.base }}>
      <Icon name="wallet" variant="unfilled" size="xl" color={colors.icon.secondary} />
      <Text variant="headingMdSemibold">No wallets yet</Text>
      <Text variant="bodySmRegular" color={colors.text.secondary}>Add one to get started.</Text>
      <Button label="Add wallet" leftIcon="add" fullWidth onPress={addWallet} />
    </View>
  );
}
`})}),`
`,c.jsx(r.h2,{id:`principles`,children:`Principles`}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.strong,{children:`Tokens, never hex.`}),` Use `,c.jsx(r.code,{children:`colors.*`}),`, `,c.jsx(r.code,{children:`spacing[*]`}),`, `,c.jsx(r.code,{children:`radius.*`}),`. Semantic tokens say what a colour is for, so a redesign changes one file.`]}),`
`,c.jsxs(r.li,{children:[c.jsxs(r.strong,{children:[`One `,c.jsx(r.code,{children:`<Text>`}),` for all copy.`]}),` Pick a `,c.jsx(r.code,{children:`variant`}),`; it maps one-to-one to a Figma text style.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.strong,{children:`Props mirror Figma.`}),` A Figma property `,c.jsx(r.code,{children:`Type=Secondary`}),` is `,c.jsx(r.code,{children:`type="secondary"`}),` in code; `,c.jsx(r.code,{children:`Show Right Arrow`}),` is `,c.jsx(r.code,{children:`showRightArrow`}),`.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.strong,{children:`Figma is the source of truth.`}),` Each component's page links to its Figma node. Tokens and icons are generated from Figma by scripts in `,c.jsx(r.code,{children:`scripts/`}),`.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`for-ai-agents`,children:`For AI agents`}),`
`,c.jsxs(r.p,{children:[`When generating UI with N45: import only from `,c.jsx(r.code,{children:`@n45/design-system`}),`; build screens from these components; use `,c.jsx(r.code,{children:`colors`}),`/`,c.jsx(r.code,{children:`spacing`}),`/`,c.jsx(r.code,{children:`radius`}),` tokens for anything custom; choose icons by name from the Icons gallery; keep screens dark (`,c.jsx(r.code,{children:`colors.background.base`}),`). Each component's docs page lists every prop with its type and description.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=a(),i(),r()})))()}l();export{s as default};