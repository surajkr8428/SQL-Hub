# Module 06: Subqueries, Correlated Queries & CTEs

---

## A. CONCEPT EXPLANATION

### 1. What is a Subquery?
A subquery (or nested query) is a query embedded within another SQL query (`SELECT`, `INSERT`, `UPDATE`, `DELETE`). Subqueries execute first (unless correlated) to feed their results into the outer query.

### 2. Types of Subqueries
- **Scalar Subquery**: Returns a single value (1 row, 1 column). Used with comparison operators (`=`, `>`, `<`).
- **Multi-Row Subquery**: Returns multiple rows (1 column). Used with set operators (`IN`, `ANY`, `ALL`).
- **Multi-Column Subquery**: Returns multiple columns.
- **Correlated Subquery**: An inner query that references a column from the outer query. It evaluates once for *every single row* processed by the outer query.
- **`EXISTS` / `NOT EXISTS`**: Tests for the existence of rows matching subquery conditions. Returns true/false boolean immediately without building full result sets.

### 3. Common Table Expressions (CTEs)
A **CTE** (`WITH` clause) defines a temporary named result set that exists only within the execution scope of a single query.
- **Why use CTEs over Subqueries?**: Improved query readability, modularity, and ability to reference the same temporary dataset multiple times within one query.
- **Recursive CTEs**: A CTE that references itself, used to process hierarchical data structures (like organizational charts or parent-child categories).

---

## B. SYNTAX

### Subquery in WHERE Clause
```sql
SELECT column1 FROM table1
WHERE column2 > (SELECT AVG(column2) FROM table1);
```

### Common Table Expression (CTE) Syntax
```sql
WITH HighValueOrders AS (
    SELECT order_id, customer_id, total_amount
    FROM orders
    WHERE total_amount > 1000.00
),
CustomerSummary AS (
    SELECT customer_id, COUNT(*) AS vip_order_count
    FROM HighValueOrders
    GROUP BY customer_id
)
SELECT c.first_name, c.last_name, cs.vip_order_count
FROM CustomerSummary cs
JOIN customers c ON cs.customer_id = c.customer_id;
```

---

## C. PRACTICAL EXAMPLES

### Example 1: Basic — Scalar Subquery in WHERE Clause
```sql
-- Retrieve all employees who earn more than the company average salary
SELECT employee_id, first_name, last_name, salary
FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees)
ORDER BY salary DESC;
```
**Line-by-line Explanation:**
- Line 4: `(SELECT AVG(salary) FROM employees)` evaluates scalar average ($101,000.00).
- Line 3: Outer query selects employees with salary greater than the calculated scalar average.

---

### Example 2: Intermediate — Correlated Subquery with EXISTS
```sql
-- Find customers who have placed at least one completed order
SELECT c.customer_id, c.first_name, c.last_name, c.city
FROM customers c
WHERE EXISTS (
    SELECT 1 
    FROM orders o 
    WHERE o.customer_id = c.customer_id 
      AND o.status = 'Completed'
);
```
**Line-by-line Explanation:**
- Line 3: `EXISTS` returns true as soon as the inner subquery finds a matching record.
- Line 6: `o.customer_id = c.customer_id` correlates the inner order lookup to the outer customer row currently being evaluated.

---

### Example 3: Real-World Business Scenario — CTE & Recursive Organizational Tree
```sql
-- CTE 1: Calculate customer spend summaries
WITH CustomerSpend AS (
    SELECT customer_id, SUM(total_amount) AS lifetime_spend
    FROM orders
    WHERE status = 'Completed'
    GROUP BY customer_id
),
-- CTE 2: Classify customers into tiers
CustomerTiers AS (
    SELECT 
        customer_id,
        lifetime_spend,
        CASE 
            WHEN lifetime_spend >= 2500.00 THEN 'Platinum'
            WHEN lifetime_spend >= 1000.00 THEN 'Gold'
            ELSE 'Silver'
        END AS tier
    FROM CustomerSpend
)
-- Main Query: Join back to customer profiles
SELECT c.first_name, c.last_name, ct.lifetime_spend, ct.tier
FROM CustomerTiers ct
JOIN customers c ON ct.customer_id = c.customer_id
ORDER BY ct.lifetime_spend DESC;
```
**Line-by-line Explanation:**
- Line 2-7: `CustomerSpend` aggregates total spend per customer.
- Line 9-19: `CustomerTiers` categorizes customers based on spend thresholds using a `CASE` statement.
- Line 21-24: Main query formats final client report.

---

## D. COMMON MISTAKES

### 1. Scalar Subquery Returning Multiple Rows
- **Mistake**: `WHERE salary = (SELECT salary FROM employees WHERE department_id = 1)`
- **Why it fails**: If department 1 has multiple employees, subquery returns multiple rows, breaking scalar equality (`=`) operator!
- **Fix**: Use `IN` instead of `=`.

### 2. Poor Performance of Correlated Subqueries vs JOINs
- **Mistake**: Using correlated subqueries over millions of rows.
- **Why it fails**: Correlated subqueries execute N times (once per outer row), leading to $O(N \times M)$ complexity!
- **Fix**: Rewrite correlated subqueries as `JOIN` statements or CTEs with `GROUP BY`.

---

## E. QUICK REVISION

- **Subquery Types**: Scalar (1 value), Multi-row (`IN`), Correlated (references outer row).
- **EXISTS vs IN**: `EXISTS` is faster for large datasets because it short-circuits evaluation on first match.
- **CTE Advantage**: Makes complex code clean, reusable, and readable.
- **Interview Question**: *"When should you use a CTE instead of a Subquery?"*
  - **Answer**: Use a CTE when you need to modularize long queries, reuse a temporary result set multiple times, or build recursive queries.
