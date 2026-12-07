-- Module 04 Practice: Group Summaries & Aggregations

-- Exercise 1 (Beginner): Order counts per status.
-- Task: Write a query to count total orders for each order status.
SELECT status, COUNT(*) AS order_count
FROM orders
GROUP BY status;

-- Exercise 2 (Intermediate): Product stock values by category.
-- Task: Calculate total inventory stock quantity and average product price per category_id.
SELECT
    category_id,
    SUM(stock_quantity) AS total_stock,
    ROUND(AVG(unit_price), 2) AS avg_unit_price
FROM products
GROUP BY category_id
HAVING SUM(stock_quantity) > 0;

-- Exercise 3 (Advanced): High-spending customers report.
-- Task: Find customers who spent over $1,000 in total completed orders, showing customer_id and total_spent.
SELECT customer_id, SUM(total_amount) AS total_spent
FROM orders
WHERE status = 'Completed'
GROUP BY customer_id
HAVING SUM(total_amount) > 1000.00
ORDER BY total_spent DESC;
