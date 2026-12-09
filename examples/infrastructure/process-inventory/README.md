# process-inventory

Inspect process resource consumption. Original synthetic data, SXL core 0.2.

```sxl
@table(pid,name,memoryMB)[
101|nginx|42
202|postgres|256
]
```

**Question:** Which process uses the most memory?

**Answer:** postgres
