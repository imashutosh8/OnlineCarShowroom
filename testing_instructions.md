# Online Car Showroom - Testing Instructions

Here is a guide to testing your APIs using tools like Postman or curl. 

## 1. Auth APIs (No Token Required)

### Register User (Customer)
**POST** `http://localhost:8080/api/auth/register`
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "password": "password123",
  "role": "CUSTOMER"
}
```

### Register Admin
**POST** `http://localhost:8080/api/auth/register`
```json
{
  "firstName": "Admin",
  "lastName": "User",
  "email": "admin@example.com",
  "password": "adminpassword",
  "role": "ADMIN"
}
```

### Login
**POST** `http://localhost:8080/api/auth/login`
```json
{
  "email": "admin@example.com",
  "password": "adminpassword"
}
```
*Note: Copy the `token` from the response to use in the subsequent requests.*

## 2. Car APIs

### Add a New Car (Requires Admin Token)
**POST** `http://localhost:8080/api/cars`
**Header:** `Authorization: Bearer <your_admin_token>`
```json
{
  "brand": "Toyota",
  "model": "Camry",
  "modelYear": 2023,
  "price": 28000.0,
  "fuelType": "PETROL",
  "transmission": "AUTOMATIC",
  "description": "Reliable sedan with great mileage."
}
```

### Get All Cars (Requires Token)
**GET** `http://localhost:8080/api/cars?brand=toyota&minPrice=20000`
**Header:** `Authorization: Bearer <your_token>`

## 3. Wishlist APIs (Customer Token Recommended)

### Add to Wishlist
**POST** `http://localhost:8080/api/wishlist/1` (Assuming car ID is 1)
**Header:** `Authorization: Bearer <your_token>`

### Get User Wishlist
**GET** `http://localhost:8080/api/wishlist`
**Header:** `Authorization: Bearer <your_token>`

## 4. Order APIs

### Place Order (Checkout)
**POST** `http://localhost:8080/api/orders`
**Header:** `Authorization: Bearer <your_token>`
```json
{
  "carIds": [1]
}
```

### Get My Orders
**GET** `http://localhost:8080/api/orders`
**Header:** `Authorization: Bearer <your_token>`

## Setting up in Postman
1. Open Postman.
2. For each request needing authentication, go to the **Authorization** tab.
3. Select **Bearer Token** as the type.
4. Paste the JWT token received from the `/login` endpoint.
