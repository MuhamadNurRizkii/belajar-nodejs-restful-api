# User API Spec

## Register User API

Endpoint : POST /api/users/register

Request Body :

```json
{
  "username": "rizki",
  "password": "your password",
  "name": "Muhamad Nur Rizki"
}
```

Response Body Success :

```json
{
  "data": {
    "username": "rizki",
    "name": "Muhamad Nur Rizki"
  }
}
```

Response Body Error :

```json
{
  "errors": "Username already registered"
}
```

## Login User API

Endpoint : POST /api/users/login

Request Body :

```json
{
  "username": "rizki",
  "password": "your password"
}
```

Response Body Success :

```json
{
  "data": {
    "token": "unique-token"
  }
}
```

Response Body Error :

```json
{
  "errors": "Username or password wrong"
}
```

## Update User API

Endpoint : PATCH /api/users/current

Headers :

- Authoriztaion : token

Request Body :

```json
{
  "name": "Muhamad Nur Rizki Baru", // optional
  "password": "new password" // optional
}
```

Response Body Success :

```json
{
  "data": {
    "username": "rizki",
    "name": "Muhamad Nur Rizki Baru"
  }
}
```

Response Body Error :

```json
{
  "errors": "Name length max 100"
}
```

## Get User API

Endpoint : GET /api/users/current

Headers :

- Authorization : token

Response Body Success :

```json
{
  "data": {
    "username": "rizki",
    "name": "Muhamad Nur Rizki"
  }
}
```

Response Body Error :

```json
{
  "errors": "Unathorized"
}
```

## Logout User API

Endpoint : DELETE /api/users/logout

Headers :

- Authorization : token

Response Body Success :

```json
{
  "data": "OK"
}
```

Response Body Error :

```json
{
  "errors": "Unathorized"
}
```
