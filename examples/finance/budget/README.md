# budget

Compare budget and actual amounts. Original synthetic data, SXL core 0.2. Monetary fields ending in Cents are integer minor units; currency is USD where applicable.

```sxl
{currency:USD,period:"2026-11",lines:@table(category,budgetCents,actualCents)[
hosting|5000|4200
software|3000|3500
]}
```

**Question:** Which category is over budget?

**Answer:** software
