# Module 09: Database Objects, Architecture & Transactions

---

## A. CONCEPT EXPLANATION

### 1. Database Views
A **View** is a saved, named SQL `SELECT` query stored in the database dictionary. It acts as a "virtual table" without storing physical data records itself (unless materialized).
- **Benefits**: Simplifies complex queries, enforces row/column security, abstracts underlying schema modifications.

### 2. Indexes & Search Performance
An **Index** is a auxiliary data structure (typically a B-Tree or Hash index) created on table columns to accelerate query retrieval speed.
- **Clustered Index**: Determines the actual physical storage order of data rows on disk (only 1 per table, usually Primary Key).
- **Non-Clustered Index**: Separate structure containing sorted key values paired with row pointers back to data pages.
- **Trade-off**: Indexes speed up `SELECT` queries with `WHERE`, `JOIN`, and `ORDER BY`, but slow down write operations (`INSERT`, `UPDATE`, `DELETE`) due to index maintenance overhead.

### 3. Database Normalization Forms
Normalization organizes table columns and relationships to minimize data redundancy and prevent data modification anomalies (Insert, Update, Delete Anomalies).
- **1NF (First Normal Form)**: Atomic column values (no arrays/repeating groups); Primary key established.
- **2NF (Second Normal Form)**: 1NF + No partial dependencies (non-key attributes depend on the *entire* primary key).
- **3NF (Third Normal Form)**: 2NF + No transitive dependencies (non-key attributes depend *only* on candidate keys, not on other non-key attributes).
- **BCNF (Boyce-Codd Normal Form)**: Stricter variant of 3NF where every determinant must be a candidate key.
- **Denormalization**: Intentionally adding redundant data to normalized schemas to eliminate expensive joins in Data Warehouses (Star/Snowflake Schemas).

### 4. Transactions & ACID Properties
A **Transaction** is a logical unit of database work comprising one or more SQL execution statements.
- **ACID Properties**:
  - **Atomicity**: All-or-nothing execution.
  - **Consistency**: Data stays valid across constraints before and after transactions.
  - **Isolation**: Concurrent transactions execute independently without interference.
  - **Durability**: Committed transactions persist permanently even during system failures.

---

## B. SYNTAX

### 1. Creating Views & Indexes
```sql
-- Create Virtual View
CREATE VIEW v_active_customer_orders AS
SELECT o.order_id, c.first_name, c.last_name, o.total_amount
FROM orders o
JOIN customers c ON o.customer_id = c.customer_id
WHERE o.status = 'Completed';

-- Create Index on Frequently Filtered Columns
CREATE INDEX idx_customers_city_email ON customers(city, email);
```

### 2. Transaction Control Syntax
```sql
BEGIN TRANSACTION; -- or START TRANSACTION

UPDATE accounts SET balance = balance - 500.00 WHERE account_id = 101;
UPDATE accounts SET balance = balance + 500.00 WHERE account_id = 102;

-- Check logic; if error occurs:
-- ROLLBACK;

COMMIT; -- Save changes permanently
```

---

## C. PRACTICAL EXAMPLES

### Example 1: Basic — Creating an Analytical Security View
```sql
-- Create a secure view for finance that hides sensitive customer PII
CREATE VIEW v_finance_daily_summary AS
SELECT 
    order_date,
    COUNT(order_id) AS total_orders,
    SUM(total_amount) AS total_revenue
FROM orders
WHERE status = 'Completed'
GROUP BY order_date;
```
**Line-by-line Explanation:**
- Line 2: Defines virtual table `v_finance_daily_summary`.
- Line 3-7: Bundles aggregation logic into a reusable object. Analysts can simply query `SELECT * FROM v_finance_daily_summary;`.

---

### Example 2: Intermediate — Composite Indexing Strategy
```sql
-- Create composite index to optimize customer search by city and signup date
CREATE INDEX idx_customers_city_signup 
ON customers(city, signup_date);
```
**Line-by-line Explanation:**
- Line 1-2: Creates a multi-column B-Tree index on `customers`. Queries matching `WHERE city = 'Chicago' AND signup_date >= '2023-01-01'` execute via index scan instead of sequential table scan.

---

### Example 3: Real-World Business Scenario — Financial Transaction Block with Rollback Safety
```sql
-- Execute balance transfer safely using TCL
BEGIN TRANSACTION;

-- Step 1: Deduct from sender
UPDATE payments 
SET amount = amount - 100.00 
WHERE payment_id = 501;

-- Step 2: Credit receiver
UPDATE payments 
SET amount = amount + 100.00 
WHERE payment_id = 502;

-- Complete transaction
COMMIT;
```
**Line-by-line Explanation:**
- Line 2: Opens atomic transaction block.
- Line 5-11: Updates two separate rows. If power fails or an error occurs between lines 5 and 11, the database automatically rolls back to the pre-transaction state, keeping accounting balanced.

---

## D. COMMON MISTAKES

### 1. Over-Indexing Tables
- **Mistake**: Creating indexes on every column in a table.
- **Why it hurts**: While reads accelerate slightly, every `INSERT`, `UPDATE`, and `DELETE` becomes extremely slow because the database must update multiple index B-Trees synchronously!

### 2. Assuming Views Improve Query Performance
- **Mistake**: Thinking standard views cache data results automatically.
- **Why it fails**: Standard views are simple query wrappers! Executing `SELECT * FROM my_view` re-runs the underlying query every single time. (Only **Materialized Views** cache pre-computed disk results).

---

## E. QUICK REVISION

- **ACID**: Atomicity, Consistency, Isolation, Durability.
- **Clustered vs Non-Clustered**:
  - Clustered: Controls physical storage on disk (1 per table).
  - Non-Clustered: Separate lookup index pointing to data pages (Multiple per table).
- **Normalization**:
  - 1NF: Atomic values.
  - 2NF: No partial key dependency.
  - 3NF: No transitive dependency.
- **Interview Question**: *"What is the difference between a View and a Materialized View?"*
  - **Answer**: A standard View executes its query dynamically every time it is referenced without storing data. A Materialized View computes and stores the query result set physically on disk, requiring periodic refresh.
