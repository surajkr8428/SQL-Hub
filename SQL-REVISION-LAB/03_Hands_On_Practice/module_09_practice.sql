-- Module 09 Practice: Database Objects, Architecture & Transactions

-- Exercise 1 (Beginner): View creation.
-- Task: Create a view named 'v_high_value_products' that lists products priced over $100.
CREATE VIEW IF NOT EXISTS v_high_value_products AS
SELECT product_id, product_name, category_id, unit_price
FROM products
WHERE unit_price > 100.00;

-- Exercise 2 (Intermediate): Composite index setup.
-- Task: Create a composite index on the orders table for customer_id and order_date.
CREATE INDEX IF NOT EXISTS idx_orders_customer_date
ON orders(customer_id, order_date);

-- Exercise 3 (Advanced): Transaction rollback simulation.
-- Task: Write a transaction block that updates employee salaries and commits.
BEGIN TRANSACTION;

UPDATE employees
SET salary = salary * 1.05
WHERE department_id = 1; -- 5% raise for Engineering

COMMIT;
