-- Module 05 Practice: Multi-Table Operations (Joins & Set Operators)

-- Exercise 1 (Beginner): Department employee listing.
-- Task: Join employees and departments to list first_name, last_name, salary, and department_name.
SELECT e.first_name, e.last_name, e.salary, d.department_name
FROM employees e
INNER JOIN departments d ON e.department_id = d.department_id;

-- Exercise 2 (Intermediate): Unsold products detection.
-- Task: Use a LEFT JOIN to list all products that have never been ordered.
SELECT p.product_id, p.product_name, p.unit_price
FROM products p
LEFT JOIN order_items oi ON p.product_id = oi.product_id
WHERE oi.item_id IS NULL;

-- Exercise 3 (Advanced): Full regional contact stream.
-- Task: Combine employee emails and customer emails into a single distinct contact list using UNION.
SELECT email, 'Employee' AS role FROM employees
UNION
SELECT email, 'Customer' AS role FROM customers;
