-- Module 10 Practice: Performance Optimization & Real-World Business Analytics

-- Exercise 1 (Beginner): 2nd Highest Salary query.
-- Task: Find the 2nd highest employee salary using DENSE_RANK.
WITH SalaryRankings AS (
    SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk
    FROM employees
)
SELECT DISTINCT salary AS second_highest_salary
FROM SalaryRankings
WHERE rnk = 2;

-- Exercise 2 (Intermediate): Deduplicating records.
-- Task: Retrieve customer details deduplicated by email address keeping the most recent customer_id.
WITH DeduplicatedCustomers AS (
    SELECT
        customer_id,
        first_name,
        last_name,
        email,
        city,
        ROW_NUMBER() OVER (PARTITION BY email ORDER BY customer_id DESC) AS seq
    FROM customers
)
SELECT customer_id, first_name, last_name, email, city
FROM DeduplicatedCustomers
WHERE seq = 1;

-- Exercise 3 (Advanced): Customer retention & lifetime value summary.
-- Task: Compute lifetime spend and total orders per customer, flagging active vs inactive customers.
SELECT
    c.customer_id,
    c.first_name || ' ' || c.last_name AS customer_name,
    COUNT(o.order_id) AS lifetime_orders,
    COALESCE(SUM(o.total_amount), 0.00) AS lifetime_value,
    CASE
        WHEN COUNT(o.order_id) > 0 THEN 'Active Purchaser'
        ELSE 'Prospect / Inactive'
    END AS account_status
FROM customers c
LEFT JOIN orders o ON c.customer_id = o.customer_id AND o.status = 'Completed'
GROUP BY c.customer_id, c.first_name, c.last_name
ORDER BY lifetime_value DESC;
