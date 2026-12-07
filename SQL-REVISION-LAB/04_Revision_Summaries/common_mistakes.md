# Catalog of Common SQL Mistakes & How to Fix Them

---

## ❌ Mistake 1: Comparing NULL Values using `=` or `!=`
- **Incorrect**: `SELECT * FROM employees WHERE manager_id = NULL;`
- **Why it fails**: `NULL` represents missing data. Equality comparisons (`= NULL`) evaluate to `UNKNOWN`, returning 0 rows!
- **Correct**: `SELECT * FROM employees WHERE manager_id IS NULL;`

---

## ❌ Mistake 2: Using Column Aliases in WHERE Clause
- **Incorrect**: `SELECT price * quantity AS total FROM sales WHERE total > 500;`
- **Why it fails**: `WHERE` executes before `SELECT` aliases are defined in logical query execution.
- **Correct**: `SELECT price * quantity AS total FROM sales WHERE (price * quantity) > 500;`

---

## ❌ Mistake 3: Selecting Non-Aggregated Columns outside GROUP BY
- **Incorrect**: `SELECT department_id, first_name, AVG(salary) FROM employees GROUP BY department_id;`
- **Why it fails**: `first_name` is non-aggregated and missing from `GROUP BY`. Standard SQL rejects this query.
- **Correct**: `SELECT department_id, AVG(salary) FROM employees GROUP BY department_id;`

---

## ❌ Mistake 4: Filtering Aggregates in WHERE instead of HAVING
- **Incorrect**: `SELECT customer_id FROM orders WHERE SUM(total_amount) > 1000 GROUP BY customer_id;`
- **Why it fails**: `WHERE` filters individual rows prior to aggregation.
- **Correct**: `SELECT customer_id FROM orders GROUP BY customer_id HAVING SUM(total_amount) > 1000;`

---

## ❌ Mistake 5: Converting LEFT JOIN into INNER JOIN via WHERE Clause
- **Incorrect**:
  ```sql
  SELECT c.customer_id, o.order_id 
  FROM customers c 
  LEFT JOIN orders o ON c.customer_id = o.customer_id 
  WHERE o.status = 'Completed';
  ```
- **Why it fails**: Unmatched left rows produce `NULL` for `o.status`. The `WHERE` clause filters out `NULL`s, accidentally stripping unmatched customers!
- **Correct**:
  ```sql
  SELECT c.customer_id, o.order_id 
  FROM customers c 
  LEFT JOIN orders o ON c.customer_id = o.customer_id AND o.status = 'Completed';
  ```

---

## ❌ Mistake 6: Wrapping Indexed Columns in Functions (Non-SARGable)
- **Incorrect**: `SELECT * FROM employees WHERE UPPER(last_name) = 'SMITH';`
- **Why it fails**: Prevents B-Tree index lookup, forcing a full table scan.
- **Correct**: `SELECT * FROM employees WHERE last_name = 'Smith';`

---

## ❌ Mistake 7: Unhandled Divide-by-Zero Errors
- **Incorrect**: `SELECT revenue / quantity FROM sales;`
- **Why it fails**: Crashes query execution if any `quantity` is 0.
- **Correct**: `SELECT revenue / NULLIF(quantity, 0) FROM sales;`
