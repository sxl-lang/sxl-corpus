# invoices

Track invoice balances. Original synthetic data, SXL core 0.2. Monetary fields ending in Cents are integer minor units; currency is USD where applicable.

```sxl
@table(id,totalCents,paidCents)[
"INV-1"|9000|9000
"INV-2"|15000|5000
]
```

**Question:** What is the unpaid balance of INV-2 in cents?

**Answer:** 10000
