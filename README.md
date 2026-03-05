Backend : Basic Database design and development

REST API using ExpressJS with all HTTP request
methods.

Goal:
Build a simple REST API using Express.js, store data in a
PostgreSQL database.
Notes:
● Use fs module for file read/write
● Send responses in JSON
● Use proper status codes (200, 201, 404, etc.)
● Handle invalid ID or file errors

Method Endpoint Description
GET       /todos Get     all todos
GET       /todos/:id     Get todo by ID
POST      /todos Add     new todo
PUT       /todos/:id     Update todo
DELETE    /todos/:id     Delete todo
