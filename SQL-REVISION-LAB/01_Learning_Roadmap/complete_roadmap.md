# Complete SQL Revision Roadmap

This roadmap defines the structured learning path for mastering SQL for Data Analyst & Data Scientist roles.

---

## 🗺️ Module Overview

### Module 01: SQL Fundamentals & Database Architecture
- **Topics**: What is SQL?, RDBMS vs NoSQL, Database & Table Concepts, Data Types (Numeric, Text, Date/Time, JSON, BLOB), SQL Command Categories (DDL, DML, DQL, DCL, TCL).
- **Goal**: Understand how relational databases organize data and how SQL interacts with database engines.

### Module 02: Table Schema Management & Data Integrity
- **Topics**: `CREATE DATABASE`, `CREATE TABLE`, Constraints (`PRIMARY KEY`, `FOREIGN KEY`, `UNIQUE`, `NOT NULL`, `CHECK`, `DEFAULT`, `AUTO_INCREMENT`), `ALTER TABLE`, `DROP` vs `TRUNCATE` vs `DELETE`.
- **Goal**: Master data definition and enforcement of entity integrity.

### Module 03: Basic Data Retrieval & Filtering
- **Topics**: `SELECT`, `SELECT DISTINCT`, Aliases (`AS`), `WHERE` clause, Operators (`=`, `!=`, `>`, `<`, `>=`, `<=`, `AND`, `OR`, `NOT`), `IN`, `BETWEEN`, `LIKE` (`%`, `_`), `IS NULL` / `IS NOT NULL`, `ORDER BY`, `LIMIT` / `OFFSET`, Logical Query Execution Order (`FROM` -> `WHERE` -> `GROUP BY` -> `HAVING` -> `SELECT` -> `ORDER BY` -> `LIMIT`).
- **Goal**: Write precise single-table queries and master query evaluation flow.

### Module 04: Group Summaries & Aggregations
- **Topics**: Aggregate Functions (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`), `GROUP BY`, `HAVING` clause vs `WHERE` clause, Aggregating expressions.
- **Goal**: Summarize datasets and generate group-level business metrics.

### Module 05: Multi-Table Operations (Joins & Set Operators)
- **Topics**: `INNER JOIN`, `LEFT JOIN`, `RIGHT JOIN`, `FULL JOIN`, `CROSS JOIN`, `SELF JOIN` (Hierarchies), `UNION`, `UNION ALL`, `INTERSECT`, `EXCEPT` / `MINUS`.
- **Goal**: Combine normalized datasets across entity boundaries.

### Module 06: Subqueries, Correlated Queries & CTEs
- **Topics**: Scalar Subqueries, Multi-row Subqueries (`IN`, `ANY`, `ALL`), `EXISTS` & `NOT EXISTS`, Correlated Subqueries, Non-Recursive CTEs (`WITH`), Recursive CTEs (`WITH RECURSIVE`).
- **Goal**: Construct complex modular queries for advanced multi-step analytical problems.

### Module 07: Scalar Functions & Conditional Logic
- **Topics**: String Functions (`CONCAT`, `SUBSTR`, `LENGTH`, `TRIM`, `REPLACE`, `UPPER`, `LOWER`), Numeric Functions (`ROUND`, `CEIL`, `FLOOR`, `ABS`, `MOD`), Date/Time Functions (`CURDATE`, `NOW`, `DATEDIFF`, `DATE_ADD`, `EXTRACT`), Null Handling (`COALESCE`, `IFNULL`, `NULLIF`), Conditional expressions (`CASE WHEN ... THEN ... ELSE ... END`).
- **Goal**: Clean, transform, and categorize raw data dynamically inside queries.

### Module 08: Analytical Window Functions
- **Topics**: `OVER()`, `PARTITION BY`, `ORDER BY`, Ranking (`ROW_NUMBER`, `RANK`, `DENSE_RANK`, `NTILE`), Navigation (`LAG`, `LEAD`, `FIRST_VALUE`, `LAST_VALUE`), Running Totals, Moving Averages, Window Frames (`ROWS BETWEEN`).
- **Goal**: Perform advanced trend analysis, rankings, and lead/lag calculations without collapsing rows.

### Module 09: Database Objects, Architecture & Transactions
- **Topics**: Views (`CREATE VIEW`), Indexes (Single-column, Composite, Unique, Clustered vs Non-Clustered), Database Normalization (1NF, 2NF, 3NF, BCNF) vs Denormalization, ACID Properties, Transaction Control (`START TRANSACTION`, `COMMIT`, `ROLLBACK`), Stored Procedures, Triggers.
- **Goal**: Understand database design performance, data consistency, and backend execution objects.

### Module 10: Performance Optimization & Real-World Business Analytics
- **Topics**: `EXPLAIN` Query Plans, Index Optimization & SARGability, Deduplication Strategies, Nth Highest Salary Pattern, Business KPIs (MoM Growth, YoY Growth, Customer Churn, Cohort Analysis, E-commerce Funnels, RFM Segmentation).
- **Goal**: Solve high-stakes interview scenario questions and optimize queries for large scale production databases.
