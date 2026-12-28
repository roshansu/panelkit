// A snippet contains optional component state, then a single JSX expression.
export const catalog = [];
let group = "Data display";
const add = (name, info, controls, source) =>
  catalog.push({ name, group, info, controls, source });
const rows = `const rows = [
 {id:301, name:"Alpine jacket", status:"Active", price:148},
 {id:302, name:"Field notebook", status:"Draft", price:18},
 {id:303, name:"Canvas tote", status:"Active", price:42},
 {id:304, name:"Trail mug", status:"Draft", price:24},
 {id:305, name:"Day pack", status:"Active", price:89}
]`;
add(
  "Table",
  "Search, sort and select products. Switch to phone preview to see labeled rows, then turn off Stacked to compare the compact table.",
  {
    stacked: true,
    pageSize: [3, 2, 5],
    searchable: true,
    sortable: true,
    filters: true,
    bulkActions: true,
  },
  `
${rows}
const [message,setMessage]=useState("")
//view
<UI.Card>
<style>{"@media(max-width:450px){.sample table :is(td,th){padding:10px 4px;font-size:12px}.sample .filters input{width:100%}.sample table .pill{font-size:10px;padding:3px 6px}.sample td b{font-size:12px}.sample .filters{gap:6px}}"}</style>
<UI.Table rows={rows} stacked={p.stacked} searchable={p.searchable} sortable={p.sortable} paginated pageSize={p.pageSize}
 filters={p.filters?[{key:"status",label:"All statuses",options:["Active","Draft"]}]:[]}
 bulkActions={p.bulkActions?[{label:"Select",run:items=>setMessage(items.map(r=>r.name).join(", "))}]:[]}
 columns={[
 {key:"name",label:"Product",render:r=><b>{r.name}</b>},
 {key:"status",label:"Status",render:r=><UI.Badge value={r.status}/>},
 {key:"price",label:"Price",render:r=>"$"+r.price}
 ]} />
{message&&<p style={{padding:16}}>Selected: {message}</p>}
</UI.Card>`,
);
add(
  "Pagination",
  "Move between pages of products. Page numbers in the API start at zero.",
  { pageSize: [2, 1, 3], compact: false },
  `
${rows}
const [page,setPage]=useState(0)
//view
<UI.Widget>{rows.slice(page*p.pageSize,(page+1)*p.pageSize).map(r=><p key={r.id}>{r.name}</p>)}
<UI.Pagination compact={p.compact} page={page} total={rows.length} size={p.pageSize} onChange={setPage}/></UI.Widget>`,
);
add(
  "RelationshipManager",
  "Manage related order items with separate attach, create, edit and detach callbacks. Search and paging changes stay in the query state.",
  { pageSize: [2, 1, 3], allowAttach: true, allowCreate: true, allowDetach: true },
  `
const [items,setItems]=useState([{id:1,name:"Notebook",quantity:2},{id:2,name:"Pencil set",quantity:1},{id:3,name:"Canvas tote",quantity:1}])
const [query,setQuery]=useState({search:"",filters:{},sort:null,page:0,pageSize:p.pageSize})
const [message,setMessage]=useState("")
const matched=items.filter(item=>item.name.toLowerCase().includes(query.search.toLowerCase()))
const ordered=query.sort?[...matched].sort((a,b)=>String(a[query.sort.field]).localeCompare(String(b[query.sort.field]),undefined,{numeric:true})*(query.sort.order==="asc"?1:-1)):matched
const pageRows=ordered.slice(query.page*query.pageSize,(query.page+1)*query.pageSize)
//view
<UI.RelationshipManager title="Items · Order #1042" rows={pageRows} columns={[{key:"name",label:"Item"},{key:"quantity",label:"Quantity"}]} total={matched.length} page={query.page} pageSize={query.pageSize} onQueryChange={setQuery} onAttach={p.allowAttach?()=>setMessage("Choose an existing product to attach."):undefined} onCreate={p.allowCreate?()=>setItems(old=>[...old,{id:Date.now(),name:"New item",quantity:1}]):undefined} onEdit={item=>setMessage("Edit "+item.name)} onDetach={p.allowDetach?item=>setItems(old=>old.filter(row=>row.id!==item.id)):undefined}/>
{message&&<p role="status">{message}</p>}`,
);
add(
  "VirtualList",
  "Scroll through 10,000 rows. Only the visible window and a small buffer mount.",
  { rowHeight: [44, 36, 56], height: [220, 160, 300], overscan: [4, 0, 8] },
  `
const items = Array.from({length:10000},(_,i)=>"Shipment #"+(10001+i))
//view
<UI.Card><UI.VirtualList items={items} height={p.height} rowHeight={p.rowHeight} overscan={p.overscan} renderRow={(name,i)=><div style={{padding:"0 16px",height:"100%",display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:"1px solid var(--line)"}}>{name}<UI.Badge value={i%3?"Paid":"Pending"}/></div>}/></UI.Card>`,
);
add(
  "Avatar",
  "Generate initials from a display name and choose a color palette.",
  {
    name: "Avery Morgan",
    palette: ["Indigo", "Rose", "Forest"],
    size: [52, 36, 72],
  },
  `<UI.Widget><div className="pk-row"><UI.Avatar name={p.name} palette={[{Indigo:"#5745bd",Rose:"#bd3965",Forest:"#08765a"}[p.palette]]} style={{width:p.size,height:p.size,fontSize:p.size/3}}/><b>{p.name}</b></div></UI.Widget>`,
);
add(
  "Badge",
  "Choose the status used to style a compact label.",
  {
    value: ["Active", "Pending", "Draft", "Cancelled", "Shipped"],
    uppercase: false,
  },
  `<UI.Widget><div className="pk-row">Order #1042 <UI.Badge value={p.value} style={{textTransform:p.uppercase?"uppercase":"none"}}/></div></UI.Widget>`,
);
group = "Dashboards";
add(
  "Dashboard",
  "Arrange metrics in a responsive grid. Use a single column for compact layouts.",
  { columns: [2, 1, 3], showTrend: true },
  `<UI.Dashboard style={{gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,max(145px,calc(100% / "+p.columns+" - 18px))),1fr))"}}>{[["Revenue","$8,420"],["Orders","240"],["Customers","112"]].map(([title,value])=><UI.StatCard key={title} title={title} value={value} trend={p.showTrend?<b>+12%</b>:null}/>)}</UI.Dashboard>`,
);
add(
  "Card",
  "Group content and actions in a bordered surface. Try the save action.",
  { heading: "Spring collection", padding: [24, 16, 36], showAction: true },
  `
const [saved,save]=useState(false)
//view
<UI.Card style={{padding:p.padding}}><h2>{p.heading}</h2><p>12 products · Updated today</p>{p.showAction&&<UI.Button className="primary" style={{marginTop:18}} onClick={()=>save(!saved)}>{saved?"Saved ✓":"Save collection"}</UI.Button>}</UI.Card>`,
);
add(
  "Widget",
  "Compose a custom dashboard widget with a progress indicator.",
  { heading: "Monthly target", progress: [68, 25, 50, 92, 100] },
  `<UI.Widget><h2>{p.heading}</h2><progress aria-label={p.heading||"Target"} value={p.progress} max="100" style={{width:"100%",margin:"22px 0 8px",accentColor:p.accent}}/><b>{p.progress}% reached</b></UI.Widget>`,
);
add(
  "StatCard",
  "Combine a formatted metric, change indicator and optional sparkline.",
  { title: "Total revenue", value: "$24,580", sparkline: true, trend: true },
  `<UI.StatCard title={p.title} value={p.value} icon="↗" data={p.sparkline?[5,7,6,10,8,11,9,15]:undefined} trend={p.trend?<><b>+18%</b> vs last month</>:null}/>`,
);
add(
  "Chart",
  "Hover or use the arrow keys to inspect values. Toggle the previous series with Compare.",
  {
    type: ["area", "line", "bar"],
    title: "Weekly sales",
    compare: true,
    currency: ["$", "€", "₹"],
  },
  `<UI.Chart title={p.title} type={p.type} data={[180,320,260,390,360,540,625]} labels={["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]} prior={p.compare?[120,190,255,211,180,305,412]:[]} format={v=>p.currency+v}/>`,
);
add(
  "DonutChart",
  "Select a segment in the legend to inspect its count.",
  { title: "Order status", label: "Orders", includePending: true },
  `
const [selection,setSelection]=useState("Choose a status")
const parts=[{name:"Delivered",n:84,color:p.accent},{name:"Shipped",n:27,color:"#27b38a"},{name:"Pending",n:12,color:"#f3ab43"}]
//view
<><UI.DonutChart title={p.title} label={p.label} data={parts.slice(0,p.includePending?3:2)} onSelect={s=>setSelection(s.name+" · "+s.n)}/><p aria-live="polite">{selection}</p></>`,
);
add(
  "Spark",
  "Embed a miniature chart in a positioned container. Change the series and its width.",
  { pattern: ["Growing", "Steady", "Falling"], width: [260, 180, 330] },
  `<UI.Widget><div style={{isolation:"isolate",position:"relative",width:"100%",maxWidth:p.width,height:100}}><UI.Spark data={{Growing:[1,4,2,6,4,9],Steady:[5,6,5,6,5,6],Falling:[9,8,5,6,3,2]}[p.pattern]} color={p.accent}/></div></UI.Widget>`,
);
group = "Forms";
add(
  "Form",
  "Submit the form to read the values with FormData. Changes stay in this page.",
  { heading: "New product", required: true, submitLabel: "Save product" },
  `
const [result,save]=useState("")
//view
<UI.Widget><h2>{p.heading}</h2><UI.Form onValues={values=>save(String(values.get("product")))}><UI.TextInput name="product" label="Product" required={p.required} defaultValue="Trail mug"/><UI.Button className="primary" style={{marginTop:12}}>{p.submitLabel}</UI.Button></UI.Form>{result&&<output>Saved {result}</output>}</UI.Widget>`,
);
add(
  "TextInput",
  "Enter a value and try the required or disabled states.",
  {
    label: "Email address",
    type: ["email", "text", "password", "number"],
    placeholder: "Type here…",
    required: true,
    disabled: false,
  },
  `<UI.Widget><UI.Form><UI.TextInput name="entry" type={p.type} label={p.label} placeholder={p.placeholder} required={p.required} disabled={p.disabled}/><UI.Button style={{marginTop:12}}>Validate</UI.Button></UI.Form></UI.Widget>`,
);
add(
  "TextArea",
  "Write a note and watch the live character count.",
  { label: "Delivery notes", rows: [4, 2, 6], maxLength: [120, 60, 240] },
  `
const [text,set]=useState("")
//view
<UI.Widget><UI.Form><UI.TextArea label={p.label} rows={p.rows} maxLength={p.maxLength} value={text} onChange={e=>set(e.target.value)}/><output>{text.length} / {p.maxLength}</output></UI.Form></UI.Widget>`,
);
add(
  "Select",
  "Change the initial value or pick a different option from the menu.",
  {
    label: "Visibility",
    initial: ["Active", "Draft", "Archived"],
    disabled: false,
  },
  `
const [status,set]=useState(p.initial)
//view
<UI.Widget><UI.Form><UI.Select label={p.label} options={["Active","Draft","Archived"]} value={status} disabled={p.disabled} onChange={e=>set(e.target.value)}/></UI.Form><UI.Badge value={status}/></UI.Widget>`,
);
add(
  "FileUpload",
  "Choose local files to check size limits. No files leave your device.",
  { label: "Choose files", maxMB: [2, 1, 5, 10], multiple: true },
  `
const [notice,set]=useState("")
//view
<UI.Widget><UI.Form><UI.FileUpload label={p.label} multiple={p.multiple} maxBytes={p.maxMB*1024*1024} onFiles={files=>set(files.map(f=>f.name).join(", "))} onError={set}/></UI.Form><output>{notice||"Up to "+p.maxMB+" MB per file"}</output></UI.Widget>`,
);
add(
  "Repeater",
  "Add, edit and remove rows in a controlled list.",
  { addLabel: "Add size", max: [4, 2, 6] },
  `
const [sizes,set]=useState(["Small","Medium"])
//view
<UI.Widget><UI.Repeater items={sizes} min={1} max={p.max} addLabel={p.addLabel} onChange={set} renderItem={(size,edit,i)=><UI.TextInput aria-label={"Size "+(i+1)} value={size} onChange={e=>edit(e.target.value)}/>}/></UI.Widget>`,
);
add(
  "RichTextEditor",
  "Select text, then apply bold, italic or inline code. The preview renders a limited Markdown subset.",
  { label: "Description", initial: "Our **best** travel mug." },
  `
const [value,set]=useState(p.initial)
//view
<UI.Widget><UI.Form><UI.RichTextEditor name="description" label={p.label} value={value} onChange={set}/></UI.Form></UI.Widget>`,
);
const definitions = `[{id:"name",type:"text",label:"Product",required:true},{id:"size",type:"select",label:"Size",options:["S","M","L"]}]`;
add(
  "FormBuilder",
  "Drag a field or use its arrow controls to reorder it. The form below updates immediately.",
  { preview: true, includeDate: true },
  `
const [fields,set]=useState(${definitions})
//view
<UI.Widget><UI.FormBuilder fields={fields} onChange={set} types={["text","select","number",...(p.includeDate?["date"]:[])]}/>{p.preview&&<UI.Form style={{marginTop:18}}><UI.SchemaFields fields={fields}/></UI.Form>}</UI.Widget>`,
);
add(
  "SchemaFields",
  "Generate inputs from field definitions and inspect the submitted JSON.",
  { includeSize: true, button: "Read values" },
  `
const fields=${definitions}
const [result,set]=useState("")
//view
<UI.Widget><UI.Form onValues={data=>set(JSON.stringify(Object.fromEntries(data)))}><UI.SchemaFields fields={p.includeSize?fields:fields.slice(0,1)}/><UI.Button style={{marginTop:14}}>{p.button}</UI.Button></UI.Form><output>{result}</output></UI.Widget>`,
);
group = "Layout and navigation";
add(
  "AdminPanel",
  "Set up a complete workspace with navigation, branding and metrics. Open the menu on small screens.",
  { brand: "Studio", navigation: true, compact: false },
  `
const [section,set]=useState("Overview")
//view
<UI.AdminPanel theme={p.theme} tokens={tokens} density={p.compact?"Compact":""} brand={p.brand} sidebar={p.navigation?<UI.Sidebar active={section} onSelect={set} items={["Overview","Orders"].map(id=>({id,label:id}))}/>:null} navbar={<UI.Navbar><b>{p.brand}</b> / {section}</UI.Navbar>}><UI.StatCard title={section==="Overview"?"Revenue":"Orders"} value={section==="Overview"?"$8,420":"240"} data={[1,3,2,6,4,9]}/></UI.AdminPanel>`,
);
add(
  "Sidebar",
  "Select a destination to change the active item and the content beside it.",
  { brand: "Studio Supply", showBadge: true },
  `
const [active,set]=useState("Products")
//view
<div style={{display:"flex",gap:16}}><UI.Sidebar style={{position:"static",display:"flex",width:"55%",minHeight:240}} active={active} onSelect={set} items={[{id:"Home",label:p.brand},{id:"Products",label:"Products",badge:p.showBadge?12:null},{id:"Orders",label:"Orders"}]}/><h2>{active}</h2></div>`,
);
add(
  "Navbar",
  "Add navigation actions to a sticky header.",
  { title: "Workspace", action: "Refresh" },
  `
const [count,set]=useState(0)
//view
<UI.Navbar><b>{p.title}</b><UI.Button style={{marginLeft:"auto"}} onClick={()=>set(count+1)}>{p.action} · {count}</UI.Button></UI.Navbar>`,
);
add(
  "Breadcrumbs",
  "Follow the first breadcrumb to switch to the parent section.",
  { parent: "Catalog", current: "Product details", separator: ["›", "/", "→"] },
  `
const [detail,set]=useState(true)
//view
<UI.Widget><UI.Breadcrumbs items={detail?[<button onClick={()=>set(false)}>{p.parent}</button>,p.current]:[p.parent]} separator={p.separator}/>{!detail&&<UI.Button onClick={()=>set(true)}>Open details</UI.Button>}</UI.Widget>`,
);
add(
  "Tabs",
  "Switch sections by clicking a tab or using the left and right arrow keys.",
  { firstTab: "Details", secondTab: "Inventory", thirdTab: true },
  `<UI.Widget><UI.Tabs items={[{id:"a",label:p.firstTab,content:<p>Glazed stoneware mug</p>},{id:"b",label:p.secondTab,content:<p>42 units available</p>},...(p.thirdTab?[{id:"c",label:"Shipping",content:<p>Dispatch in 2 days</p>}]:[])]}/></UI.Widget>`,
);
add(
  "Button",
  "Trigger an action and inspect its disabled and primary states.",
  { label: "Add to cart", primary: true, disabled: false },
  `
const [count,set]=useState(0)
//view
<UI.Widget><div className="pk-row"><UI.Button className={p.primary?"primary":""} disabled={p.disabled} onClick={()=>set(count+1)}>{p.label}</UI.Button><output>{count} items</output></div></UI.Widget>`,
);
add(
  "Icon",
  "Register your own icon component in the panel icon map. Change the symbol or its size.",
  { symbol: ["Star", "Heart", "Diamond"], size: [40, 24, 56] },
  `
const Shape=()=> <span aria-hidden="true" style={{fontSize:p.size,color:p.accent}}>{{Star:"★",Heart:"♥",Diamond:"◆"}[p.symbol]}</span>
//view
<UI.AdminPanel icons={{favorite:Shape}} theme={p.theme} tokens={tokens} style={{padding:24,minHeight:0}}><UI.Widget><UI.Icon name="favorite"/> Favorites</UI.Widget></UI.AdminPanel>`,
);
group = "Feedback";
add(
  "Alert",
  "Present a validation message and dismiss it after correction.",
  { message: "Please enter a product name.", dismissible: true },
  `
const [open,set]=useState(true)
//view
<UI.Widget>{open?<UI.Alert>{p.message}{p.dismissible&&<UI.Button onClick={()=>set(false)}>Dismiss</UI.Button>}</UI.Alert>:<UI.Button onClick={()=>set(true)}>Show alert</UI.Button>}</UI.Widget>`,
);
add(
  "Notification",
  "Show a toast and close it manually or with a timer.",
  { message: "Product saved", duration: [3000, 1500, 0] },
  `
const [open,set]=useState(false)
//view
<><UI.Button className="primary" onClick={()=>set(true)}>Show notification</UI.Button>{open&&<UI.Notification duration={p.duration} onClose={()=>set(false)}>{p.message}</UI.Notification>}</>`,
);
add(
  "Drawer",
  "Open a responsive order summary. Try the phone preview to check the heading, spacing and footer actions.",
  { title: "Order summary", action: "Done" },
  `
const [open,set]=useState(false)
//view
<>
<UI.Button className="primary" onClick={()=>set(true)}>Open drawer</UI.Button>
<UI.Drawer open={open} onClose={()=>set(false)} aria-label={p.title}>
  <UI.Form className="drawerform" heading={p.title} description="2 items · $48.00"
    actions={<UI.Button type="button" className="primary" onClick={()=>set(false)}>{p.action}</UI.Button>}>
    <UI.Badge value="Paid"/>
  </UI.Form>
</UI.Drawer>
</>`,
);
for (const name of ["Modal"]) {
  add(
    name,
    "Open the " +
      name.toLowerCase() +
      " and close it with the button or Escape.",
    { title: "Order summary", action: "Done" },
    `
const [open,set]=useState(false)
//view
<><UI.Button className="primary" onClick={()=>set(true)}>Open ${name.toLowerCase()}</UI.Button><UI.${name} open={open} onClose={()=>set(false)} aria-label={p.title}><div style={{padding:24}}><h2>{p.title}</h2><p>2 items · $48.00</p><UI.Button onClick={()=>set(false)}>{p.action}</UI.Button></div></UI.${name}></>`,
  );
}
add(
  "Confirmation",
  "Request confirmation before archiving a sample record. The change only affects this preview.",
  { title: "Archive product?", confirmLabel: "Archive", cancelLabel: "Keep" },
  `
const [open,set]=useState(false)
const [archived,archive]=useState(false)
//view
<><UI.Button onClick={()=>archived?archive(false):set(true)}>{archived?"Restore product":"Archive product"}</UI.Button><UI.Confirmation open={open} title={p.title} confirmLabel={p.confirmLabel} cancelLabel={p.cancelLabel} onClose={()=>set(false)} onConfirm={()=>{archive(true);set(false)}}>You can restore this item later.</UI.Confirmation></>`,
);
group = "Tools";
add(
  "Calendar",
  "Select a date or move between months. The sample starts in a leap year.",
  { locale: ["en-US", "fr-FR", "de-DE", "ja-JP"], showEvents: true },
  `
const [day,set]=useState("2028-02-18")
//view
<UI.Widget><UI.Calendar locale={p.locale} value={day} onChange={set} events={p.showEvents?[{date:"2028-02-29",title:"Sale"}]:[]}/><output>Selected: {day}</output></UI.Widget>`,
);
add(
  "Kanban",
  "Drag a card between columns or choose its destination from the menu.",
  { firstColumn: "To do", lastColumn: "Done", inProgress: true },
  `
const [items,set]=useState([{id:1,title:"Pack order #301",column:"a"},{id:2,title:"Print label",column:"c"}])
//view
<UI.Kanban items={items} onChange={set} columns={[{id:"a",label:p.firstColumn},...(p.inProgress?[{id:"b",label:"In progress"}]:[]),{id:"c",label:p.lastColumn}]}/>`,
);
add(
  "MediaManager",
  "Preview, select and remove images in memory. Your files are never uploaded.",
  { allowUpload: true, allowRemove: true },
  `
const [items,set]=useState([{id:"initial",name:"Sample artwork",src:"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120"><rect width="240" height="120" fill="#dae9ff"/><circle cx="175" cy="40" r="26" fill="#ffad59"/><path d="M0 100L78 22 160 104 220 62 240 80V120H0" fill="#4149ac"/></svg>')}])
const [selected,pick]=useState("")
function upload(files){
 for(const file of files.filter(f=>/^image\\/(png|jpeg|webp)$/.test(f.type)&&f.size<5000000)){
 const reader=new FileReader()
 reader.onload=()=>set(old=>[...old,{id:crypto.randomUUID(),name:file.name,src:reader.result}])
 reader.readAsDataURL(file)
 }
}
//view
<UI.Widget><style>{".sample input[type=file]{display:block;width:100%;max-width:100%;margin:10px 0}.sample .pk-gallery article{grid-template-columns:minmax(0,1fr)}"}</style><p>PNG, JPEG or WebP under 5 MB</p><UI.MediaManager items={items} onUpload={p.allowUpload?upload:undefined} onRemove={p.allowRemove?item=>{set(items.filter(x=>x!==item));pick("")}:undefined} onSelect={item=>pick(item.name)}/><output>{selected}</output></UI.Widget>`,
);
group = "Commerce UI";
add(
  "StoreBrand",
  "Show a compact store mark, brand name and optional workspace caption.",
  { brand: "Orbit Supply", caption: "Commerce workspace", mark: "◇" },
  `<UI.Widget><UI.StoreBrand brand={p.brand} caption={p.caption} mark={p.mark}/></UI.Widget>`,
);
add(
  "ProductImage",
  "Display a product photo with a safe fallback when the image is missing or unavailable.",
  { alt: "Blue ceramic mug", ratio: ["1 / 1", "4 / 3", "3 / 2"], fit: ["cover", "contain"] },
  `<UI.Widget><UI.ProductImage alt={p.alt} aspectRatio={p.ratio} fit={p.fit} src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='140'%3E%3Crect width='180' height='140' rx='16' fill='%23edf2ff'/%3E%3Cpath d='M55 37h60v52a21 21 0 0 1-21 21H76a21 21 0 0 1-21-21z' fill='%235b66d6'/%3E%3Cpath d='M115 50h8a15 15 0 0 1 0 30h-8' fill='none' stroke='%235b66d6' stroke-width='9'/%3E%3C/svg%3E" style={{width:"min(100%,260px)"}}/></UI.Widget>`,
);
add(
  "Money",
  "Format an amount with locale-aware currency placement and optional compact notation.",
  { value: [24580, 49.95, 1200000], currency: ["USD", "EUR", "INR"], locale: ["en-US", "de-DE", "en-IN"], compact: false },
  `<UI.Widget><h2>Revenue</h2><UI.Money value={p.value} currency={p.currency} locale={p.locale} compact={p.compact} style={{fontSize:32,fontWeight:700}}/></UI.Widget>`,
);
add(
  "StatusBadge",
  "Use familiar commerce status colors or override the inferred tone.",
  { value: ["In stock", "Pending", "Shipped", "Refunded"], tone: ["auto", "success", "warning", "danger", "neutral"] },
  `<UI.Widget><div className="pk-row"><UI.StatusBadge value={p.value} tone={p.tone==="auto"?undefined:p.tone}/><span>Order #1042</span></div></UI.Widget>`,
);
add(
  "PeriodSelector",
  "Offer a compact accessible reporting-period control with custom options.",
  { value: ["30", "7", "14"], label: "Reporting period", showIcon: true },
  `<UI.Widget><UI.PeriodSelector value={p.value} label={p.label} icon={p.showIcon?"◷":undefined} onChange={()=>{}} options={[{value:"7",label:"Last 7 days"},{value:"14",label:"Last 14 days"},{value:"30",label:"Last 30 days"}]}/></UI.Widget>`,
);
add(
  "SelectionToolbar",
  "Place bulk actions beside a selected-row count and a clear-selection control.",
  { count: [3, 1, 12], showArchive: true },
  `
const [message,set]=useState("")
//view
<UI.Widget><UI.SelectionToolbar count={p.count} actions={[{label:"Export selected",tone:"primary",run:()=>set("Export queued")},...(p.showArchive?[{label:"Archive",run:()=>set("Archive queued")}]:[])]} onClear={()=>set("Selection cleared")}/><output>{message}</output></UI.Widget>`,
);
add(
  "CsvExportButton",
  "Export visible rows in the browser with spreadsheet-safe cell escaping.",
  { filename: "products", label: "Export products", rowCount: [3, 1, 5] },
  `${rows}
//view
<UI.Widget><UI.CsvExportButton rows={rows.slice(0,p.rowCount)} columns={[{key:"name",label:"Product"},{key:"price",label:"Price",value:r=>"$"+r.price},{key:"status",label:"Status"}]} filename={p.filename} label={p.label}/><p>Exports the selected sample rows only.</p></UI.Widget>`,
);
add(
  "CommandPalette",
  "Search quick links and commands with arrow keys and Enter.",
  { title: "Quick search", placeholder: "Search store…", showDescription: true },
  `
const [open,set]=useState(false)
const [selected,choose]=useState("")
//view
<><UI.Button className="primary" onClick={()=>set(true)}>Open quick search</UI.Button>{selected&&<p>Selected: {selected}</p>}<UI.CommandPalette open={open} title={p.title} placeholder={p.placeholder} onClose={()=>set(false)} onSelect={item=>choose(item.label)} items={[{id:"orders",label:"Orders",description:p.showDescription?"Review recent sales":undefined,group:"Commerce",keywords:"sales payments"},{id:"products",label:"Products",description:p.showDescription?"Manage catalog and stock":undefined,group:"Commerce",keywords:"inventory sku"},{id:"customers",label:"Customers",group:"People"}]}/></>`,
);
add(
  "SignInPanel",
  "Compose an accessible pending-aware sign-in screen. This preview uses a local callback and sends no credentials.",
  { brand: "Orbit Supply", title: "Sign in to your store", description: true },
  `
const [message,set]=useState("")
//view
<><UI.SignInPanel brand={p.brand} title={p.title} description={p.description?"Authentication is handled by your application backend.":undefined} onSubmit={async ({username})=>{await new Promise(resolve=>setTimeout(resolve,180));set("Local callback received for "+username)}}/><output>{message}</output></>`,
);
add(
  "AdminLoginPage",
  "Show a complete responsive admin sign-in page with customizable branding and async form states.",
  { brand: "Orbit Supply", title: "Sign in to your account", showRemember: true, showForgot: true },
  `
const [message,set]=useState("")
//view
<><UI.AdminLoginPage brand={p.brand} theme={p.theme} tokens={tokens} title={p.title} rememberLabel={p.showRemember?"Remember me":undefined} onForgotPassword={p.showForgot?()=>set("Password recovery is handled by your application."):undefined} onSubmit={async ({username})=>{await new Promise(resolve=>setTimeout(resolve,180));set("Local sign-in callback received for "+username)}}/><output>{message}</output></>`,
);
group = "Hooks";
add(
  "usePanel",
  "Read the current brand and theme from a child inside the panel provider.",
  { brand: "North Studio", showTheme: true },
  `
function Details(){const panel=UI.usePanel();return <UI.Widget><h2>{panel.brand}</h2>{p.showTheme&&<p>Theme: {panel.theme}</p>}</UI.Widget>}
//view
<UI.AdminPanel brand={p.brand} theme={p.theme} tokens={tokens} style={{minHeight:0,padding:20}}><Details/></UI.AdminPanel>`,
);
add(
  "useResource",
  "Fetch an inline JSON fixture. Try refreshing, pausing or simulating an error. Replace the data URL with your API in an app.",
  { delay: [500, 0, 1500], simulateError: false },
  `
const [paused,pause]=useState(false)
const url="data:application/json,"+encodeURIComponent(p.simulateError?"bad json":JSON.stringify({name:"Trail mug",price:24}))
const {data,loading,error,refresh}=UI.useResource(paused?null:url,{delay:p.delay})
//view
<UI.Widget><p aria-live="polite">{paused?"Paused":loading?"Loading…":error?"Could not load product":data?.name+" · $"+data?.price}</p><div className="pk-row"><UI.Button onClick={refresh}>Refresh</UI.Button><UI.Button onClick={()=>pause(!paused)}>{paused?"Resume":"Pause"}</UI.Button></div></UI.Widget>`,
);
