# REST Client in VS Code

A practical guide to testing HTTP APIs directly from Visual Studio Code, with examples for Express.js.

## What is REST Client?

The **REST Client** extension lets you send HTTP requests such as `GET`, `POST`, `PUT`, `PATCH`, and `DELETE` directly from VS Code.

You write requests in plain-text files with the `.http` or `.rest` extension, then send them from the editor and inspect the server response.

It is a lightweight, file-based alternative to tools such as Postman. It is especially useful when developing and testing Express.js APIs.

## 1. Install the extension

1. Open the **Extensions** view in VS Code.
2. Search for **REST Client**.
3. Install the extension published by **Huachao Mao**.

[REST Client on the Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=humao.rest-client)

## 2. Send your first GET request

Create a file named `api.http` and add:

```http
GET https://jsonplaceholder.typicode.com/users

###

GET https://jsonplaceholder.typicode.com/posts/1
```

VS Code displays a **Send Request** link above each request. Click it to send the request.

The response opens in a separate editor pane and typically includes:

- HTTP status code
- Response headers
- Response body
- Response time

The `###` separator marks the end of one request and the beginning of another.

## 3. Test an Express.js API

Suppose your `app.js` contains this Express server:

```javascript
const express = require("express");
const app = express();

app.use(express.json());

app.get("/users", (req, res) => {
    res.json([
        { id: 1, name: "Mehdi" },
        { id: 2, name: "Ali" }
    ]);
});

app.post("/users", (req, res) => {
    res.status(201).json({
        message: "User created",
        user: req.body
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
```

Start the server:

```bash
node app.js
```

Now add these requests to `api.http`:

```http
### Get all users
GET http://localhost:3000/users

###

### Create a user
POST http://localhost:3000/users
Content-Type: application/json

{
    "name": "Reza",
    "email": "reza@example.com"
}

###

### Get a user by ID
GET http://localhost:3000/users/1
```

Click **Send Request** above each request to run it.

**Important:** Leave a blank line between the request headers and the JSON body. The `Content-Type` header tells Express and other middleware that the request body contains JSON.

## 4. Define and reuse variables

You can define values once and reuse them throughout the file:

```http
@baseUrl = http://localhost:3000
@token = my-secret-token

### Get users
GET {{baseUrl}}/users

### Authenticated request
GET {{baseUrl}}/profile
Authorization: Bearer {{token}}

### Create a user
POST {{baseUrl}}/users
Content-Type: application/json

{
    "name": "Mehdi",
    "email": "mehdi@example.com"
}
```

This avoids repeating the base URL or other values in every request.

## 5. Query parameters and headers

You can include query parameters and HTTP headers directly:

```http
GET http://localhost:3000/products?limit=10&page=2
Accept: application/json
Authorization: Bearer my-token
```

Here, `limit` and `page` are query parameters. The `Accept` and `Authorization` lines are request headers.

## 6. Reuse data from a previous response

REST Client supports **Response References**, which let you extract values from one response and use them in a later request.

For example, suppose your login endpoint returns:

```json
{
    "token": "abc123"
}
```

Name the login request with `# @name login`, then reference the token in the next request:

```http
### Login
# @name login
POST http://localhost:3000/login
Content-Type: application/json

{
    "username": "mehdi",
    "password": "123456"
}

###

### Get the profile using the login token
GET http://localhost:3000/profile
Authorization: Bearer {{login.response.body.$.token}}
```

In this example:

- `# @name login` assigns the name `login` to the first request.
- `login.response.body.$.token` extracts the `token` property from the JSON response.
- The second request uses that value as its bearer token.

## 7. Other useful features

| Feature               | Use                                                                 |
| --------------------- | ------------------------------------------------------------------- |
| HTTP methods          | Send `GET`, `POST`, `PUT`, `PATCH`, and `DELETE` requests |
| Environment variables | Configure Development and Production environments                   |
| Request variables     | Reuse values across requests                                        |
| Response references   | Extract data from previous responses                                |
| GraphQL               | Send GraphQL requests                                               |
| Multipart requests    | Submit forms and upload files                                       |
| Cookies               | Work with HTTP cookies                                              |

## 8. Suggested folder structure for Express projects

Keep your API requests in a dedicated directory:

```text
project/
├── app.js
├── routes/
├── controllers/
├── models/
└── requests/
    ├── auth.http
    ├── users.http
    └── products.http
```

This keeps your API test requests alongside your application code. Since `.http` files are plain text, you can also track them in Git and review changes like any other source file.

## Practical tips

- Separate requests with `###`.
- Add `Content-Type: application/json` when sending a JSON body.
- Put a blank line between headers and the request body.
- Use variables for repeated values such as the base URL.
- Avoid committing real passwords, API keys, or access tokens. Use local environment files or another secure configuration method.
- Keep related requests in separate files, such as `auth.http`, `users.http`, and `products.http`.

---

**Extension:** [REST Client - Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=humao.rest-client)
