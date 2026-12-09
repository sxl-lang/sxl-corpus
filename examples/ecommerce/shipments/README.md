# shipments

Track shipment state. Original synthetic data, SXL core 0.2. Monetary fields ending in Cents are integer minor units; currency is USD where applicable.

```sxl
@table(id,status,tracking)[
S1|delivered|"000123"
S2|pending|null
]
```

**Question:** Which shipment has no tracking number?

**Answer:** S2
