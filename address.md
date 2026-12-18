# Address API Spec

## Create Address API

Enpoint : POST /api/contacts/:contactId/addresses

Headers :

- Authorization : Token

Request Body :

```json
{
  "street": "Jalan ...",
  "city": "Kota ...",
  "province": "Provinsi ...",
  "country": "Negara ....",
  "postal_code": "Kode pos"
}
```

Response Body Success :

```json
{
  "data": {
    "id": 1,
    "street": "Jalan ...",
    "city": "Kota ...",
    "province": "Provinsi ...",
    "country": "Negara ....",
    "postal_code": "Kode pos"
  }
}
```

Response Body Error :

```json
{
  "errors": "Country is required"
}
```

## Update Address API

Enpoint : PUT /api/contacts/:contactId/addresses/:addressId

Headers :

- Authorization : Token

Request Body :

```json
{
  "street": "Jalan ...",
  "city": "Kota ...",
  "province": "Provinsi ...",
  "country": "Negara ....",
  "postal_code": "Kode pos"
}
```

Response Body Success :

```json
{
  "data": {
    "id": 1,
    "street": "Jalan ...",
    "city": "Kota ...",
    "province": "Provinsi ...",
    "country": "Negara ....",
    "postal_code": "Kode pos"
  }
}
```

Response Body Error :

```json
{
  "errors": "Country is required"
}
```

## Get Address API

Enpoint : GET /api/contacts/:contactId/addresses/:addressId

Headers :

- Authorization : Token

Response Body Success :

```json
{
  "data": {
    "id": 1,
    "street": "Jalan ...",
    "city": "Kota ...",
    "province": "Provinsi ...",
    "country": "Negara ....",
    "postal_code": "Kode pos"
  }
}
```

Response Body Error :

```json
{
  "errors": "Contact is not found"
}
```

## List Addresses API

Enpoint : GET /api/contacts/:contactId/addresses

Headers :

- Authorization : Token

Response Body Success :

```json
{
  "data": [
    {
      "id": 1,
      "street": "Jalan ...",
      "city": "Kota ...",
      "province": "Provinsi ...",
      "country": "Negara ....",
      "postal_code": "Kode pos"
    },
    {
      "id": 2,
      "street": "Jalan ...",
      "city": "Kota ...",
      "province": "Provinsi ...",
      "country": "Negara ....",
      "postal_code": "Kode pos"
    }
  ]
}
```

Response Body Error :

```json
{
  "data": "Contact is not found"
}
```

## Remove Address API

Enpoint : DELETE /api/contacts/:contactId/addresses/:addressId

Headers :

- Authorization : Token

Response Body Success :

```json
{
  "data": "OK"
}
```

Response Body Error :

```json
{
  "errors": "Contact is not found"
}
```
