# Module 05: Multi-Table Operations (Joins & Set Operators)

---

## A. CONCEPT EXPLANATION

### 1. What are Joins & Why Do We Need Them?
Normalized database schemas split entities into separate tables (e.g., `customers`, `orders`, `products`) to eliminate data redundancy. Joins allow us to reconstruct related datasets horizontally across tables by matching keys.

### 2. Types of Joins
- **INNER JOIN**: Returns only rows with matching values in both tables.
- **LEFT JOIN (LEFT OUTER JOIN)**: Returns all rows from the left table, and matched rows from the right table. Unmatched right rows yield `NULL`.
- **RIGHT JOIN (RIGHT OUTER JOIN)**: Returns all rows from the right table, and matched rows from the left table.
- **FULL JOIN (FULL OUTER JOIN)**: Returns all rows when there is a match in either left or right table. (Emulated in engines like MySQL/SQLite via `LEFT JOIN ... UNION ... RIGHT JOIN`).
- **CROSS JOIN**: Produces the Cartesian Product (every row in table A paired with every row in table B).
- **SELF JOIN**: Joins a table with itself (useful for hierarchical data like employee/manager trees).

```
  INNER JOIN                LEFT JOIN                RIGHT JOIN               FULL JOIN
┌───┬───┐                ┌───┬───┐                ┌───┬───┐                ┌───┬───┐
│ A │ B │                │ A │ B │                │ A │ B │                │ A │ B │
│ █ │ █ │                │ █ │ █ │                │ █ │ █ │                │ █ │ █ │
└───┴───┘                └───┴───┘                └───┴───┘                └───┴───┘
 Matches Only            All Left + Matches       All Right + Matches      All Rows Both
```

### 3. Set Operators (Vertical Combination)
Set operators combine output rows from two or more queries vertically into a single result set.
- `UNION`: Combines results and **removes duplicates** (requires sorting/deduplication overhead).
- `UNION ALL`: Combines results and **retains duplicates** (faster).
- `INTERSECT`: Returns only rows common to both query results.
- `EXCEPT` / `MINUS`: Returns rows from the first query that are not in the second query.

---

## B. SYNTAX

### Join Syntax
```sql
SELECT t1.column1, t2.column2
FROM table1 t1
INNER | LEFT | RIGHT | FULL JOIN table2 t2
    ON t1.common_key = t2.common_key;
```

### Set Operator Syntax
```sql
SELECT column1, column2 FROM table_a
UNION | UNION ALL | INTERSECT | EXCEPT
SELECT column1, column2 FROM table_b;
```

---

## C. PRACTICAL EXAMPLES

### Example 1: Basic — INNER JOIN across 3 Tables
```sql
-- Fetch completed order line items with customer names and product details
SELECT 
    o.order_id,
    c.first_name || ' ' || c.last_name AS customer_name,
    p.product_name,
    oi.quantity,
    oi.unit_price
FROM orders o
INNER JOIN customers c ON o.customer_id = c.customer_id
INNER JOIN order_items oi ON o.order_id = oi.order_id
INNER JOIN products p ON oi.product_id = p.product_id
WHERE o.status = 'Completed';
```
**Line-by-line Explanation:**
- Line 7: Starts with master table `orders o`.
- Line 8: Joins `customers c` on matching `customer_id`.
- Line 9: Joins `order_items oi` on matching `order_id`.
- Line 10: Joins `products p` on matching `product_id`.

---

### Example 2: Intermediate — SELF JOIN for Manager Hierarchy
```sql
-- Retrieve employees and their respective manager names
SELECT 
    e.employee_id,
    e.first_name || ' ' || e.last_name AS employee_name,
    COALESCE(m.first_name || ' ' || m.last_name, 'Top Executive / No Manager') AS manager_name
FROM employees e
LEFT JOIN employees m ON e.manager_id = m.employee_id;
```
**Line-by-line Explanation:**
- Line 5: Aliases `employees e` as the worker entity.
- Line 6: `LEFT JOIN` aliases `employees m` as the manager entity. A `LEFT JOIN` is used so that top executives without a manager (`manager_id IS NULL`) are retained in the result set!

**Expected Output:**
| employee_id | employee_name | manager_name |
| :--- | :--- | :--- |
| 1 | Alice Smith | Top Executive / No Manager |
| 2 | Bob Jones | Alice Smith |
| 3 | Charlie Brown | Top Executive / No Manager |
| 4 | Diana Prince | Charlie Brown |

---

### Example 3: Real-World Business Scenario — Customer Segment Revenue via LEFT JOIN & Set Operations
```sql
-- Combine Chicago customers and New York customers using UNION ALL
SELECT first_name, last_name, city, 'Northern Region' AS region
FROM customers WHERE city = 'Chicago'
UNION ALL
SELECT first_name, last_name, city, 'Eastern Region' AS region
FROM customers WHERE city = 'New York';
```
**Line-by-line Explanation:**
- Line 2-3: Selects Chicago customers.
- Line 4: `UNION ALL` concatenates both query result streams vertically without checking for duplicates.
- Line 5-6: Selects New York customers.

---

## D. COMMON MISTAKES

### 1. Accidental Cartesian Products (Missing Join Condition)
- **Mistake**: `SELECT * FROM orders, customers;` (Missing `ON` condition).
- **Why it happens**: If table A has 1,000 rows and table B has 1,000 rows, an un-joined query produces 1,000,000 rows, causing massive CPU/memory bottlenecks!

### 2. Turning a LEFT JOIN into an INNER JOIN via WHERE Clause
- **Mistake**: `SELECT c.customer_id, o.order_id FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id WHERE o.status = 'Completed';`
- **Why it fails**: Placing `o.status = 'Completed'` in the `WHERE` clause filters out rows where `o.status IS NULL` (unmatched left rows), rendering the `LEFT JOIN` identical to an `INNER JOIN`!
- **Fix**: Move the predicate to the join `ON` clause: `LEFT JOIN orders o ON c.customer_id = o.customer_id AND o.status = 'Completed'`.

---

## E. QUICK REVISION

- **LEFT JOIN Trap**: Putting right-table conditions in `WHERE` converts `LEFT JOIN` into `INNER JOIN`.
- **UNION vs UNION ALL**: `UNION` removes duplicates (slow); `UNION ALL` preserves duplicates (fast).
- **Interview Question**: *"How do you find customers who have NEVER placed an order?"*
  - **Answer**: Use a `LEFT JOIN` between `customers` and `orders`, and filter in `WHERE` for `orders.customer_id IS NULL`.
```sql
SELECT c.customer_id, c.first_name, c.last_name
FROM customers c
LEFT JOIN orders o ON c.customer_id = o.customer_id
WHERE o.order_id IS NULL;
```
