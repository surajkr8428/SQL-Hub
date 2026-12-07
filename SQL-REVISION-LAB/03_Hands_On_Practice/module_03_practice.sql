-- Module 03 Practice: Basic Data Retrieval & Filtering

-- Exercise 1 (Beginner): Retrieve distinct customer cities.
-- Task: Write a query to list all unique cities where customers reside.
SELECT DISTINCT city
FROM customers;

-- Exercise 2 (Intermediate): Advanced string & numeric filtering.
-- Task: Find all products with unit_price between $30 and $300 that contain 'Book' or 'Keyboard' in their name.
SELECT product_id, product_name, unit_price
FROM products
WHERE unit_price BETWEEN 30.00 AND 300.00
  AND (product_name LIKE '%Book%' OR product_name LIKE '%Keyboard%');

-- Exercise 3 (Advanced): Top 3 recent orders pagination.
-- Task: Retrieve the top 3 most recent completed orders, sorted by order_date descending.
SELECT order_id, customer_id, order_date, total_amount
FROM orders
WHERE status = 'Completed'
ORDER BY order_date DESC, total_amount DESC
LIMIT 3;
