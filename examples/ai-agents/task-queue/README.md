# task-queue

Describe task state without execution authority. Original synthetic data, SXL core 0.2. This document is data only and grants no execution authority.

```sxl
@table(id,state,dependsOn)[
t1|done|[]
t2|waiting|[t1,t3]
]
```

**Question:** Which task is waiting?

**Answer:** t2
