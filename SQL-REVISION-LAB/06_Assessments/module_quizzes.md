# SQL Module Quizzes & Knowledge Checks

Test your conceptual understanding after studying each module.

---

## 📝 Module 01 Quiz: SQL Fundamentals
1. Which command category does `TRUNCATE` belong to?
   - A) DML
   - B) DDL
   - C) DQL
   - D) TCL
   *Answer*: **B) DDL**

2. Which SQL clause is evaluated FIRST by the database engine?
   - A) `SELECT`
   - B) `WHERE`
   - C) `FROM`
   - D) `ORDER BY`
   *Answer*: **C) FROM**

---

## 📝 Module 04 Quiz: Aggregations & Grouping
1. What happens if you run `SELECT department_id, COUNT(*) FROM employees;` without a `GROUP BY` clause in standard SQL?
   - A) It returns the first department_id and total row count.
   - B) It returns an error because department_id is non-aggregated.
   - C) It groups automatically by department_id.
   - D) It returns NULL.
   *Answer*: **B) It returns an error because department_id is non-aggregated.**

2. Which clause should be used to filter aggregate values like `SUM(sales) > 1000`?
   - A) `WHERE`
   - B) `HAVING`
   - C) `ORDER BY`
   - D) `GROUP BY`
   *Answer*: **B) HAVING**

---

## 📝 Module 08 Quiz: Analytical Window Functions
1. Which window function assigns sequential rank numbers without skipping gaps on ties?
   - A) `RANK()`
   - B) `ROW_NUMBER()`
   - C) `DENSE_RANK()`
   - D) `NTILE()`
   *Answer*: **C) DENSE_RANK()**

2. Why can't you use `WHERE ROW_NUMBER() OVER (...) = 1` directly in a single-level query?
   - A) Window functions are not allowed in SQL.
   - B) Window functions evaluate after the WHERE clause.
   - C) Syntactically incorrect parenthesis.
   - D) Limit should be used instead.
   *Answer*: **B) Window functions evaluate after the WHERE clause.**
