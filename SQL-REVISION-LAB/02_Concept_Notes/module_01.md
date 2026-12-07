# Module 01: SQL Fundamentals & Database Architecture

---

## A. CONCEPT EXPLANATION

### 1. What is SQL & Why Does It Exist?
**SQL** (Structured Query Language) is the standard declarative language used to communicate with Relational Database Management Systems (RDBMS). Unlike procedural programming languages (like Python or C++) where you specify *how* to step through data, SQL allows you to specify *what* data you want to retrieve, insert, modify, or delete, leaving the optimization and execution plan to the database engine.

### 2. What Problem Does It Solve?
Before relational databases and SQL, applications stored data in flat files or hierarchical databases. Accessing related data required writing complex low-level code to traverse file pointers. SQL and relational theory (pioneered by Edgar F. Codd) solved this by introducing:
- Data independence from physical storage.
- Standardized, declarative querying.
- Acid-compliant transactional integrity.

### 3. Real-World Data Analytics Application
In data analytics, SQL is the foundation of the data pipeline. Analysts use SQL to:
- Extract raw transactional data from production databases.
- Perform Data Aggregation, Transformation, and Data Cleaning.
- Join enterprise tables (e.g., matching Customer profiles with Transaction history).
- Build Data Marts, Views, and Analytical Dashboards.

### 4. Importance in Data Analyst / Scientist Interviews
SQL is non-negotiable in technical interviews. It tests:
- Logical data manipulation capabilities.
- Knowledge of relational schema design and data modeling.
- Efficiency and performance awareness when handling large datasets.

---

## B. SYNTAX & COMMAND CATEGORIES

SQL statements are divided into five distinct sub-languages:

```
                          ┌───────────────────────────┐
                          │   SQL Command Categories  │
                          └─────────────┬─────────────┘
                                        │
        ┌──────────────┬──────────────┬─┴────────────┬──────────────┐
        ▼              ▼              ▼              ▼              ▼
     ┌─────┐        ┌─────┐        ┌─────┐        ┌─────┐        ┌─────┐
     │ DDL │        │ DML │        │ DQL │        │ DCL │        │ TCL │
     └─────┘        └─────┘        └─────┘        └─────┘        └─────┘
```

| Category | Full Name | Purpose | Key Commands |
| :--- | :--- | :--- | :--- |
| **DDL** | Data Definition Language | Defines and modifies database schema structure | `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME` |
| **DML** | Data Manipulation Language | Modifies existing data within tables | `INSERT`, `UPDATE`, `DELETE` |
| **DQL** | Data Query Language | Retrieves data from database tables | `SELECT` |
| **DCL** | Data Control Language | Manages permissions and user access security | `GRANT`, `REVOKE` |
| **TCL** | Transaction Control Language | Manages transaction state changes | `COMMIT`, `ROLLBACK`, `SAVEPOINT` |

### Core Data Types Overview
- **Numeric**: `INT`, `BIGINT`, `DECIMAL(precision, scale)`, `FLOAT`, `DOUBLE`
- **Text/String**: `CHAR(n)` (fixed length), `VARCHAR(n)` (variable length), `TEXT`
- **Date/Time**: `DATE` (YYYY-MM-DD), `TIME` (HH:MM:SS), `DATETIME` / `TIMESTAMP`
- **Boolean / Binary**: `BOOLEAN` (`TRUE`/`FALSE`), `BLOB` (binary data), `JSON`

---

## C. PRACTICAL EXAMPLES

### Example 1: Basic — Viewing Database Schema & Simple Data Query
```sql
-- Retrieve all columns for all departments
SELECT department_id, department_name, location
FROM departments;
```
**Line-by-line Explanation:**
- Line 2: Specifies the list of columns to retrieve (`department_id`, `department_name`, `location`).
- Line 3: Specifies the target table (`departments`).

**Expected Output:**
| department_id | department_name | location |
| :--- | :--- | :--- |
| 1 | Engineering | New York |
| 2 | Sales | Chicago |
| 3 | Marketing | San Francisco |
| 4 | Human Resources | New York |
| 5 | Data Science | San Francisco |

---

### Example 2: Intermediate — Filtering by Command Category & Data Types
```sql
-- Retrieve high-earning employees in Engineering or Data Science
SELECT first_name, last_name, salary
FROM employees
WHERE salary >= 100000.00;
```
**Line-by-line Explanation:**
- Line 1: Selects target text columns (`first_name`, `last_name`) and numeric column (`salary`).
- Line 2: Reads from `employees` table.
- Line 3: Applies `WHERE` predicate to filter salaries greater than or equal to $100,000.00 (`DECIMAL` type).

**Expected Output:**
| first_name | last_name | salary |
| :--- | :--- | :--- |
| Alice | Smith | 135000.00 |
| Charlie | Brown | 110000.00 |
| Evan | Wright | 105000.00 |
| Fiona | Gallagher | 125000.00 |

---

### Example 3: Real-World Business Scenario — Data Type Conversion & Column Alias
```sql
-- Generate a clean customer contact roster for marketing campaign outreach
SELECT 
    customer_id AS client_code,
    first_name || ' ' || last_name AS full_name,
    LOWER(email) AS contact_email,
    city || ', ' || country AS location_summary
FROM customers;
```
**Line-by-line Explanation:**
- Line 2: Renames `customer_id` output column header to `client_code` using `AS`.
- Line 3: Concatenates `first_name` and `last_name` with a space to build `full_name`.
- Line 4: Formats `email` string to lower case.
- Line 5: Combines `city` and `country` for formatted location string.
- Line 6: Source table `customers`.

**Expected Output:**
| client_code | full_name | contact_email | location_summary |
| :--- | :--- | :--- | :--- |
| 1 | John Doe | john.doe@gmail.com | New York, USA |
| 2 | Jane Smith | jane.smith@yahoo.com | Los Angeles, USA |

---

## D. COMMON MISTAKES

### 1. Misclassifying Commands
- **Mistake**: Confusing `TRUNCATE` (DDL) with `DELETE` (DML).
- **Why it matters**: `TRUNCATE` resets table structures quickly without logging individual row deletions, and in many databases cannot be rolled back inside a simple transaction.

### 2. Incorrect Data Type Assumptions
- **Mistake**: Using `FLOAT` or `DOUBLE` for financial currency values instead of `DECIMAL(p,s)`.
- **Why it matters**: Floating-point arithmetic suffers from binary rounding errors (e.g., 0.1 + 0.2 != 0.3), leading to discrepancies in monetary analytics.

---

## E. QUICK REVISION

- **Key Point**: SQL is declarative — you ask for *what* data you need, not *how* to compute it.
- **5 Command Categories**:
  - DDL: Structure (`CREATE`, `ALTER`, `DROP`, `TRUNCATE`)
  - DML: Data Manipulation (`INSERT`, `UPDATE`, `DELETE`)
  - DQL: Data Query (`SELECT`)
  - DCL: Security (`GRANT`, `REVOKE`)
  - TCL: Transactions (`COMMIT`, `ROLLBACK`, `SAVEPOINT`)
- **Interview Question**: *"What is the difference between DDL and DML?"*
  - **Answer**: DDL operates on table definitions and schemas (`CREATE`, `ALTER`, `DROP`), auto-committing in most databases. DML operates on data records within tables (`INSERT`, `UPDATE`, `DELETE`) and can be managed inside transaction blocks.
- **Memory Trick**: **D**o **D**esign **D**ata **D**ependably **T**ogether -> **D**DL, **D**ML, **D**QL, **D**CL, **T**CL.
