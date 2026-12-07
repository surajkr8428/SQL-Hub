# Quick Revision Notes — Last Minute SQL Refresher

---

## ⚡ 1. The 10 Essential Rules of SQL
1. **Declarative Engine**: SQL specifies *what* data to get, not *how* to loop through it.
2. **Execution Order**: `FROM` -> `WHERE` -> `GROUP BY` -> `HAVING` -> `SELECT` -> `ORDER BY` -> `LIMIT`.
3. **No Aliases in WHERE**: You cannot use `SELECT` column aliases in `WHERE` because `WHERE` runs first.
4. **NULL Rule**: `NULL` is unknown. Never use `= NULL`; always write `IS NULL` or `IS NOT NULL`.
5. **Group By Rule**: Non-aggregated columns in `SELECT` **must** appear in `GROUP BY`.
6. **WHERE vs HAVING**: `WHERE` filters rows *before* grouping; `HAVING` filters groups *after* aggregation.
7. **LEFT JOIN Trap**: Placing right-table filter conditions in `WHERE` turns a `LEFT JOIN` into an `INNER JOIN`.
8. **UNION vs UNION ALL**: `UNION` removes duplicates (slow); `UNION ALL` retains duplicates (fast).
9. **Window Functions**: Aggregate without collapsing rows (keep row identities).
10. **SARGability**: Don't wrap indexed columns in functions inside `WHERE` clauses.

---

## ⚡ 2. Core Command Categories Cheat Sheet
- **DDL** (Schema): `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME`
- **DML** (Data): `INSERT`, `UPDATE`, `DELETE`
- **DQL** (Query): `SELECT`
- **DCL** (Security): `GRANT`, `REVOKE`
- **TCL** (Transactions): `COMMIT`, `ROLLBACK`, `SAVEPOINT`

---

## ⚡ 3. Ranking Window Functions Snapshot
| Function | Ties Handling | Next Rank after Ties | Example Pattern |
| :--- | :--- | :--- | :--- |
| `ROW_NUMBER()` | No ties | Sequential (+1) | 1, 2, 3, 4 |
| `RANK()` | Shares rank | Leaves gaps | 1, 1, 3, 4 |
| `DENSE_RANK()` | Shares rank | **No gaps** | 1, 1, 2, 3 |

---

## ⚡ 4. Fast Formulas to Remember
- **Divide by Zero Protection**: `amount / NULLIF(quantity, 0)`
- **2nd Highest Salary**: `DENSE_RANK() OVER (ORDER BY salary DESC)` -> `WHERE rnk = 2`
- **Deduplication**: `ROW_NUMBER() OVER (PARTITION BY unique_key ORDER BY date DESC)` -> `WHERE seq = 1`
- **Days Elapsed**: `JULIANDAY(end_date) - JULIANDAY(start_date)`
- **MoM Revenue Growth**: `((revenue - LAG(revenue) OVER()) / LAG(revenue) OVER()) * 100`
