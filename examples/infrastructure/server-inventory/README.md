# server-inventory

Compare server capacity and availability. Original synthetic data, SXL core 0.2.

```sxl
@table(hostname,cpu,ramGB,status)[
web01|8|32|online
db01|16|64|offline
]
```

**Question:** Which server is offline?

**Answer:** db01
