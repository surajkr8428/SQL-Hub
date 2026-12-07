-- Module 01 Practice: SQL Fundamentals & Database Architecture

-- Exercise 1 (Beginner): Retrieve all departments in the enterprise.
-- Task: Write a query to fetch department_name and location from the departments table.
SELECT department_name, location
FROM departments;

-- Exercise 2 (Intermediate): Inspect customer information.
-- Task: Select first_name, last_name, and email for all customers registered in 'Chicago'.
SELECT first_name, last_name, email
FROM customers
WHERE city = 'Chicago';

-- Exercise 3 (Advanced): High compensation report.
-- Task: Retrieve employee full name (concatenated), salary, and hire_date for employees earning more than $90,000.
SELECT first_name || ' ' || last_name AS full_name, salary, hire_date
FROM employees
WHERE salary > 90000.00;
