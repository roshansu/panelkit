# PanelKit React

Install with `npm install @panelkiit/react react react-dom` (React 18 or newer).

Import the stylesheet once. The following component runs entirely in React state. Reloading resets the list.

```jsx
import { useState } from 'react'
import { AdminPanel, Dashboard, StatCard, Chart, Widget,
  Table, Form, TextInput, Select, Button } from '@panelkiit/react'
import '@panelkiit/react/styles.css'

export default function CatalogAdmin() {
  const [rows, setRows] = useState([
    {id: 1, name: 'Notebook', category: 'Paper'},
    {id: 2, name: 'Pencil', category: 'Tools'}
  ])
  return (
    <AdminPanel brand="Studio" theme="light"
      tokens={{accent: '#6255ee', radius: '16px', gap: '16px'}}>
      <main>
        <h1>Catalog</h1>
        <Dashboard>
          <StatCard title="Products" value={rows.length}/>
          <StatCard title="Orders" value={23} data={[2,5,3,7,6]}/>
        </Dashboard>
        <Chart title="Daily orders" type="area" data={[2,5,3,7,6]}
          labels={['Mon','Tue','Wed','Thu','Fri']}/>
        <Widget>
          <Form onValues={data => setRows(old => [...old, {
            id: old.length + 1, name: data.get('name'),
            category: data.get('category')
          }])}>
            <TextInput name="name" label="Product name" required/>
            <Select name="category" label="Category"
              options={['Paper','Tools']}/>
            <Button className="primary">Add product</Button>
          </Form>
          <Table rows={rows} columns={['name','category']}
            searchable sortable paginated pageSize={5}/>
        </Widget>
      </main>
    </AdminPanel>
  )
}
```

## Component guide

- Compose AdminPanel with sidebar and navbar slots, or provide your own layout. Sidebar accepts items, active and onSelect. Use Breadcrumbs and controlled or uncontrolled Tabs for navigation.
- Set theme to dark or light, density to Compact, and tokens for accent, on, link, paper, ink, bg, text, mute, line, soft, radius, gap, padding, side and font. Include units for CSS lengths. Use icons to map navigation IDs, menu, separator, sort and close to React components. Add scoped styles after styles.css. Use classes to add classes to Card, Widget, Sidebar, Dashboard, Navbar and Button.
- Dashboard lays out StatCard components. Chart supports nonnegative area, line and bar data with optional prior data and label formatters. DonutChart takes segments with name, n and color. Use Avatar, Badge, Spark and Card separately.
- Table expects stable row IDs or a rowKey function. Define columns as property names or objects with key, label, value and render. Supply filters with key, label and options. Bulk actions have label and run(selectedRows) and apply only to the current page. For remote data supply onSort, pass already paged rows and pair with Pagination.
- Form calls onValues with FormData. TextInput, TextArea and Select support ordinary React input props. FileUpload reports files through onFiles. Validate files and permissions on the server. Repeater edits controlled arrays. RichTextEditor edits Markdown for bold, italic and inline code with an escaped preview.
- Use Modal, Drawer and Confirmation with open and onClose. Notification accepts duration in milliseconds and onClose. Alert announces errors.
- Calendar uses local YYYY-MM-DD strings. Kanban items carry id, column and title. FormBuilder edits a field array that SchemaFields renders. MediaManager delegates uploading, selecting and removing through callbacks. The host owns persistence and authorization.

See the [working gallery](https://github.com/roshansu/panelkit/blob/main/sdk/react/gallery.jsx) and [reference types](https://github.com/roshansu/panelkit/blob/main/sdk/react/index.d.ts). The gallery imports the local build. In your project import @panelkiit/react and its stylesheet.

## Server pagination

```jsx
import {useResource, Pagination, VirtualList} from '@panelkiit/react'
import {useState} from 'react'

export function Catalog(){
 const [page,setPage]=useState(0)
 const {data,loading,error,refresh}=useResource('/api/products?page='+page+'&size=50')
 if(error)return <button onClick={refresh}>Retry</button>
 if(loading)return <p>Loading…</p>
 return <>
  <VirtualList items={data.rows} height={320} rowHeight={40} renderRow={item=><b>{item.name}</b>}/>
  <Pagination page={page} size={50} total={data.total} onChange={setPage}/>
 </>
}
```

Supply a same-origin JSON endpoint returning rows and total. Pages start at zero. Enforce permissions, sort allowlists and page limits on the server. Pass {delay:150} as the second hook argument to debounce searches, change revision or call refresh after writes. Use null to pause. The hook cancels superseded requests. VirtualList requires fixed pixel heights. Style the rendered rows in your application.


## Responsive forms and records in the local SDK

Pass `stacked` to Table for labeled rows at widths up to 760px. String column labels become mobile field labels. Columns with custom React labels use their key. Sorting remains available above the records. Omit the prop to retain horizontal scrolling.

Use Form with `className="drawerform"` inside Drawer. The optional heading, description and actions slots keep the field area separate from the controls. Actions sit at the bottom on tall screens and follow the fields when the content needs to scroll.

```jsx
<Drawer aria-label="New coupon" onClose={close}>
  <Form className="drawerform" heading="New coupon"
    description="Choose a code and discount."
    onValues={save}
    actions={<>
      <Button type="button" onClick={close}>Cancel</Button>
      <Button className="primary" type="submit">Save coupon</Button>
    </>}>
    <SchemaFields fields={fields} />
  </Form>
</Drawer>
```

Run `npm run build` in the SDK after editing React source. Reinstall the local file dependency in consuming apps with `npm ci`, then rebuild each app.


Enable a safe CSV download from all filtered rows supplied to Table before client pagination with `exportable`. Column labels become the header row, and cell values are quoted. Formula-leading values are escaped before download.

```jsx
<Table rows={products} columns={["name", "sku", "price"]}
  searchable sortable exportable exportFilename="products.csv" />
```

Table also accepts viewKey to enable Save view and Reset view. Scope it to account, tenant and resource. Browser local storage preserves search, filters and sort. See the Queries, exports & audit guide for backend query and audit APIs.
