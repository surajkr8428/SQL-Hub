-- Module 06 Practice: Subqueries, Correlated Queries & CTEs

-- Exercise 1 (Beginner): Subquery filtering.
-- Task: Find all products with a unit_price strictly greater than the average unit price of all products.
SELECT product_id, product_name, unit_price
FROM products
WHERE unit_price > (SELECT AVG(unit_price) FROM products);

-- Exercise 2 (Intermediate): Correlated NOT EXISTS.
-- Task: Find all customers who have NOT placed any orders using NOT EXISTS.
SELECT c.customer_id, c.first_name, c.last_name
FROM customers c
WHERE NOT EXISTS (
    SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id
);

-- Exercise 3 (Advanced): Departmental top earner CTE.
-- Task: Use a CTE to calculate average department salary and find employees earning above their department's average.
WITH DepartmentAvg AS (
    SELECT department_id, AVG(salary) AS avg_dept_salary
    FROM employees
    WHERE department_id IS NOT NULL
    GROUP BY department_id
)
SELECT e.employee_id, e.first_name, e.last_name, e.salary, da.avg_dept_salary
FROM employees e
JOIN DepartmentAvg da ON e.department_id = da.department_id
WHERE e.salary > da.avg_dept_salary;
