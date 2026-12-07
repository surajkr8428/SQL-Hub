# Module 10: Performance Optimization & Real-World Business Analytics

---

## A. CONCEPT EXPLANATION

### 1. Performance Optimization & Query Tuning
Writing correct SQL is only half the battle; senior analysts must write queries that execute efficiently over billions of records.
- **`EXPLAIN` / `EXPLAIN ANALYZE`**: Command used to inspect the Database Query Planner execution tree (Table Scans vs Index Scans, Join Algorithms, Memory sort overhead).
- **SARGability (Search Argument Able)**: A query is SARGable if the database engine can utilize an index to speed up execution.
  - **Non-SARGable Trap**: Wrapping indexed columns in scalar functions (e.g., `WHERE YEAR(hire_date) = 2023` prevents index usage!).
  - **SARGable Equivalent**: `WHERE hire_date BETWEEN '2023-01-01' AND '2023-12-31'`.

### 2. Enterprise Business Analytics KPIs & Metrics
Data Analysts are evaluated on their ability to write queries for core business metrics:
- **Month-over-Month (MoM) & Year-over-Year (YoY) Revenue Growth %**:
  $$\text{MoM Growth \%} = \frac{\text{Current Month Revenue} - \text{Prior Month Revenue}}{\text{Prior Month Revenue}} \times 100$$
- **Customer Churn & Retention Rates**: Proportion of active users who discontinue service over a timeframe.
- **RFM Customer Segmentation**: Scoring clients based on **R**ecency (days since last purchase), **F**requency (total order count), and **M**onetary value (lifetime spend).
- **Conversion Funnel Analysis**: Tracking percentage drop-offs across user journey stages.

---

## B. SYNTAX & PATTERNS

### 1. Classic Nth Highest Salary Pattern
```sql
-- Solution using DENSE_RANK (Preferred)
WITH SalaryRank AS (
    SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) as rnk
    FROM employees
)
SELECT DISTINCT salary FROM SalaryRank WHERE rnk = N;
```

### 2. Deduplication Pattern
```sql
-- Identify and filter out duplicate records using ROW_NUMBER
WITH Deduplicated AS (
    SELECT 
        *,
        ROW_NUMBER() OVER (
            PARTITION BY email 
            ORDER BY signup_date DESC
        ) AS row_seq
    FROM customers
)
SELECT * FROM Deduplicated WHERE row_seq = 1;
```

---

## C. PRACTICAL EXAMPLES

### Example 1: Basic — SARGable Query Tuning
```sql
-- NON-SARGABLE (SLOW - Full Table Scan):
-- SELECT * FROM orders WHERE SUBSTR(order_date, 1, 7) = '2023-05';

-- SARGABLE (FAST - Index Range Scan):
SELECT order_id, customer_id, order_date, total_amount
FROM orders
WHERE order_date >= '2023-05-01' AND order_date <= '2023-05-31';
```
**Line-by-line Explanation:**
- Line 5-7: Replaces scalar function `SUBSTR()` with explicit range comparisons on `order_date`, enabling the database engine to perform an Index Range Scan.

---

### Example 2: Intermediate — Month-over-Month (MoM) Revenue Growth %
```sql
WITH MonthlyRevenue AS (
    SELECT 
        STRFTIME('%Y-%m', order_date) AS order_month,
        SUM(total_amount) AS monthly_revenue
    FROM orders
    WHERE status = 'Completed'
    GROUP BY STRFTIME('%Y-%m', order_date)
)
SELECT 
    order_month,
    monthly_revenue,
    LAG(monthly_revenue, 1) OVER (ORDER BY order_month ASC) AS prev_month_revenue,
    ROUND(
        ((monthly_revenue - LAG(monthly_revenue, 1) OVER (ORDER BY order_month ASC)) / 
        LAG(monthly_revenue, 1) OVER (ORDER BY order_month ASC)) * 100.0, 
        2
    ) AS mom_growth_pct
FROM MonthlyRevenue;
```
**Line-by-line Explanation:**
- Line 2-7: Aggregate total monthly revenue into CTE `MonthlyRevenue`.
- Line 12: Uses `LAG()` to fetch previous month's revenue stream.
- Line 13-17: Computes percentage growth change.

---

### Example 3: Real-World Business Scenario — RFM Customer Segmentation
```sql
WITH CustomerMetrics AS (
    SELECT 
        c.customer_id,
        c.first_name || ' ' || c.last_name AS customer_name,
        CAST(JULIANDAY('2023-07-01') - JULIANDAY(MAX(o.order_date)) AS INT) AS recency_days,
        COUNT(o.order_id) AS frequency,
        COALESCE(SUM(o.total_amount), 0.00) AS monetary
    FROM customers c
    LEFT JOIN orders o ON c.customer_id = o.customer_id AND o.status = 'Completed'
    GROUP BY c.customer_id
),
RFMScores AS (
    SELECT 
        customer_id,
        customer_name,
        recency_days,
        frequency,
        monetary,
        NTILE(3) OVER (ORDER BY recency_days ASC) AS r_score, -- Lower recency is better
        NTILE(3) OVER (ORDER BY frequency DESC) AS f_score,
        NTILE(3) OVER (ORDER BY monetary DESC) AS m_score
    FROM CustomerMetrics
)
SELECT 
    customer_name,
    recency_days,
    frequency,
    monetary,
    (r_score || '-' || f_score || '-' || m_score) AS rfm_combined_code,
    CASE 
        WHEN r_score = 1 AND f_score = 1 AND m_score = 1 THEN 'Champions / VIP'
        WHEN f_score = 1 THEN 'Loyal Customers'
        WHEN r_score = 3 THEN 'At Risk / Churned'
        ELSE 'General Customer'
    END AS customer_segment
FROM RFMScores
ORDER BY monetary DESC;
```
**Line-by-line Explanation:**
- Line 2-10: Computes Recency (days since last order), Frequency (order count), and Monetary (total spend).
- Line 12-23: Uses `NTILE(3)` windowing to divide metrics into 3 score buckets.
- Line 25-36: Assigns actionable marketing segments based on RFM score combinations.

---

## D. COMMON MISTAKES

### 1. Function on Indexed Column (SARGability Violation)
- **Mistake**: `WHERE UPPER(email) = 'USER@DOMAIN.COM'`
- **Fix**: Store normalized lowercase data or use a functional index: `WHERE email = LOWER('USER@DOMAIN.COM')`.

### 2. Incorrect MoM Calculation Division by Zero
- **Mistake**: Forgetting `NULLIF(prev_month_revenue, 0)` in growth rate math, causing queries to fail if a prior month recorded $0 revenue!

---

## E. QUICK REVISION

- **SARGable Rules**: Avoid functions on columns in `WHERE` / `JOIN` clauses (`YEAR()`, `SUBSTR()`, `+`, `-`).
- **Nth Salary**: `DENSE_RANK() OVER (ORDER BY salary DESC)` -> `WHERE rnk = N`.
- **RFM Analysis**:
  - **R**ecency: How recently did they buy?
  - **F**requency: How often do they buy?
  - **M**onetary: How much do they spend?
- **Interview Question**: *"How do you optimize a SQL query that is running slowly?"*
  - **Answer**:
    1. Run `EXPLAIN ANALYZE` to locate bottlenecks (Full Table Scans vs Index Scans).
    2. Check for missing indexes on `JOIN`, `WHERE`, and `ORDER BY` columns.
    3. Eliminate `SELECT *` and fetch only required columns.
    4. Refactor non-SARGable predicates (remove functions wrapping indexed columns).
    5. Replace heavy subqueries with `JOIN`s or indexed CTEs.
