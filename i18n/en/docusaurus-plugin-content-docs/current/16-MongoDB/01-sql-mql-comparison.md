---
title: "SQL and MongoDB: A Side-by-Side Guide"
sidebar_label: "SQL to MongoDB"
description: A guide for SQL users learning MongoDB, with a comparison of how the two organize data and side-by-side examples of queries, writes, and aggregation in the MongoDB Query Language (MQL).
last_update:
  date: 2024-10-26
keywords: [MongoDB, SQL, SQL to MongoDB]
tags: [MongoDB]
---

## **Terms and concepts** {#術語與概念對照}

If you already know SQL, these are the MongoDB terms and operations you'll run into first.

| **SQL term or concept** | **MongoDB term or concept** |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Database | Database |
| Table | Collection |
| Row | Document (stored as BSON) |
| Column | Field |
| Index | [Index](http://docs.mongodb.org/manual/reference/glossary/#term-index) |
| Table joins | [`$lookup`](https://www.mongodb.com/docs/manual/reference/operator/aggregation/lookup/#mongodb-pipeline-pipe.-lookup) performs a left outer join. Embedding related data in a document can avoid the need for a join. |
| Primary key | [`_id`](https://www.mongodb.com/docs/manual/reference/glossary/#std-term-_id) identifies a document. MongoDB generates an ObjectId if you omit it on insert into a standard collection. |
| Aggregation (for example, `GROUP BY`) | [Aggregation pipeline](https://www.mongodb.com/docs/manual/reference/sql-aggregation-comparison/) |
| `SELECT INTO NEW_TABLE`               | [`$out`](https://www.mongodb.com/docs/manual/reference/operator/aggregation/out/#mongodb-pipeline-pipe.-out)                                          |
| `MERGE INTO TABLE`                    | [`$merge`](https://www.mongodb.com/docs/manual/reference/operator/aggregation/merge/#mongodb-pipeline-pipe.-merge)                                    |
| `UNION ALL`                           | [`$unionWith`](https://www.mongodb.com/docs/manual/reference/operator/aggregation/unionWith/#mongodb-pipeline-pipe.-unionWith)                        |
| transactions                          | [`transactions`](https://www.mongodb.com/docs/manual/core/transactions/#std-label-transactions)                                                       |

## **Server and client executables** {#可執行檔對照}

Most databases have separate tools for running the server and connecting to it. Here's how a few common systems line up.

|                              | **MongoDB** | **MySQL** | **Oracle** | **Informix (IDS)** | **DB2**      |
| ---------------------------- | ----------- | --------- | ---------- | ------------------ | ------------ |
| **Database server** | `mongod` | `mysqld` | `oracle` | `IDS` | `DB2 Server` |
| **Database client** | `mongosh` | `mysql` | `sqlplus` | `DB-Access` | `DB2 Client` |
- The [database server](https://www.mongodb.com/docs/manual/tutorial/manage-mongodb-processes/) executable, `mongod` in MongoDB or `mysqld` in MySQL, starts the server process.
- The [database client](https://www.mongodb.com/docs/mongodb-shell/), `mongosh` in MongoDB, is the command-line tool you use to run queries and administrative commands.

## **Reading data with SELECT and `find`** {#查詢資料-select-與-find-指令對照}

MongoDB's `find` is the counterpart to SQL's `SELECT`. Use it to query documents in a collection, with operators such as [`$gt`](https://www.mongodb.com/docs/manual/reference/operator/query/gt/#mongodb-query-op.-gt) and [`$eq`](https://www.mongodb.com/docs/manual/reference/operator/query/eq/#mongodb-query-op.-eq) to filter the results.

**Related links**

- [MongoDB `find`](https://www.mongodb.com/docs/manual/reference/method/db.collection.find/)
- [MongoDB `countDocuments`](https://www.mongodb.com/docs/manual/reference/method/db.collection.countDocuments/)

### **Read all records** {#查詢所有資料}

```sql
-- SQL
SELECT * FROM people;
```

```jsx
// MongoDB
db.people.find();
```

Both queries read all the data from the `people` table or collection.

### **Select specific fields** {#查詢特定欄位}

```sql
-- SQL
SELECT user_id, status FROM people;
```

```jsx
// MongoDB
db.people.find({}, { user_id: 1, status: 1, _id: 0 });
```

Both queries return just `user_id` and `status`. MongoDB includes `_id` by default, so set `_id: 0` to leave it out.

### **Filter by a comparison** {#使用條件查詢}

```sql
-- SQL
SELECT * FROM people WHERE age > 30;
```

```jsx
// MongoDB
db.people.find({ age: { $gt: 30 } });
```

These return records where `age` is greater than 30. In MongoDB, [`$gt`](https://www.mongodb.com/docs/manual/reference/operator/query/gt/#mongodb-query-op.-gt) means “greater than.”

### **Filter by an exact value** {#查詢特定條件的資料}

```sql
-- SQL
SELECT * FROM people WHERE status = 'A';
```

```jsx
// MongoDB
db.people.find({ status: 'A' });
```

These return all records whose `status` is `'A'`.

### **Count the records** {#計算資料筆數}

```sql
-- SQL
SELECT COUNT(*) FROM people;
```

```jsx
// MongoDB
db.people.countDocuments({});
```

These count every record in `people`.

## **Inserting data with INSERT and `insertOne`** {#插入資料-insert-與-insertone-指令對照}

Use [`insertOne`](https://www.mongodb.com/docs/manual/reference/method/db.collection.insertOne/#mongodb-method-db.collection.insertOne) to add one document or [`insertMany`](https://www.mongodb.com/docs/manual/reference/method/db.collection.insertMany/#mongodb-method-db.collection.insertMany) to add several. MongoDB collections don't require a fixed schema up front, though you can configure schema validation. In a standard collection, an insert without `_id` gets a generated ObjectId.

**Related links**

- [MongoDB `insertOne`](https://www.mongodb.com/docs/manual/reference/method/db.collection.insertOne/)
- [MongoDB `insertMany`](https://www.mongodb.com/docs/manual/reference/method/db.collection.insertMany/)

### **Insert a record** {#插入新資料}

```sql
-- SQL
INSERT INTO people (user_id, age) VALUES ('abc123', 55);
```

```jsx
// MongoDB
db.people.insertOne({ user_id: 'abc123', age: 55 });
```

The MongoDB insert omits `_id`, so the new document gets a generated identifier.

## **Updating data with UPDATE and `updateMany`** {#更新資料-update-與-updatemany-指令對照}

Use [`updateOne`](https://www.mongodb.com/docs/manual/reference/method/db.collection.updateOne/) to update one matching document or [`updateMany`](https://www.mongodb.com/docs/manual/reference/method/db.collection.updateMany/) to update all matches. [`$set`](https://www.mongodb.com/docs/manual/reference/operator/update/set/#mongodb-update-up.-set) assigns a field value, while [`$inc`](https://www.mongodb.com/docs/manual/reference/operator/update/inc/#mongodb-update-up.-inc) increments a numeric field.

### **Update a field** {#更新特定欄位}

```sql
-- SQL
UPDATE people SET age = 30 WHERE user_id = 'abc123';
```

```jsx
// MongoDB
db.people.updateMany({ user_id: 'abc123' }, { $set: { age: 30 } });
```

These set `age` to 30 on every record with `user_id` equal to `'abc123'`.

## **Deleting data with DELETE and `deleteMany`** {#刪除資料-delete-與-deletemany-指令對照}

MongoDB's [`deleteOne`](https://www.mongodb.com/docs/manual/reference/method/db.collection.deleteOne/#mongodb-method-db.collection.deleteOne) and [`deleteMany`](https://www.mongodb.com/docs/manual/reference/method/db.collection.deleteMany/) are the counterparts to SQL's `DELETE`. Use one or the other depending on whether you want to delete one match or all of them.

**Related links**

- [MongoDB `deleteOne`](https://www.mongodb.com/docs/manual/reference/method/db.collection.deleteOne/)
- [MongoDB `deleteMany`](https://www.mongodb.com/docs/manual/reference/method/db.collection.deleteMany/)

### **Delete matching records** {#刪除符合條件的資料}

```sql
-- SQL
DELETE FROM people WHERE status = 'A';
```

```jsx
// MongoDB
db.people.deleteMany({ status: 'A' });
```

These remove every record whose `status` is `'A'`.

### **Delete all records** {#刪除所有資料}

```sql
-- SQL
DELETE FROM people;
```

```jsx
// MongoDB
db.people.deleteMany({});
```

These remove every record from `people`. The table or collection itself remains.

## **Aggregation and data transformation** {#聚合查詢與資料轉換指令對照}

SQL gives you clauses and operators such as `GROUP BY` and `UNION ALL`. In MongoDB, an [aggregation pipeline](https://www.mongodb.com/docs/manual/aggregation/) passes documents through a series of stages. Each stage hands its results to the next one.

| **SQL operation** | **MongoDB aggregation operation** |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Group (`GROUP BY`) | [`$group`](https://www.mongodb.com/docs/manual/reference/operator/aggregation/group/) |
| Combine results (`UNION ALL`) | [`$unionWith`](https://www.mongodb.com/docs/manual/reference/operator/aggregation/unionWith/) |
| Filter groups (`HAVING`) | [`$match`](https://www.mongodb.com/docs/manual/reference/operator/aggregation/match/) after `$group` |
| Sort (`ORDER BY`) | [`$sort`](https://www.mongodb.com/docs/manual/reference/operator/aggregation/sort/) |
| Limit the result (`LIMIT`) | [`$limit`](https://www.mongodb.com/docs/manual/reference/operator/aggregation/limit/) |
| Skip records (`OFFSET`) | [`$skip`](https://www.mongodb.com/docs/manual/reference/operator/aggregation/skip/) |
| Write to a new table (`SELECT INTO NEW_TABLE`) | [`$out`](https://www.mongodb.com/docs/manual/reference/operator/aggregation/out/) |
| Merge into a table (`MERGE INTO TABLE`) | [`$merge`](https://www.mongodb.com/docs/manual/reference/operator/aggregation/merge/) |
| Sum (`SUM`) | [`$sum`](https://www.mongodb.com/docs/manual/reference/operator/aggregation/sum/) |
| Average (`AVG`) | [`$avg`](https://www.mongodb.com/docs/manual/reference/operator/aggregation/avg/) |
| Count (`COUNT(*)`) | [`$count`](https://www.mongodb.com/docs/manual/reference/operator/aggregation/count/) stage for the pipeline, or `$sum: 1` inside each group |
| Minimum (`MIN`) | [`$min`](https://www.mongodb.com/docs/manual/reference/operator/aggregation/min/) |
| Maximum (`MAX`) | [`$max`](https://www.mongodb.com/docs/manual/reference/operator/aggregation/max/) |
| Distinct values (`DISTINCT`) | [`$group`](https://www.mongodb.com/docs/manual/reference/operator/aggregation/group/) for one result per key, or [`$addToSet`](https://www.mongodb.com/docs/manual/reference/operator/aggregation/addToSet/) for an array of unique values within a group |

The examples below compare the operations. MongoDB puts the group key in `_id`, so the resulting documents have a different shape from the SQL rows.

### **Count all orders** {#計算總數}

```sql
-- SQL
SELECT COUNT(*) AS count FROM orders;
```

```jsx
// MongoDB
db.orders.aggregate([
  {
    $group: {
      _id: null,
      count: { $sum: 1 }
    }
  }
]);
```

Both count all orders when there are records to count. For an empty input, SQL's `COUNT(*)` returns 0, while this MongoDB pipeline produces no document.

### **Sum a field** {#計算欄位總和}

```sql
-- SQL
SELECT SUM(price) AS total FROM orders;
```

```jsx
// MongoDB
db.orders.aggregate([
  {
    $group: {
      _id: null,
      total: { $sum: "$price" }
    }
  }
]);
```

These add up the `price` values in `orders`.

### **Sum by customer** {#分組計算總和}

```sql
-- SQL
SELECT cust_id, SUM(price) AS total FROM orders GROUP BY cust_id;
```

```jsx
// MongoDB
db.orders.aggregate([
  {
    $group: {
      _id: "$cust_id",
      total: { $sum: "$price" }
    }
  }
]);
```

These group the orders by `cust_id` and add up the prices for each customer.

### **Sum by customer and sort** {#分組計算並排序}

```sql
-- SQL
SELECT cust_id, SUM(price) AS total FROM orders GROUP BY cust_id ORDER BY total;
```

```jsx
// MongoDB
db.orders.aggregate([
  {
    $group: {
      _id: "$cust_id",
      total: { $sum: "$price" }
    }
  },
  {
    $sort: { total: 1 }
  }
]);
```

These group by `cust_id`, add up the prices, and sort the totals in ascending order.

### **Sum by customer and calendar date** {#分組計算並格式化日期}

```sql
-- SQL
SELECT cust_id, DATE(ord_date) AS order_day, SUM(price) AS total
FROM orders
GROUP BY cust_id, DATE(ord_date);
```

```jsx
// MongoDB
db.orders.aggregate([
  {
    $group: {
      _id: {
        cust_id: "$cust_id",
        ord_date: { $dateToString: { format: "%Y-%m-%d", date: "$ord_date" } }
      },
      total: { $sum: "$price" }
    }
  }
]);
```

These total the prices by `cust_id` and calendar date, dropping the time of day. MongoDB's `$dateToString` defaults to UTC, so for equivalent grouping use UTC for the SQL dates too.

### **Filter groups by count** {#分組後過濾筆數}

```sql
-- SQL
SELECT cust_id, COUNT(*) FROM orders GROUP BY cust_id HAVING COUNT(*) > 1;
```

```jsx
// MongoDB
db.orders.aggregate([
  {
    $group: {
      _id: "$cust_id",
      count: { $sum: 1 }
    }
  },
  {
    $match: { count: { $gt: 1 } }
  }
]);
```

These return each `cust_id` with more than one order, along with its order count.

### **Group by two fields and filter by total** {#多重條件分組計算}

```sql
-- SQL
SELECT cust_id, DATE(ord_date) AS order_day, SUM(price) AS total
FROM orders
GROUP BY cust_id, DATE(ord_date)
HAVING SUM(price) > 250;
```

```jsx
// MongoDB
db.orders.aggregate([
  {
    $group: {
      _id: {
        cust_id: "$cust_id",
        ord_date: { $dateToString: { format: "%Y-%m-%d", date: "$ord_date" } }
      },
      total: { $sum: "$price" }
    }
  },
  {
    $match: { total: { $gt: 250 } }
  }
]);
```

These total prices by customer and calendar date as above, then keep only totals greater than 250.

## **Reference**

- [**SQL to MongoDB Mapping Chart**](https://www.mongodb.com/docs/manual/reference/sql-comparison/)
- [**A reference for common SQL and MongoDB commands**](https://calvertyang.github.io/2013/11/14/sql-to-mongodb-mapping-chart/)
