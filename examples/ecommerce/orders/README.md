# orders

Represent nested order lines. Original synthetic data, SXL core 0.2. Monetary fields ending in Cents are integer minor units; currency is USD where applicable.

```sxl
{id:"ORD-1",currency:USD,lines:@table(sku,quantity,unitCents)[
"SKU-1"|2|1200
"SKU-2"|1|800
]}
```

**Question:** What is the order total in cents before tax?

**Answer:** 3200
