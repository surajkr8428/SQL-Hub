# SQL Topic Practice Challenges (Easy -> Medium -> Hard)

---

## 🟢 Easy Challenge 1: Single-Table Filtering & Sorting
**Problem**: Write a query to find all products in category 1 or 2 with stock > 0, ordered by unit_price descending.
```sql
SELECT product_id, product_name, category_id, unit_price, stock_quantity
FROM products
WHERE category_id IN (1, 2) AND stock_quantity > 0
ORDER BY unit_price DESC;
```

---

## 🟡 Medium Challenge 2: Multi-Table Revenue Analysis
**Problem**: Calculate total completed revenue by department name.
```sql
SELECT 
    d.department_name,
    COUNT(e.employee_id) AS staff_count,
    COALESCE(SUM(e.salary), 0.00) AS total_payroll
FROM departments d
LEFT JOIN employees e ON d.department_id = e.department_id
GROUP BY d.department_id, d.department_name
ORDER BY total_payroll DESC;
```

---

## 🔴 Hard Challenge 3: Customer Purchase Streak Analysis
**Problem**: Find customers who placed orders in two consecutive months (May 2023 and June 2023).
```sql
WITH MonthlyOrders AS (
    SELECT DISTINCT 
        customer_id, 
        STRFTIME('%Y-%m', order_date) AS order_month
    FROM orders
    WHERE status = 'Completed'
)
SELECT c.customer_id, c.first_name, c.last_name
FROM customers c
JOIN MonthlyOrders m1 ON c.customer_id = m1.customer_id AND m1.order_month = '2023-05'
JOIN MonthlyOrders m2 ON c.customer_id = m2.customer_id AND m2.order_month = '2023-06';
```
