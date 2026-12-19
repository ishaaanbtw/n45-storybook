import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{F as n,It as r,Lt as i,P as a,Rt as o,w as s}from"./iframe-DJWm_V9f.js";import{a as c,i as l,r as u,t as d}from"./Showcase-Co7HmXDs.js";import{n as f,t as p}from"./FilterChip-C8xw0qrF.js";var m,h,g,_,v,y,b;function x(){return(x=e((()=>{i(),r(),n(),f(),c(),m=s(),o(),{fn:h}=__STORYBOOK_MODULE_TEST__,g={title:`Components/Chips & Badges/Filter Chip`,component:p,parameters:{design:{type:`figma`,url:`https://www.figma.com/design/7mnDEkJxliYQyZPZDOIWXc/N45-Design-System?node-id=245-10161`},docs:{description:{component:'A pill that toggles a filter on a list. Use it for filters that can combine; for mutually exclusive views use Segmented Control.\n\n```tsx\n<FilterChip label="Watchlist" active={onlyWatchlist} onChange={setOnlyWatchlist} />\n```'}}},args:{label:`Watchlist`,type:`labelOnly`,onChange:h(),onPress:h()},argTypes:{type:{control:`inline-radio`,options:[`labelOnly`,`iconOnly`]},forceState:{control:`select`,options:[void 0,`inactive`,`active`]},icon:{control:`text`}}},_={},v={parameters:{controls:{disable:!0}},render:()=>m.jsxs(u,{children:[m.jsxs(d,{title:`States`,children:[m.jsx(l,{label:`Inactive`,children:m.jsx(p,{label:`Gainers`,forceState:`inactive`})}),m.jsx(l,{label:`Active`,children:m.jsx(p,{label:`Watchlist`,forceState:`active`})}),m.jsx(l,{label:`Disabled`,children:m.jsx(p,{label:`Losers`,disabled:!0})})]}),m.jsxs(d,{title:`Icon only`,children:[m.jsx(l,{label:`Inactive`,children:m.jsx(p,{type:`iconOnly`,icon:`add`,label:`Add filter`,forceState:`inactive`})}),m.jsx(l,{label:`Active`,children:m.jsx(p,{type:`iconOnly`,icon:`add`,label:`Add filter`,forceState:`active`})})]})]})},y={parameters:{controls:{disable:!0}},render:()=>m.jsxs(a,{style:{flexDirection:`row`,gap:8},children:[m.jsx(p,{type:`iconOnly`,icon:`add`,label:`Add filter`}),m.jsx(p,{label:`Watchlist`,defaultActive:!0}),m.jsx(p,{label:`Gainers`}),m.jsx(p,{label:`Losers`})]})},b=[`Playground`,`Overview`,`FilterBar`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <Showcase>
      <Group title="States">
        <Specimen label="Inactive"><FilterChip label="Gainers" forceState="inactive" /></Specimen>
        <Specimen label="Active"><FilterChip label="Watchlist" forceState="active" /></Specimen>
        <Specimen label="Disabled"><FilterChip label="Losers" disabled /></Specimen>
      </Group>
      <Group title="Icon only">
        <Specimen label="Inactive"><FilterChip type="iconOnly" icon="add" label="Add filter" forceState="inactive" /></Specimen>
        <Specimen label="Active"><FilterChip type="iconOnly" icon="add" label="Add filter" forceState="active" /></Specimen>
      </Group>
    </Showcase>
  ),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <View style={{ flexDirection: 'row', gap: 8 }}>
      <FilterChip type="iconOnly" icon="add" label="Add filter" />
      <FilterChip label="Watchlist" defaultActive />
      <FilterChip label="Gainers" />
      <FilterChip label="Losers" />
    </View>
  ),
}`,...y.parameters?.docs?.source},description:{story:`A filter bar above a token list. Tap chips to combine filters.`,...y.parameters?.docs?.description}}}})))()}x();export{y as FilterBar,v as Overview,_ as Playground,b as __namedExportsOrder,g as default};