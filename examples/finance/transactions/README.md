# transactions

Exchange ledger entries in integer cents. Original synthetic data, SXL core 0.2. Monetary fields ending in Cents are integer minor units; currency is USD where applicable.

```sxl
@table(id,amountCents,currency)[
"TX-1"|12500|USD
"TX-2"|-2500|USD
]
```

**Question:** What is the net amount in cents?

**Answer:** 10000
