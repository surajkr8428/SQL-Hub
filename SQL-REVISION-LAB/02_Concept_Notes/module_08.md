# Module 08: Analytical Window Functions

---

## A. CONCEPT EXPLANATION

### 1. What are Window Functions?
Window functions compute aggregate values across a set of table rows that are logically related to the current row (called a "window frame").
**Crucial Difference from `GROUP BY`**:
- `GROUP BY` collapses individual rows into a single summary group row.
- **Window Functions** perform calculations across row subsets while **retaining individual row identities**!

### 2. Main Categories of Window Functions
- **Ranking Functions**:
  - `ROW_NUMBER()`: Assigns a unique sequential integer (1, 2, 3, 4) regardless of ties.
  - `RANK()`: Assigns ranks with gaps for ties (1, 1, 3, 4).
  - `DENSE_RANK()`: Assigns ranks without gaps for ties (1, 1, 2, 3).
  - `NTILE(n)`: Splits partitioned rows into `n` bucket numbers.
- **Value / Navigation Functions**:
  - `LAG(col, offset)`: Accesses data from a previous row.
  - `LEAD(col, offset)`: Accesses data from a subsequent row.
  - `FIRST_VALUE(col)` / `LAST_VALUE(col)`: Returns the first/last value in the window.
- **Aggregate Window Functions**:
  - `SUM(col) OVER(...)`: Running totals.
  - `AVG(col) OVER(...)`: Moving averages.

### 3. Window Frames (`ROWS BETWEEN`)
Specifies the exact sliding boundary of rows included in the window calculation relative to the current row.

---

## B. SYNTAX

```sql
SELECT 
    column_name,
    partition_column,
    WINDOW_FUNCTION() OVER (
        PARTITION BY partition_column
        ORDER BY sort_column DESC
        ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
    ) AS calculated_window_alias
FROM table_name;
```

---

## C. PRACTICAL EXAMPLES

### Example 1: Basic — Ranking Functions Comparison
```sql
-- Rank employees by salary within each department using ROW_NUMBER, RANK, and DENSE_RANK
SELECT 
    department_id,
    first_name || ' ' || last_name AS employee_name,
    salary,
    ROW_NUMBER() OVER (PARTITION BY department_id ORDER BY salary DESC) AS row_num,
    RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS rnk,
    DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS dense_rnk
FROM employees
WHERE department_id IS NOT NULL;
```
**Line-by-line Explanation:**
- Line 6: `PARTITION BY department_id` resets ranking counts per department. `ORDER BY salary DESC` sorts salaries highest first.
- Note behavior on ties (e.g., Bob Jones $95k vs Hannah Abbott $95k in Dept 1):
  - `ROW_NUMBER()` assigns 2 and 3.
  - `RANK()` assigns 2 and 2, skipping to 4 for the next.
  - `DENSE_RANK()` assigns 2 and 2, moving to 3 for the next.

**Expected Output:**
| department_id | employee_name | salary | row_num | rnk | dense_rnk |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Alice Smith | 135000.00 | 1 | 1 | 1 |
| 1 | Bob Jones | 95000.00 | 2 | 2 | 2 |
| 1 | Hannah Abbott | 95000.00 | 3 | 2 | 2 |

---

### Example 2: Intermediate — Lead / Lag Date Trend Analysis
```sql
-- Calculate days elapsed between consecutive orders for each customer
SELECT 
    customer_id,
    order_id,
    order_date,
    LAG(order_date, 1) OVER (PARTITION BY customer_id ORDER BY order_date ASC) AS prev_order_date,
    CAST(JULIANDAY(order_date) - JULIANDAY(LAG(order_date, 1) OVER (PARTITION BY customer_id ORDER BY order_date ASC)) AS INT) AS days_since_last_order
FROM orders;
```
**Line-by-line Explanation:**
- Line 6: `LAG(order_date, 1)` looks back 1 row within the customer partition to grab the previous order timestamp.
- Line 7: Subtracts previous date from current date to derive days elapsed between purchases.

---

### Example 3: Real-World Business Scenario — Cumulative Running Total & Revenue Contribution
```sql
-- Calculate daily order revenue, running cumulative total revenue, and 3-order moving average
SELECT 
    order_id,
    order_date,
    total_amount,
    SUM(total_amount) OVER (
        ORDER BY order_date ASC 
        ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
    ) AS cumulative_running_total,
    ROUND(AVG(total_amount) OVER (
        ORDER BY order_date ASC 
        ROWS BETWEEN 2 PRECEDING AND CURRENT ROW
    ), 2) AS moving_avg_3_orders
FROM orders
WHERE status = 'Completed';
```
**Line-by-line Explanation:**
- Line 6-9: `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` sums all preceding order amounts up to the current row (Running Total).
- Line 10-13: `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW` calculates a 3-period moving average.

---

## D. COMMON MISTAKES

### 1. Using Window Functions in WHERE Clause
- **Mistake**: `SELECT employee_id FROM employees WHERE ROW_NUMBER() OVER (ORDER BY salary DESC) <= 3;`
- **Why it fails**: Window functions execute at Step 5.5 (after `WHERE` and `GROUP BY`).
- **Fix**: Wrap query in a CTE or Subquery and filter on the alias in the outer query!
```sql
WITH RankedSalary AS (
    SELECT employee_id, salary,
           DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk
    FROM employees
)
SELECT * FROM RankedSalary WHERE rnk <= 3;
```

### 2. Confusing `RANK()` and `DENSE_RANK()`
- **Mistake**: Using `RANK()` for top N problems when ties exist.
- **Why it matters**: `RANK()` skips ranks (e.g., 1, 2, 2, 4), meaning `WHERE rnk <= 3` might return fewer items than intended if ties occur!

---

## E. QUICK REVISION

- **Difference Chart**:
  - `ROW_NUMBER()` -> 1, 2, 3, 4 (No ties)
  - `RANK()` -> 1, 2, 2, 4 (Ties with gaps)
  - `DENSE_RANK()` -> 1, 2, 2, 3 (Ties without gaps)
- **LAG / LEAD**:
  - `LAG(col, offset)`: Fetch value from N rows before.
  - `LEAD(col, offset)`: Fetch value from N rows after.
- **Interview Question**: *"How do you find the 2nd highest salary in SQL using Window Functions?"*
  - **Answer**:
```sql
WITH Ranked AS (
    SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) as rnk
    FROM employees
)
SELECT DISTINCT salary FROM Ranked WHERE rnk = 2;
```
