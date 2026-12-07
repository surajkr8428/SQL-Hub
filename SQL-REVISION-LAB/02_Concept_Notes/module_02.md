# Module 02: Table Schema Management & Data Integrity

---

## A. CONCEPT EXPLANATION

### 1. Schema Management & Data Integrity
Database integrity ensures that data stored in an RDBMS remains accurate, consistent, and reliable across lifecycle operations. Schema management involves creating, modifying, and enforcing structural rules on database objects.

### 2. Primary Keys vs Foreign Keys
- **Primary Key (PK)**: A column (or set of columns) that uniquely identifies each row in a table. It cannot contain `NULL` values.
- **Foreign Key (FK)**: A column that creates a logical link between two tables by referencing the Primary Key of another table, enforcing **Referential Integrity**.

### 3. Constraints Overview
- `NOT NULL`: Prevents missing/null values in a column.
- `UNIQUE`: Ensures all values in a column are distinct.
- `PRIMARY KEY`: Combination of `NOT NULL` and `UNIQUE`.
- `FOREIGN KEY`: Guarantees that referenced values exist in the parent table.
- `CHECK`: Validates that values satisfy a specific boolean logical condition (e.g., `age > 0`).
- `DEFAULT`: Assigns a default value if no value is provided during insertion.

### 4. `DROP` vs `TRUNCATE` vs `DELETE`
- `DELETE`: DML operation. Removes specific rows based on `WHERE` clause. Rows are logged individually; rollback is possible.
- `TRUNCATE`: DDL operation. Deletes ALL rows from a table by deallocating data pages. Fast, resets auto-increment counters.
- `DROP`: DDL operation. Removes the entire table structure along with its data and indexes permanently from the database.

---

## B. SYNTAX

### 1. Table Creation Syntax
```sql
CREATE TABLE table_name (
    column1 data_type CONSTRAINT_RULE,
    column2 data_type CONSTRAINT_RULE,
    PRIMARY KEY (column1),
    FOREIGN KEY (column2) REFERENCES parent_table(parent_column)
);
```

### 2. Alter Table Syntax
```sql
-- Add a new column
ALTER TABLE table_name ADD column_name data_type;

-- Drop an existing column
ALTER TABLE table_name DROP COLUMN column_name;

-- Modify column data type (Syntax varies by SQL dialect)
ALTER TABLE table_name MODIFY column_name new_data_type; -- MySQL
```

---

## C. PRACTICAL EXAMPLES

### Example 1: Basic — Creating a Table with Constraints
```sql
CREATE TABLE project_assignments (
    assignment_id INTEGER PRIMARY KEY AUTOINCREMENT,
    project_name TEXT NOT NULL UNIQUE,
    budget DECIMAL(12,2) CHECK (budget > 0),
    status TEXT DEFAULT 'Planning'
);
```
**Line-by-line Explanation:**
- Line 2: Defines `assignment_id` as an auto-incrementing Primary Key.
- Line 3: `project_name` cannot be null and must be unique across all records.
- Line 4: `CHECK` constraint guarantees budget is strictly positive.
- Line 5: `DEFAULT` constraint sets initial status to 'Planning'.

---

### Example 2: Intermediate — Altering Existing Schemas
```sql
-- Add a target completion date column to projects
ALTER TABLE project_assignments 
ADD target_date DATE;
```
**Line-by-line Explanation:**
- Line 1: Targets table `project_assignments`.
- Line 2: Adds a new `target_date` column with data type `DATE`.

---

### Example 3: Real-World Business Scenario — Audit Table with Foreign Keys
```sql
CREATE TABLE order_audit_log (
    log_id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL,
    old_status TEXT NOT NULL,
    new_status TEXT NOT NULL,
    changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE
);
```
**Line-by-line Explanation:**
- Line 2-5: Defines tracking fields for order status changes.
- Line 6: Defaults timestamp to system current execution time.
- Line 7: `FOREIGN KEY` connects log entries to master `orders` table. `ON DELETE CASCADE` automatically removes audit logs if the parent order is deleted.

---

## D. COMMON MISTAKES

### 1. Missing Foreign Key Indexes
- **Mistake**: Defining Foreign Key columns without creating an index on them.
- **Why it matters**: Join operations and foreign key validation checks require full table scans on parent/child tables if FK columns are unindexed.

### 2. Violating Referential Integrity
- **Mistake**: Attempting to insert a row into a child table with a Foreign Key value that does not exist in the parent table.
- **Error**: `FOREIGN KEY constraint failed`.
- **Fix**: Always insert parent entity records prior to child records.

---

## E. QUICK REVISION

- **Primary Key**: Unique + Not Null.
- **Foreign Key**: Link to parent table Primary Key.
- **Difference Table**:

| Operation | Command Type | Deletes Data? | Removes Schema? | Rollbackable? |
| :--- | :--- | :--- | :--- | :--- |
| `DELETE` | DML | Yes (Filtered) | No | Yes |
| `TRUNCATE` | DDL | Yes (All rows) | No | No (Engine dependent) |
| `DROP` | DDL | Yes (All rows) | Yes | No |

- **Interview Question**: *"What happens when you execute DELETE without a WHERE clause vs TRUNCATE?"*
  - **Answer**: `DELETE` scans and logs each row deletion individually, which is slow for large tables and fires triggers. `TRUNCATE` deallocates data pages instantly, resets identity counters, and does not fire row-level triggers.
