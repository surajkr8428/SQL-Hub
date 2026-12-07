# Module 04: Group Summaries & Data Aggregations

---

## A. CONCEPT EXPLANATION

### 1. Data Aggregation Fundamentals
Aggregate functions summarize multiple rows of data into a single scalar value. They are the backbone of data reporting, business metrics (KPIs), and executive summary dashboards.

### 2. Standard Aggregate Functions
- `COUNT(*)`: Counts all rows including `NULL` values.
- `COUNT(column)`: Counts non-null entries in the specified column.
- `COUNT(DISTINCT column)`: Counts unique non-null values.
- `SUM(column)`: Calculates total numerical sum of non-null values.
- `AVG(column)`: Calculates arithmetic mean of non-null values.
- `MIN(column)` / `MAX(column)`: Finds minimum or maximum value (works on numbers, dates, and strings).

### 3. `GROUP BY` Mechanics
`GROUP BY` divides table records into distinct groups based on one or more column values, applying aggregate functions independently to each group.

### 4. `WHERE` vs `HAVING`
- `WHERE`: Filters individual rows **before** aggregation happens (Step 2 in logical execution). Cannot contain aggregate functions!
- `HAVING`: Filters aggregated group summaries **after** `GROUP BY` completes (Step 4 in logical execution). Can contain aggregate functions.

---

## B. SYNTAX

```sql
SELECT 
    group_column1,
    group_column2,
    COUNT(*) AS total_records,
    SUM(numeric_column) AS total_sum,
    AVG(numeric_column) AS average_val
FROM table_name
WHERE row_filter_condition
GROUP BY group_column1, group_column2
HAVING group_filter_condition
ORDER BY total_sum DESC;
```

---

## C. PRACTICAL EXAMPLES

### Example 1: Basic — Departmental Salary Summaries
```sql
-- Calculate employee count, average salary, and max salary per department
SELECT 
    department_id,
    COUNT(*) AS employee_count,
    ROUND(AVG(salary), 2) AS avg_salary,
    MAX(salary) AS max_salary
FROM employees
WHERE department_id IS NOT NULL
GROUP BY department_id;
```
**Line-by-line Explanation:**
- Line 2: Includes grouping key `department_id`.
- Line 3-5: Computes count of employees, rounded average salary, and maximum salary per group.
- Line 6: Excludes unassigned employees (`department_id IS NOT NULL`).
- Line 7: Groups table by `department_id`.

**Expected Output:**
| department_id | employee_count | avg_salary | max_salary |
| :--- | :--- | :--- | :--- |
| 1 | 3 | 108333.33 | 135000.00 |
| 2 | 2 | 91000.00 | 110000.00 |
| 3 | 1 | 105000.00 | 105000.00 |
| 5 | 2 | 106500.00 | 125000.00 |

---

### Example 2: Intermediate — Multi-Column Grouping
```sql
-- Analyze order counts and total revenue by customer and order status
SELECT 
    customer_id,
    status,
    COUNT(order_id) AS total_orders,
    SUM(total_amount) AS revenue
FROM orders
GROUP BY customer_id, status
ORDER BY customer_id ASC, revenue DESC;
```
**Line-by-line Explanation:**
- Line 2-3: Groups by unique combinations of `customer_id` and `status`.
- Line 4-5: Calculates count of orders and sum of revenue per combination.

**Expected Output:**
| customer_id | status | total_orders | revenue |
| :--- | :--- | :--- | :--- |
| 1 | Completed | 3 | 3149.96 |
| 2 | Completed | 2 | 1849.49 |
| 3 | Completed | 1 | 384.98 |

---

### Example 3: Real-World Business Scenario — High-Volume Customer Analytics with HAVING
```sql
-- Identify VIP customers who have placed at least 2 completed orders totaling over $500
SELECT 
    customer_id,
    COUNT(order_id) AS completed_orders_count,
    SUM(total_amount) AS total_spend
FROM orders
WHERE status = 'Completed'
GROUP BY customer_id
HAVING COUNT(order_id) >= 2 AND SUM(total_amount) > 500.00
ORDER BY total_spend DESC;
```
**Line-by-line Explanation:**
- Line 6: `WHERE status = 'Completed'` filters out pending/cancelled orders *before* grouping.
- Line 7: Groups dataset by `customer_id`.
- Line 8: `HAVING` filters group results to include only customers meeting both order frequency (`>= 2`) and spend (`> 500.00`) criteria.

**Expected Output:**
| customer_id | completed_orders_count | total_spend |
| :--- | :--- | :--- |
| 1 | 3 | 3149.96 |
| 2 | 2 | 1849.49 |

---

## D. COMMON MISTAKES

### 1. Selecting Non-Aggregated Columns outside GROUP BY
- **Mistake**: `SELECT department_id, first_name, AVG(salary) FROM employees GROUP BY department_id;`
- **Why it fails**: `first_name` is neither aggregated nor listed in `GROUP BY`. In standard SQL (and strict SQL modes), this returns an error because the engine does not know which `first_name` to pick for the grouped output!

### 2. Putting Aggregates in WHERE Clause
- **Mistake**: `SELECT customer_id FROM orders WHERE SUM(total_amount) > 1000 GROUP BY customer_id;`
- **Why it fails**: `WHERE` evaluates *before* rows are grouped!
- **Fix**: Move aggregate filters to `HAVING`.

---

## E. QUICK REVISION

- **Rule of Thumb**: Any column in the `SELECT` list that is not wrapped in an aggregate function **MUST** appear in the `GROUP BY` clause.
- **HAVING vs WHERE**:
  - `WHERE` filters individual rows (before grouping).
  - `HAVING` filters aggregated summary groups (after grouping).
- **Interview Question**: *"What is the difference between COUNT(*) and COUNT(column_name)?"*
  - **Answer**: `COUNT(*)` counts total rows in the table/group including NULLs. `COUNT(column_name)` counts only non-null values in that specific column.
