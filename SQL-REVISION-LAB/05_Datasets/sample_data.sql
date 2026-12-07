-- SQL Revision Lab: Seed Data Script

-- 1. Departments
INSERT INTO departments (department_id, department_name, location) VALUES
(1, 'Engineering', 'New York'),
(2, 'Sales', 'Chicago'),
(3, 'Marketing', 'San Francisco'),
(4, 'Human Resources', 'New York'),
(5, 'Data Science', 'San Francisco');

-- 2. Employees (Manager Hierarchy & Salary Data)
INSERT INTO employees (employee_id, first_name, last_name, email, department_id, manager_id, salary, hire_date) VALUES
(1, 'Alice', 'Smith', 'alice.smith@company.com', 1, NULL, 135000.00, '2020-01-15'),
(2, 'Bob', 'Jones', 'bob.jones@company.com', 1, 1, 95000.00, '2021-03-20'),
(3, 'Charlie', 'Brown', 'charlie.brown@company.com', 2, NULL, 110000.00, '2019-06-10'),
(4, 'Diana', 'Prince', 'diana.prince@company.com', 2, 3, 72000.00, '2022-02-01'),
(5, 'Evan', 'Wright', 'evan.wright@company.com', 3, NULL, 105000.00, '2020-11-05'),
(6, 'Fiona', 'Gallagher', 'fiona.g@company.com', 5, 1, 125000.00, '2021-08-12'),
(7, 'George', 'Clark', 'george.clark@company.com', 5, 6, 88000.00, '2023-01-10'),
(8, 'Hannah', 'Abbott', 'hannah.a@company.com', 1, 1, 95000.00, '2022-05-18'), -- Duplicate salary with Bob
(9, 'Ian', 'Malcolm', 'ian.m@company.com', NULL, NULL, 60000.00, '2023-04-01'); -- Unassigned Department

-- 3. Customers (Includes duplicate-looking names and NULL cities/locations for testing NULL handling)
INSERT INTO customers (customer_id, first_name, last_name, email, city, country, signup_date) VALUES
(1, 'John', 'Doe', 'john.doe@gmail.com', 'New York', 'USA', '2023-01-05'),
(2, 'Jane', 'Smith', 'jane.smith@yahoo.com', 'Los Angeles', 'USA', '2023-01-12'),
(3, 'Robert', 'Johnson', 'r.johnson@outlook.com', 'Chicago', 'USA', '2023-02-01'),
(4, 'Emily', 'Davis', 'emily.davis@gmail.com', 'Houston', 'USA', '2023-02-15'),
(5, 'Michael', 'Wilson', 'm.wilson@domain.com', 'Phoenix', 'USA', '2023-03-02'),
(6, 'Sarah', 'Miller', 'sarah.m@gmail.com', 'Seattle', 'USA', '2023-03-20'),
(7, 'David', 'Taylor', 'david.t@yahoo.com', 'Chicago', 'USA', '2023-04-05'),
(8, 'John', 'Doe', 'john.doe2@gmail.com', 'New York', 'USA', '2023-04-18'); -- Same name, different email

-- 4. Categories
INSERT INTO categories (category_id, category_name, description) VALUES
(1, 'Electronics', 'Gadgets, devices, and electronic hardware'),
(2, 'Computers', 'Laptops, desktops, and computer components'),
(3, 'Accessories', 'Peripheral devices and cabling'),
(4, 'Books', 'Technical and non-technical reading materials'),
(5, 'Apparel', 'Branded clothing and accessories');

-- 5. Products
INSERT INTO products (product_id, product_name, category_id, unit_price, stock_quantity) VALUES
(101, 'MacBook Pro 16"', 2, 2499.99, 15),
(102, 'Dell XPS 15', 2, 1799.50, 25),
(103, 'Wireless Noise-Canceling Headphones', 1, 299.99, 50),
(104, 'Mechanical Gaming Keyboard', 3, 129.99, 100),
(105, 'Ergonomic Wireless Mouse', 3, 49.99, 150),
(106, 'SQL in 10 Minutes', 4, 34.99, 200),
(107, 'Designing Data-Intensive Applications', 4, 45.00, 80),
(108, '4K Ultra-HD Monitor 27"', 1, 449.99, 30),
(109, 'USB-C Docking Station', 3, 89.99, 0); -- Out of stock product

-- 6. Orders
INSERT INTO orders (order_id, customer_id, order_date, status, total_amount) VALUES
(1001, 1, '2023-05-01', 'Completed', 2799.98),
(1002, 2, '2023-05-03', 'Completed', 1799.50),
(1003, 3, '2023-05-04', 'Completed', 384.98),
(1004, 1, '2023-05-10', 'Completed', 49.99),
(1005, 4, '2023-05-12', 'Pending', 449.99),
(1006, 5, '2023-05-15', 'Cancelled', 129.99),
(1007, 6, '2023-05-18', 'Completed', 2544.99),
(1008, 7, '2023-05-20', 'Shipped', 79.99),
(1009, 2, '2023-06-01', 'Completed', 49.99),
(1010, 1, '2023-06-05', 'Completed', 299.99);

-- 7. Order Items
INSERT INTO order_items (item_id, order_id, product_id, quantity, unit_price, discount) VALUES
(1, 1001, 101, 1, 2499.99, 0.00),
(2, 1001, 103, 1, 299.99, 0.00),
(3, 1002, 102, 1, 1799.50, 0.00),
(4, 1003, 103, 1, 299.99, 0.10), -- 10% discount
(5, 1003, 105, 2, 49.99, 0.00),
(6, 1004, 105, 1, 49.99, 0.00),
(7, 1005, 108, 1, 449.99, 0.00),
(8, 1006, 104, 1, 129.99, 0.00),
(9, 1007, 101, 1, 2499.99, 0.00),
(10, 1007, 107, 1, 45.00, 0.00),
(11, 1008, 106, 2, 34.99, 0.05),
(12, 1009, 105, 1, 49.99, 0.00),
(13, 1010, 103, 1, 299.99, 0.00);

-- 8. Payments
INSERT INTO payments (payment_id, order_id, payment_date, payment_method, amount, payment_status) VALUES
(501, 1001, '2023-05-01', 'Credit Card', 2799.98, 'Success'),
(502, 1002, '2023-05-03', 'PayPal', 1799.50, 'Success'),
(503, 1003, '2023-05-04', 'Credit Card', 384.98, 'Success'),
(504, 1004, '2023-05-10', 'Debit Card', 49.99, 'Success'),
(505, 1005, '2023-05-12', 'Credit Card', 449.99, 'Pending'),
(506, 1006, '2023-05-15', 'PayPal', 129.99, 'Refunded'),
(507, 1007, '2023-05-18', 'Bank Transfer', 2544.99, 'Success'),
(508, 1008, '2023-05-20', 'Credit Card', 79.99, 'Success'),
(509, 1009, '2023-06-01', 'PayPal', 49.99, 'Success'),
(510, 1010, '2023-06-05', 'Credit Card', 299.99, 'Success');
