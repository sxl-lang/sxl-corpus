# products

Exchange product catalog data. Original synthetic data, SXL core 0.2. Monetary fields ending in Cents are integer minor units; currency is USD where applicable.

```sxl
@table(sku,name,priceCents)[
"SKU-1"|"Café mug"|1200
"SKU-2"|"Tea | infuser"|800
]
```

**Question:** Which SKU costs 800 cents?

**Answer:** SKU-2
