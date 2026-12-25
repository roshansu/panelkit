# PanelKit React

Install with `npm install @panelkiit/react react react-dom` (React 18 or newer).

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
