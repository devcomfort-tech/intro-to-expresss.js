# Tours API

A simple RESTful API built with **Node.js** using the built-in `http` and `fs` modules. The project reads tour information from a local JSON file and provides an API endpoint for retrieving tours.

##  About the Project

This project is a beginner-friendly Node.js API that demonstrates how to:

* Create an HTTP server using Node.js
* Read data from a JSON file
* Parse JSON data into JavaScript
* Handle HTTP requests and responses
* Work with URL routes
* Retrieve a specific tour by its ID
* Return appropriate responses when a tour does not exist

Technologies used:

* **Node.js**
* **JavaScript**
* **Node.js ****`http`**** module**
* **Node.js ****`fs`**** module**
* **JSON**

## 📁 Project Structure

```text
project-folder/
│
├── data/
│   └── data.json
│
├── index.js
│
└── README.md
```

### `index.js`

This is the main server file. It:

1. Imports Node.js's built-in `http` and `fs` modules.
2. Reads the tour data from `data/data.json`.
3. Converts the JSON data into a JavaScript object.
4. Creates an HTTP server.
5. Checks the incoming request method and URL.
6. Returns the requested tour or an appropriate error response.

### `data/data.json`

This file contains the tour data used by the API.

##  Getting Started

### 1. Clone or download the project

Open the project folder in VS Code.

### 2. Make sure Node.js is installed

Check your Node.js installation by running:

```bash
node --version
```

If Node.js is installed, you should see a version number.

### 3. Start the server

Run:

```bash
node index.js
```

The server will start on:

```text
http://localhost:3000
```

##  API Endpoint

### Get a Tour

**Endpoint:**

```text
GET /api/v1/tours/:id
```

Replace `:id` with the ID of the tour you want to retrieve.

### Example

```text
GET /api/v1/tours/3
```

This requests the tour whose ID is `3`.

You can open the following URL in your browser:

```text
http://localhost:3000/api/v1/tours/3
```

##  Tour Not Found

If you request a tour ID that does not exist, for example:

```text
GET /api/v1/tours/99
```

the server returns an appropriate response indicating that the requested tour could not be found.

This demonstrates how the API handles invalid or unavailable resources.

## Example Response

A successful request returns the requested tour as JSON:

```json
{
  "id": 3,
  "name": "The Forest Hiker",
  "duration": 5,
  "difficulty": "easy"
}
```

> The exact fields and values depend on the contents of `data/data.json`.

##  Testing the API

You can test the API directly in your browser or with an API testing tool such as Thunder Client.

### Test an existing tour

```text
http://localhost:3000/api/v1/tours/3
```

### Test a non-existing tour

```text
http://localhost:3000/api/v1/tours/99
```

## What I Learned

This project helped demonstrate the fundamentals of building a Node.js API without Express.

Key concepts include:

* HTTP servers
* Request and response objects
* HTTP methods
* URL routing
* File-system operations
* JSON parsing
* REST API basics
* HTTP status codes
* Handling resources that do not exist

##  Author

**Comfort Sylvester**

This project was created as part of my journey learning **Node.js and backend development**.
