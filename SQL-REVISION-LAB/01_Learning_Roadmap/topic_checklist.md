# Interactive Topic Checklist

Track your learning progress topic by topic. Mark `[x]` when completed.

---

## 📌 Module 01: SQL Fundamentals & Architecture
- [ ] What is SQL & Relational Databases
- [ ] Database Engines (SQLite, MySQL, PostgreSQL, Oracle, SQL Server)
- [ ] Database Objects: Databases, Tables, Rows, Columns
- [ ] Primary Keys & Foreign Keys Concept
- [ ] SQL Command Categories (DDL, DML, DQL, DCL, TCL)
- [ ] Common Data Types (Numeric, String, Date/Time, JSON, BLOB)

## 📌 Module 02: Table Schema Management & Data Integrity
- [ ] `CREATE DATABASE` & `USE`
- [ ] `CREATE TABLE` with Column Data Types
- [ ] Primary Key & Auto Increment / Identity
- [ ] Foreign Key Constraints & Referential Integrity
- [ ] Unique, Not Null, Check, and Default Constraints
- [ ] `ALTER TABLE` (ADD, DROP COLUMN, MODIFY)
- [ ] Difference between `DROP TABLE`, `TRUNCATE TABLE`, and `DELETE`

## 📌 Module 03: Basic Data Retrieval & Filtering
- [ ] Basic `SELECT` and Column Aliasing (`AS`)
- [ ] Distinct Value Retrieval (`SELECT DISTINCT`)
- [ ] Row Filtering with `WHERE`
- [ ] Comparison Operators (`=`, `!=`, `<`, `>`, `<=`, `>=`)
- [ ] Logical Operators (`AND`, `OR`, `NOT`)
- [ ] List Matching with `IN` / `NOT IN`
- [ ] Range Filtering with `BETWEEN ... AND ...`
- [ ] Pattern Matching with `LIKE` (`%`, `_`)
- [ ] Handling `NULL` values (`IS NULL`, `IS NOT NULL`)
- [ ] Sorting Results with `ORDER BY` (`ASC`, `DESC`)
- [ ] Result Pagination with `LIMIT` and `OFFSET`
- [ ] Logical Query Execution Order vs Syntax Order

## 📌 Module 04: Group Summaries & Aggregations
- [ ] Standard Aggregates: `COUNT(*)`, `COUNT(col)`, `COUNT(DISTINCT col)`
- [ ] Numerical Aggregates: `SUM()`, `AVG()`, `MIN()`, `MAX()`
- [ ] Grouping Data with `GROUP BY`
- [ ] Multi-column `GROUP BY`
- [ ] Filtering Groups with `HAVING`
- [ ] `WHERE` vs `HAVING` Execution Difference

## 📌 Module 05: Multi-Table Operations (Joins & Set Operators)
- [ ] `INNER JOIN` Syntax and Mechanics
- [ ] `LEFT JOIN` (Left Outer Join) & NULL handling
- [ ] `RIGHT JOIN` (Right Outer Join)
- [ ] `FULL JOIN` (Full Outer Join) & Emulation using `UNION`
- [ ] `CROSS JOIN` (Cartesian Product)
- [ ] `SELF JOIN` (Joining a table with itself)
- [ ] Combining Query Results with `UNION` & `UNION ALL`
- [ ] Set Intersection (`INTERSECT`)
- [ ] Set Difference (`EXCEPT` / `MINUS`)
- [ ] Rules for Set Operators (Column counts & types)

## 📌 Module 06: Subqueries, Correlated Queries & CTEs
- [ ] Scalar Subqueries (Single value returns)
- [ ] Multi-row Subqueries with `IN`, `ANY`, `ALL`
- [ ] Subqueries in `WHERE`, `FROM` (Derived Tables), and `SELECT`
- [ ] Correlated Subqueries (Inner query dependent on outer row)
- [ ] `EXISTS` and `NOT EXISTS` Operators
- [ ] Common Table Expressions (CTEs) using `WITH`
- [ ] Multiple CTEs in a Single Query
- [ ] Recursive CTEs (`WITH RECURSIVE`) for Hierarchies

## 📌 Module 07: Scalar Functions & Conditional Logic
- [ ] String Manipulation (`CONCAT`, `SUBSTR`, `LENGTH`, `TRIM`, `REPLACE`, `UPPER`, `LOWER`)
- [ ] Numeric Functions (`ROUND`, `CEIL`, `FLOOR`, `ABS`, `MOD`)
- [ ] Date/Time Functions (`CURDATE`, `NOW`, `DATEDIFF`, `DATE_ADD`, `EXTRACT`)
- [ ] Null Handling (`COALESCE`, `IFNULL`, `NULLIF`)
- [ ] Simple & Searched `CASE WHEN ... THEN ... ELSE ... END`

## 📌 Module 08: Analytical Window Functions
- [ ] Concept of Windowing (`OVER` Clause)
- [ ] Partitioning Data (`PARTITION BY`)
- [ ] Ordering inside Windows (`ORDER BY`)
- [ ] Ranking Functions: `ROW_NUMBER()`, `RANK()`, `DENSE_RANK()`, `NTILE()`
- [ ] Navigation Functions: `LAG()`, `LEAD()`, `FIRST_VALUE()`, `LAST_VALUE()`
- [ ] Window Aggregates: Running Totals & Moving Averages
- [ ] Window Frame Specifications (`ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`)

## 📌 Module 09: Database Objects, Architecture & Transactions
- [ ] Database Views (`CREATE VIEW`) & Use Cases
- [ ] Indexing Fundamentals & `CREATE INDEX`
- [ ] Index Types (Single-Column, Composite, Unique, Clustered vs Non-Clustered)
- [ ] Index Overhead & Performance Tradeoffs
- [ ] Normalization Forms (1NF, 2NF, 3NF, BCNF)
- [ ] Denormalization Strategies for Data Warehousing
- [ ] ACID Properties (Atomicity, Consistency, Isolation, Durability)
- [ ] Transactions (`START TRANSACTION`, `COMMIT`, `ROLLBACK`)
- [ ] Transaction Isolation Levels
- [ ] Stored Procedures & Triggers Overview

## 📌 Module 10: Performance Optimization & Real-World Business Analytics
- [ ] Reading Query Execution Plans (`EXPLAIN`)
- [ ] SARGable Queries vs Non-SARGable Queries
- [ ] Query Optimization Patterns (Replacing Subqueries with JOINs)
- [ ] Deduplication Techniques
- [ ] Nth Highest Salary Problem Solutions
- [ ] Customer Retention & Churn Rate Metrics
- [ ] Month-over-Month (MoM) & Year-over-Year (YoY) Growth %
- [ ] Funnel Analysis & Conversion Rate Metrics
- [ ] RFM (Recency, Frequency, Monetary) Customer Segmentation
