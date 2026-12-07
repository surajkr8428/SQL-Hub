# Top 50 SQL Technical Interview Questions & Answers

---

### Q1. What is the difference between SQL and NoSQL?
**Answer**: SQL databases are relational, structured, schema-driven databases (e.g., PostgreSQL, MySQL) that use tables and enforcement of ACID transactions. NoSQL databases are non-relational, document, key-value, or graph-based (e.g., MongoDB, Cassandra) optimized for unstructured data and horizontal scaling.

---

### Q2. What is the difference between DELETE, TRUNCATE, and DROP?
**Answer**:
- `DELETE` (DML): Removes rows matching a `WHERE` condition. Logs each row deletion; can be rolled back inside transactions; fires triggers.
- `TRUNCATE` (DDL): Removes ALL rows from a table by deallocating data pages. Fast, cannot be rolled back in some DBs, resets identity counters, does not fire row triggers.
- `DROP` (DDL): Removes the entire table schema definition, indexes, constraints, and data permanently from disk.

---

### Q3. Explain the Logical Execution Order of a SQL Query.
**Answer**:
1. `FROM` (Select & JOIN tables)
2. `WHERE` (Filter individual rows)
3. `GROUP BY` (Aggregate into groups)
4. `HAVING` (Filter aggregated groups)
5. `SELECT` (Evaluate output expressions & aliases)
6. `DISTINCT` (Remove duplicate rows)
7. `ORDER BY` (Sort output)
8. `LIMIT` / `OFFSET` (Restrict output row count)

---

### Q4. What is the difference between WHERE and HAVING?
**Answer**: `WHERE` filters rows *before* aggregation occurs and cannot contain aggregate functions. `HAVING` filters aggregated summary groups *after* `GROUP BY` completes and can evaluate aggregate functions.

---

### Q5. Explain the difference between INNER JOIN, LEFT JOIN, RIGHT JOIN, and FULL JOIN.
**Answer**:
- `INNER JOIN`: Returns only matching rows present in both tables.
- `LEFT JOIN`: Returns all rows from left table + matching rows from right table (unmatched right columns return `NULL`).
- `RIGHT JOIN`: Returns all rows from right table + matching rows from left table.
- `FULL JOIN`: Returns all rows from both tables, filling `NULL` for missing matches.

---

### Q6. How do you find the 2nd Highest Salary in an Employee table?
**Answer**: Use `DENSE_RANK()` inside a CTE:
```sql
WITH SalaryRanks AS (
    SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk
    FROM employees
)
SELECT DISTINCT salary FROM SalaryRanks WHERE rnk = 2;
```

---

### Q7. How do you find and remove duplicate records in a table?
**Answer**: Partition by candidate columns using `ROW_NUMBER()`:
```sql
WITH Duplicates AS (
    SELECT id, ROW_NUMBER() OVER (PARTITION BY email ORDER BY id) AS seq
    FROM customers
)
DELETE FROM customers WHERE id IN (SELECT id FROM Duplicates WHERE seq > 1);
```

---

### Q8. What is the difference between RANK(), DENSE_RANK(), and ROW_NUMBER()?
**Answer**:
- `ROW_NUMBER()`: Sequential row counter without ties (1, 2, 3, 4).
- `RANK()`: Assigns tied items the same rank, leaving gaps for subsequent numbers (1, 1, 3, 4).
- `DENSE_RANK()`: Assigns tied items the same rank without leaving gaps (1, 1, 2, 3).

---

### Q9. What is a Correlated Subquery and why can it be slow?
**Answer**: A correlated subquery is an inner query that references columns from the outer query row. It executes once for *every single row* processed by the outer query ($O(N \times M)$ complexity). Converting it to an `INNER JOIN` or CTE generally improves performance.

---

### Q10. What are ACID properties in database transactions?
**Answer**:
- **Atomicity**: All statements in a transaction complete successfully, or all are rolled back.
- **Consistency**: Data adheres to all rules, constraints, and schemas before and after transactions.
- **Isolation**: Concurrent transactions execute without interfering with one another.
- **Durability**: Committed data changes persist permanently even after hardware failure.
