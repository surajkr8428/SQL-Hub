import { InterviewQuestion } from '../types';

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  {
    id: 'iq_1',
    category: 'Fundamentals',
    difficulty: 'Beginner',
    question: 'What is the difference between SQL and NoSQL databases?',
    answer: 'SQL databases are relational, structured, schema-bound systems (e.g., PostgreSQL, MySQL) that support ACID transactions. NoSQL databases are non-relational, document or key-value systems (e.g., MongoDB, DynamoDB) designed for flexible schemas and horizontal scaling.',
    explanation: 'RDBMS relies on fixed table schemas and foreign key relations. NoSQL trades off ACID guarantees for distributed scalability and dynamic JSON document structures.'
  },
  {
    id: 'iq_2',
    category: 'Filtering & Sorting',
    difficulty: 'Beginner',
    question: 'What is the difference between WHERE and HAVING clauses?',
    answer: 'WHERE filters individual rows BEFORE grouping or aggregation takes place. HAVING filters aggregated summary groups AFTER the GROUP BY clause has executed.',
    explanation: 'WHERE cannot evaluate aggregate functions like SUM() or COUNT(); HAVING is designed specifically to filter aggregate expressions.'
  },
  {
    id: 'iq_3',
    category: 'Joins',
    difficulty: 'Intermediate',
    question: 'What happens when you perform a LEFT JOIN and put a filter on the right table inside the WHERE clause?',
    answer: 'It converts the LEFT JOIN into an INNER JOIN because unmatched rows in the right table produce NULLs, which are filtered out by the WHERE condition.',
    explanation: 'To preserve the LEFT JOIN behavior, right-table filter conditions must be placed inside the ON clause of the join rather than the WHERE clause.'
  },
  {
    id: 'iq_4',
    category: 'Window Functions',
    difficulty: 'Intermediate',
    question: 'How do ROW_NUMBER(), RANK(), and DENSE_RANK() differ when handling duplicate tied values?',
    answer: 'ROW_NUMBER() assigns sequential unique numbers regardless of ties (1, 2, 3, 4). RANK() gives tied items equal numbers and skips subsequent ranks (1, 1, 3, 4). DENSE_RANK() gives tied items equal numbers without skipping ranks (1, 1, 2, 3).',
    explanation: 'Use DENSE_RANK() for top-N queries when ties exist and you want consecutive rank numbers.'
  },
  {
    id: 'iq_5',
    category: 'Performance Tuning',
    difficulty: 'Advanced',
    question: 'What is a non-SARGable query and how do you optimize it?',
    answer: 'A query is non-SARGable when an indexed column is wrapped inside a scalar function (e.g., WHERE YEAR(hire_date) = 2023), preventing B-Tree index lookup. Optimize it by comparing raw dates: WHERE hire_date BETWEEN "2023-01-01" AND "2023-12-31".',
    explanation: 'SARGable predicates allow the query optimizer to perform fast Index Range Scans instead of scanning every page of the table.'
  },
  {
    id: 'iq_6',
    category: 'Output Prediction',
    difficulty: 'Intermediate',
    question: 'What will be the result of executing SELECT COUNT(*) vs SELECT COUNT(manager_id) on a table with 5 rows where 2 manager_ids are NULL?',
    options: [
      'COUNT(*) = 5, COUNT(manager_id) = 3',
      'COUNT(*) = 3, COUNT(manager_id) = 3',
      'COUNT(*) = 5, COUNT(manager_id) = 5',
      'Execution Error'
    ],
    correctOptionIndex: 0,
    answer: 'COUNT(*) = 5, COUNT(manager_id) = 3',
    explanation: 'COUNT(*) counts all table rows including NULLs. COUNT(column_name) ignores NULL values.'
  },
  {
    id: 'iq_7',
    category: 'Advanced Analytics',
    difficulty: 'Advanced',
    question: 'Write the query pattern to compute Month-over-Month (MoM) revenue growth percentage.',
    codeSnippet: `WITH MonthlyRev AS (
    SELECT STRFTIME('%Y-%m', order_date) AS mth, SUM(total_amount) AS rev
    FROM orders WHERE status = 'Completed'
    GROUP BY 1
)
SELECT mth, rev,
  ROUND(((rev - LAG(rev) OVER(ORDER BY mth)) / LAG(rev) OVER(ORDER BY mth)) * 100.0, 2) AS mom_growth_pct
FROM MonthlyRev;`,
    answer: 'Use a CTE to calculate monthly sums, then compute percentage growth with LAG() OVER(ORDER BY month).',
    explanation: 'LAG() accesses the prior month revenue without subqueries.'
  }
];
