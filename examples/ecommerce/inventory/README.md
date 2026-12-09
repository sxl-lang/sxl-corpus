# inventory

Identify stock shortages. Original synthetic data, SXL core 0.2. Monetary fields ending in Cents are integer minor units; currency is USD where applicable.

```sxl
@table(sku,available,reorderPoint)[
"SKU-1"|0|5
"SKU-2"|12|4
]
```

**Question:** Which SKU is below its reorder point?

**Answer:** SKU-1
