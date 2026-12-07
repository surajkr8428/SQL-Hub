# Master SQL Syntax Guide

---

## 1. DDL Statements (Data Definition Language)

```sql
-- Create Table with All Constraints
CREATE TABLE employees (
    employee_id INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    department_id INTEGER,
    salary DECIMAL(10,2) CHECK (salary > 0),
    hire_date DATE DEFAULT CURRENT_DATE,
    FOREIGN KEY (department_id) REFERENCES departments(department_id)
);

-- Alter Table Schema
ALTER TABLE employees ADD COLUMN phone_number TEXT;
ALTER TABLE employees DROP COLUMN phone_number;

-- Drop vs Truncate
TRUNCATE TABLE employees; -- Deletes all rows, resets identity
DROP TABLE IF EXISTS employees; -- Destroys schema and data
```

---

## 2. DQL Query Template (Data Query Language)

```sql
SELECT DISTINCT
    c.city,
    COUNT(o.order_id) AS total_orders,
    SUM(o.total_amount) AS total_revenue,
    AVG(o.total_amount) AS avg_order_value
FROM customers c
INNER JOIN orders o ON c.customer_id = o.customer_id
WHERE o.status = 'Completed' 
  AND o.order_date >= '2023-01-01'
GROUP BY c.city
HAVING SUM(o.total_amount) > 10000.00
ORDER BY total_revenue DESC
LIMIT 10 OFFSET 0;
```

---

## 3. Advanced CTE & Window Function Syntax

```sql
WITH CustomerRevenue AS (
    SELECT 
        customer_id,
        order_date,
        total_amount,
        SUM(total_amount) OVER (
            PARTITION BY customer_id 
            ORDER BY order_date ASC 
            ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
        ) AS running_total,
        DENSE_RANK() OVER (
            PARTITION BY customer_id 
            ORDER BY total_amount DESC
        ) AS spend_rank
    FROM orders
)
SELECT * FROM CustomerRevenue WHERE spend_rank = 1;
```

---

## 4. Conditional & Null Handling Syntax

```sql
-- COALESCE & NULLIF
SELECT 
    COALESCE(phone, mobile, 'N/A') AS primary_contact,
    revenue / NULLIF(units, 0) AS price_per_unit
FROM sales;

-- CASE Statement
SELECT 
    order_id,
    CASE 
        WHEN total_amount >= 1000 THEN 'VIP'
        WHEN total_amount >= 500 THEN 'High'
        ELSE 'Normal'
    END AS tier
FROM orders;
```
