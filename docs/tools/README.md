# Calculator methodology

Use a consistently defined unit in each arm, such as an assigned customer. Count unique buyers once and include everyone assigned regardless of whether they received or opened a message. Use identical observation windows and a consistent net revenue definition that accounts for refunds and discounts. Enter USD for both arms.

| Output | Calculation |
| --- | --- |
| Absolute conversion lift | Treatment buyer rate minus control buyer rate, in percentage points |
| Incremental buyers | Difference in buyer rates multiplied by treatment population |
| Incremental net revenue | Treatment net revenue minus control net revenue scaled to the treatment population |
| Subscription renewal completion | Completed renewals divided by renewals due in the eligible cohort |
| Dunning recovery | Recovered payments divided by eligible failed payments in the defined recovery window |

Treatment and control can differ in size. Negative lift and net revenue are valid. Counts must be whole, nonnegative and within JavaScript’s safe integer range. Denominators must be positive and successes cannot exceed eligible counts. Use consistent units for due and completed renewals and for eligible failures and recoveries. Follow the same initial failed payments across retry attempts to avoid counting a single payment more than once.

With synthetic inputs of 120 buyers and $9,600 net revenue among 1,000 treatment customers versus 100 buyers and $8,000 among 1,000 controls, expect +2 percentage points, +20 estimated buyers and +$1,600. With 80 of 100 renewals and 25 of 50 failed payments recovered, expect 80% completion and 50% recovery.

These are point estimates. Differences may be noisy or biased by assignment problems, incomplete follow-up, or mismatched definitions. Use randomized holdouts, confirm assignment and data quality, and estimate uncertainty separately before making a decision. Incremental net revenue excludes costs unless built into the input definition and should not be treated as incremental profit.
