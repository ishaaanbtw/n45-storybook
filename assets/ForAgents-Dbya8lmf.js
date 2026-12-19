import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{d as t,o as n,s as r,u as i,w as a}from"./iframe-DJWm_V9f.js";function o(e){let r={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(n,{title:`For AI agents`}),`
`,c.jsx(r.h1,{id:`for-ai-agents`,children:`For AI agents`}),`
`,c.jsx(r.p,{children:`N45 is built to be read by agents as well as people. Point your agent at one of these:`}),`
`,c.jsxs(r.p,{children:[`| | |
| --- | --- |
| `,c.jsx(r.strong,{children:`MCP server`}),` | `,c.jsx(r.code,{children:`http://localhost:6006/mcp`}),` while `,c.jsx(r.code,{children:`npm run storybook`}),` runs. Tools: `,c.jsx(r.code,{children:`docs-list`}),`, `,c.jsx(r.code,{children:`docs-show`}),`, `,c.jsx(r.code,{children:`docs-show-story`}),`, `,c.jsx(r.code,{children:`stories-preview`}),`. The repo's `,c.jsx(r.code,{children:`.mcp.json`}),` registers it for Claude Code. |
| `,c.jsx(r.strong,{children:`Component manifest`}),` | `,c.jsx(r.a,{href:`./manifests/components.json`,children:c.jsx(r.code,{children:`/manifests/components.json`})}),`: every component with its description, props and stories. |
| `,c.jsx(r.strong,{children:`llms.txt`}),` | `,c.jsx(r.a,{href:`./llms.txt`,children:c.jsx(r.code,{children:`/llms.txt`})}),`: a short index of rules and links. |
| `,c.jsx(r.strong,{children:`Rules`}),` | `,c.jsx(r.code,{children:`AGENTS.md`}),` in the repo: hard rules, which component to use for which job, and a screen skeleton. |`]}),`
`,c.jsx(r.h2,{id:`the-rules-in-short`,children:`The rules, in short`}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[`Import only from `,c.jsx(r.code,{children:`@n45/design-system`}),`. Never rebuild a component that exists.`]}),`
`,c.jsxs(r.li,{children:[`Tokens, never raw values: `,c.jsx(r.code,{children:`colors.*`}),`, `,c.jsx(r.code,{children:`spacing[*]`}),`, `,c.jsx(r.code,{children:`radius.*`}),`, `,c.jsx(r.code,{children:`iconSize.*`}),`.`]}),`
`,c.jsxs(r.li,{children:[`All copy through `,c.jsx(r.code,{children:`<Text variant>`}),`. Dark screens on `,c.jsx(r.code,{children:`colors.background.base`}),`.`]}),`
`,c.jsxs(r.li,{children:[`One primary `,c.jsx(r.code,{children:`Button`}),` per screen, usually in an `,c.jsx(r.code,{children:`ActionFooter`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=a(),i(),r()})))()}l();export{s as default};