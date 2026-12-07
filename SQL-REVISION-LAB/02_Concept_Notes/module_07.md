# Module 07: Scalar Functions & Conditional Logic

---

## A. CONCEPT EXPLANATION

### 1. Scalar Functions Overview
Unlike Aggregate Functions that collapse multiple rows into one summary, **Scalar Functions** operate on individual values (per row) and return a single modified value for every row in the result set.

### 2. Categories of Scalar Functions
- **String Functions**: Modify or extract text strings (`CONCAT`, `SUBSTR`/`SUBSTRING`, `LENGTH`, `TRIM`, `REPLACE`, `UPPER`, `LOWER`).
- **Numeric Functions**: Perform mathematical operations (`ROUND`, `CEIL`, `FLOOR`, `ABS`, `MOD`).
- **Date/Time Functions**: Perform date arithmetic and formatting (`CURDATE`, `NOW`, `DATEDIFF`, `DATE_ADD`, `EXTRACT`).
- **Null Handling Functions**: Replace missing values (`COALESCE`, `IFNULL`/`NVL`, `NULLIF`).

### 3. Conditional Logic with `CASE` Statements
The `CASE` expression introduces `if-then-else` decision logic directly into SQL queries.
- **Simple CASE**: Matches an expression against literal values.
- **Searched CASE**: Evaluates boolean conditions in order.

---

## B. SYNTAX

### 1. Common Scalar Functions Syntax
```sql
-- String Concatenation & Length
SELECT CONCAT(first_name, ' ', last_name), LENGTH(email) FROM users;

-- Null Handling: COALESCE returns the first non-null argument
SELECT COALESCE(phone_number, mobile_number, 'No Phone') FROM contacts;

-- NULLIF: Returns NULL if arg1 = arg2 (prevents divide-by-zero errors!)
SELECT total_revenue / NULLIF(total_units, 0) FROM sales;
```

### 2. CASE Statement Syntax
```sql
SELECT 
    product_name,
    stock_quantity,
    CASE 
        WHEN stock_quantity = 0 THEN 'Out of Stock'
        WHEN stock_quantity < 20 THEN 'Low Stock'
        WHEN stock_quantity < 100 THEN 'Moderate Stock'
        ELSE 'Sufficient Stock'
    END AS inventory_status
FROM products;
```

---

## C. PRACTICAL EXAMPLES

### Example 1: Basic — String Formatting & Null Coalescing
```sql
-- Generate standardized customer emails and handle missing cities
SELECT 
    LOWER(TRIM(email)) AS clean_email,
    UPPER(SUBSTR(first_name, 1, 1)) || '.' || UPPER(last_name) AS formal_name,
    COALESCE(city, 'Unknown Location') AS customer_city
FROM customers;
```
**Line-by-line Explanation:**
- Line 2: `LOWER(TRIM(email))` removes whitespace and forces lower case.
- Line 3: Extracts first initial using `SUBSTR` and concatenates with last name.
- Line 4: `COALESCE` replaces `NULL` cities with default string 'Unknown Location'.

---

### Example 2: Intermediate — Date Arithmetic & Tenure Calculation
```sql
-- Calculate employee tenure in years and days since hire
SELECT 
    first_name || ' ' || last_name AS employee_name,
    hire_date,
    CAST((JULIANDAY('now') - JULIANDAY(hire_date)) / 365.25 AS INT) AS tenure_years
FROM employees
ORDER BY tenure_years DESC;
```
**Line-by-line Explanation:**
- Line 4: Computes difference in days between current date (`'now'`) and `hire_date` divided by 365.25 days per year, casting result to integer.

---

### Example 3: Real-World Business Scenario — Order Value Segmentation & Discount Calculations
```sql
-- Calculate order net total after discount and categorize priority
SELECT 
    order_id,
    total_amount,
    CASE 
        WHEN total_amount >= 2000.00 THEN 'Tier 1 Priority'
        WHEN total_amount >= 500.00 THEN 'Tier 2 High Value'
        ELSE 'Standard'
    END AS order_tier,
    ROUND(total_amount * CASE WHEN total_amount >= 2000.00 THEN 0.15 ELSE 0.05 END, 2) AS discount_amount
FROM orders;
```
**Line-by-line Explanation:**
- Line 5-9: `CASE` statement assigns order priority tier based on spend thresholds.
- Line 10: Dynamically calculates discount amount (15% for Tier 1, 5% for others) inside a `ROUND` function.

---

## D. COMMON MISTAKES

### 1. Divide-by-Zero Errors
- **Mistake**: `SELECT total_sales / total_orders FROM summary;`
- **Why it crashes**: If `total_orders` is 0, execution halts with `Division by zero` error!
- **Fix**: Use `NULLIF(total_orders, 0)`. Division by `NULL` returns `NULL` safely instead of crashing!

### 2. Missing `ELSE` in `CASE` Statements
- **Mistake**: Forgetting `ELSE` clause in `CASE WHEN`.
- **Why it matters**: If no `WHEN` condition evaluates to true, the `CASE` expression evaluates to `NULL`! Always specify `ELSE`.

---

## E. QUICK REVISION

- **COALESCE(a, b, c)**: Returns first non-null expression in list.
- **NULLIF(a, b)**: Returns `NULL` if `a == b`; otherwise returns `a`.
- **Preventing Division by Zero**: `total / NULLIF(count, 0)`.
- **Interview Question**: *"How do you handle division by zero in SQL?"*
  - **Answer**: Wrap the denominator in `NULLIF(denominator, 0)`. If denominator is 0, `NULLIF` turns it into `NULL`, causing the division result to evaluate safely to `NULL`.
