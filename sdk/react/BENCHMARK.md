# React UI benchmark

Run from `sdk/react` with Node.js and Microsoft Edge installed:

```sh
npm run benchmark
```

The benchmark renders a `VirtualList` backed by one million in-memory order records, checks the initial and end-of-list virtualization windows, and reports the nearest-rank p50/p95 across nine mount and scroll runs. It is a browser component benchmark, not a database query or full application benchmark.

## Recorded run

| Environment | Result |
| --- | ---: |
| Browser | Microsoft Edge 159.0.4402.78, headless |
| OS | Windows 10.0.26300 x64 |
| Node | v22.12.0 |
| Records | 1,000,000 |
| Build dataset in browser | 571 ms |
| Initial list render p50 / p95 | 6.5 / 43.7 ms |
| Jump-to-end render p50 / p95 | 19.3 / 22.2 ms |
| Mounted rows at start / after jump | 31 / 25 |
| Last accessible row | 1,000,000 |

Timing varies with browser, hardware, and background load. The result demonstrates bounded DOM row count for a large in-memory list; it does not demonstrate that an application should fetch one million records into browser memory. Use server-side queries for production data and benchmark your own API/database with representative indexes, network latency, and authorization.

