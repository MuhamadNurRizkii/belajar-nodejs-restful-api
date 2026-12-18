# Contact API Spec

## Create Contact API

Endpoint: POST /api/contacts

Headers:

- Authorization: Token

Request Body:

```json
{
  "first_name": "Muhamad",
  "last_name": "Rizki",
  "email": "rizki@gmail.com",
  "phone": "081267895545"
}
```

Response Body Success:

```json
{
  "data": {
    "id": 1,
    "first_name": "Muhamad",
    "last_name": "Rizki",
    "email": "rizki@gmail.com",
    "phone": "081267895545"
  }
}
```

Response Body Error:

```json
{
  "errors": "Email is not valid format"
}
```

## Update Contact API

Endpoint: PUT /api/contacts/:id

Headers:

- Authorization: Token

Request Body:

```json
{
  "first_name": "Muhamad",
  "last_name": "Rizki",
  "email": "rizki@gmail.com",
  "phone": "081267895545"
}
```

Response Body Success:

```json
{
  "data": {
    "id": 1,
    "first_name": "Muhamad",
    "last_name": "Rizki",
    "email": "rizki@gmail.com",
    "phone": "081267895545"
  }
}
```

Response Body Error:

```json
{
  "errors": "Email is not valid format"
}
```

## Get Contact API

Endpoint: GET /api/contacts/:id

Headers:

- Authorization: Token

Response Body Success:

```json
{
  "data": {
    "id": 1,
    "first_name": "Muhamad",
    "last_name": "Rizki",
    "email": "rizki@gmail.com",
    "phone": "081267895545"
  }
}
```

Response Body Error:

```json
{
  "errors": "Contact is not found"
}
```

## Search Contact API

Endpoint: GET /api/contacts

Headers:

- Authorization: Token

Query params :

- name : Search by first_name or last_name using like (optional)
- email : Search by email using like (optional)
- phone : Search by phone using like (optional)
- page : number of page (default 1)
- size : size per page (default 10)

Response Body Success:

```json
{
  "data": [
    {
      "id": 1,
      "first_name": "Muhamad",
      "last_name": "Rizki",
      "email": "rizki@gmail.com",
      "phone": "081267895545"
    },
    {
      "id": 2,
      "first_name": "Muhamad",
      "last_name": "Rizki",
      "email": "rizki@gmail.com",
      "phone": "081267895545"
    }
  ],
  "paging": {
    "page": 1,
    "total_page": 5,
    "total_item": 50
  }
}
```

Response Body Error:

## Remove Contact API

Endpoint: DELETE /api/contacts/:id

Headers:

- Authorization: Token

Response Body Success:

```json
{
  "data": "OK"
}
```

Response Body Error:

```json
{
  "data": "Contact not found"
}
```
