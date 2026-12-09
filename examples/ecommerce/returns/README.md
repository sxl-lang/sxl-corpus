# returns

Track return decisions. Original synthetic data, SXL core 0.2. Monetary fields ending in Cents are integer minor units; currency is USD where applicable.

```sxl
{order:"ORD-2",returns:@table(sku,approved,reason)[
"SKU-1"|true|Damaged
"SKU-2"|false|"Outside window"
]}
```

**Question:** Which SKU has an approved return?

**Answer:** SKU-1
