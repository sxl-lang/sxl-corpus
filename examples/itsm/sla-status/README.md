# sla-status

Monitor response targets. Original synthetic data, SXL core 0.2. 

```sxl
@table(id,targetMinutes,elapsedMinutes)[
"INC-201"|60|75
"INC-202"|120|40
]
```

**Question:** Which incident exceeds its target?

**Answer:** INC-201
