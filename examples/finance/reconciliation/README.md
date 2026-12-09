# reconciliation

Identify unmatched entries. Original synthetic data, SXL core 0.2. Monetary fields ending in Cents are integer minor units; currency is USD where applicable.

```sxl
@table(id,bankId,matched)[
L1|B1|true
L2|null|false
]
```

**Question:** Which ledger entry is unmatched?

**Answer:** L2
