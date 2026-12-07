# Module 03: Basic Data Retrieval & Filtering

---

## A. CONCEPT EXPLANATION

### 1. Data Retrieval Mechanics
The `SELECT` statement is the core of Data Query Language (DQL). It fetches data stored in database tables, filters records based on boolean logic, sorts the result set, and limits the output payload.

### 2. Logical Query Execution Order vs Written Order
While SQL is written in a specific order, the database engine evaluates query clauses in a completely different order! Understanding logical execution order is crucial for writing valid queries and debugging errors (e.g., understanding why you cannot use a `SELECT` column alias inside a `WHERE` clause).

```
Written Order:                       Logical Execution Order:
1. SELECT                            1. FROM (Choose & Join tables)
2. FROM                              2. WHERE (Filter individual rows)
3. WHERE                             3. GROUP BY (Aggregate rows into groups)
4. GROUP BY                          4. HAVING (Filter aggregated groups)
5. HAVING                            5. SELECT (Evaluate expressions & aliases)
6. ORDER BY                          6. ORDER BY (Sort final output)
7. LIMIT                             7. LIMIT (Restrict row output count)
```

### 3. Null Handling Rules
In SQL, `NULL` represents a missing or unknown value. `NULL` is not equal to zero or an empty string (`''`).
- Comparisons like `column = NULL` or `column != NULL` always evaluate to `UNKNOWN` (false).
- You must always use `IS NULL` or `IS NOT NULL`.

---

## B. SYNTAX

```sql
SELECT DISTINCT column1, column2 AS alias_name
FROM table_name
WHERE condition_1 AND (condition_2 OR condition_3)
ORDER BY column1 ASC, column2 DESC
LIMIT row_count OFFSET skip_count;
```

### Common Filtering Operators
- **Comparison**: `=`, `!=` (or `<>`), `>`, `<`, `>=`, `<=`
- **Logical**: `AND`, `OR`, `NOT`
- **Range**: `BETWEEN low AND high` (inclusive)
- **List Matching**: `IN (val1, val2, ...)`
- **Pattern Matching**: `LIKE 'pattern'`
  - `%`: Matches zero or more characters.
  - `_`: Matches exactly one character.
- **Null Verification**: `IS NULL`, `IS NOT NULL`

---

## C. PRACTICAL EXAMPLES

### Example 1: Basic — Range & List Filtering
```sql
-- Retrieve customers from Chicago or New York signed up in early 2023
SELECT first_name, last_name, city, signup_date
FROM customers
WHERE city IN ('Chicago', 'New York')
  AND signup_date BETWEEN '2023-01-01' AND '2023-03-31';
```
**Line-by-line Explanation:**
- Line 2: Specifies columns to retrieve.
- Line 3: Specifies source table `customers`.
- Line 4: Uses `IN` to match target cities (`Chicago`, `New York`).
- Line 5: Uses `BETWEEN` to restrict signup dates to Q1 2023.

**Expected Output:**
| first_name | last_name | city | signup_date |
| :--- | :--- | :--- | :--- |
| John | Doe | New York | 2023-01-05 |
| Robert | Johnson | Chicago | 2023-02-01 |

---

### Example 2: Intermediate — Pattern Matching & Null Checks
```sql
-- Search for products matching 'Wireless' in title with available stock
SELECT product_name, unit_price, stock_quantity
FROM products
WHERE product_name LIKE '%Wireless%'
  AND stock_quantity > 0
ORDER BY unit_price DESC;
```
**Line-by-line Explanation:**
- Line 4: `LIKE '%Wireless%'` matches any product title containing the substring 'Wireless'.
- Line 5: Excludes out-of-stock items (`stock_quantity > 0`).
- Line 6: Sorts prices from highest to lowest (`DESC`).

**Expected Output:**
| product_name | unit_price | stock_quantity |
| :--- | :--- | :--- |
| Wireless Noise-Canceling Headphones | 299.99 | 50 |
| Ergonomic Wireless Mouse | 49.99 | 150 |

---

### Example 3: Real-World Business Scenario — High-Value Order Filtering with Offset Pagination
```sql
-- Paginate completed orders over $200 for finance review (Page 2, 3 items per page)
SELECT order_id, customer_id, order_date, total_amount
FROM orders
WHERE status = 'Completed' AND total_amount > 200.00
ORDER BY total_amount DESC
LIMIT 3 OFFSET 3;
```
**Line-by-line Explanation:**
- Line 4: Filters completed orders exceeding $200 threshold.
- Line 5: Ranks orders by total transaction value descending.
- Line 6: `LIMIT 3` fetches 3 records; `OFFSET 3` skips the top 3 highest orders (implementing pagination).

**Expected Output:**
| order_id | customer_id | order_date | total_amount |
| :--- | :--- | :--- | :--- |
| 1005 | 4 | 2023-05-12 | 449.99 |
| 1003 | 3 | 2023-05-04 | 384.98 |
| 1010 | 1 | 2023-06-05 | 299.99 |

---

## D. COMMON MISTAKES

### 1. Using Column Aliases in `WHERE` Clause
- **Mistake**: `SELECT salary * 12 AS annual_salary FROM employees WHERE annual_salary > 100000;`
- **Why it fails**: `WHERE` is evaluated at Step 2 before `SELECT` aliases are created at Step 5!
- **Fix**: Repeat the expression in `WHERE` or use a CTE / Subquery.

### 2. Operator Precedence Errors with `AND` / `OR`
- **Mistake**: `WHERE city = 'Chicago' OR city = 'New York' AND salary > 100000`
- **Why it fails**: `AND` has higher precedence than `OR`, altering logical grouping!
- **Fix**: Use explicit parentheses: `WHERE (city = 'Chicago' OR city = 'New York') AND salary > 100000`.

---

## E. QUICK REVISION

- **Execution Order**: `FROM` -> `WHERE` -> `GROUP BY` -> `HAVING` -> `SELECT` -> `ORDER BY` -> `LIMIT`.
- **Wildcards**: `%` (many characters), `_` (one character).
- **NULL Trap**: Never write `= NULL`; always write `IS NULL`.
- **Interview Question**: *"Why can you use a SELECT column alias in ORDER BY, but not in WHERE?"*
  - **Answer**: `ORDER BY` executes after `SELECT` (Step 6 vs Step 5), so column aliases are already evaluated and accessible. `WHERE` executes before `SELECT` (Step 2 vs Step 5).
