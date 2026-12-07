-- Module 08 Practice: Analytical Window Functions

-- Exercise 1 (Beginner): Employee salary ranking.
-- Task: Assign DENSE_RANK to employees by salary overall across the entire company.
SELECT
    employee_id,
    first_name || ' ' || last_name AS full_name,
    salary,
    DENSE_RANK() OVER (ORDER BY salary DESC) AS company_salary_rank
FROM employees;

-- Exercise 2 (Intermediate): Running customer spend.
-- Task: Calculate cumulative spend for each customer over time using SUM() OVER (PARTITION BY ... ORDER BY ...).
SELECT
    customer_id,
    order_id,
    order_date,
    total_amount,
    SUM(total_amount) OVER (
        PARTITION BY customer_id
        ORDER BY order_date ASC
        ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
    ) AS customer_cumulative_spend
FROM orders;

-- Exercise 3 (Advanced): Order interval analysis with LAG.
-- Task: Find customers whose subsequent orders were placed within 10 days of their previous order.
WITH OrderIntervals AS (
    SELECT
        customer_id,
        order_id,
        order_date,
        LAG(order_date) OVER (PARTITION BY customer_id ORDER BY order_date ASC) AS prev_date
    FROM orders
)
SELECT
    customer_id,
    order_id,
    order_date,
    prev_date,
    CAST(JULIANDAY(order_date) - JULIANDAY(prev_date) AS INT) AS days_between
FROM OrderIntervals
WHERE prev_date IS NOT NULL
  AND (JULIANDAY(order_date) - JULIANDAY(prev_date)) <= 10;
