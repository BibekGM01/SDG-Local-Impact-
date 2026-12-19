## 1. Method and Status Code

The website uses the JavaScript Fetch API to retrieve survey records from data.json.

The browser sends an HTTP GET request to access the file.

![Network tab, first load](Screenshots/first-load.png)
| Status Code | Meaning |
|---|---|
| 200 OK | The request was successful, and the resource was returned by the server. |
| 304 Not Modified | The resource has not changed, so the browser can reuse its cached copy. |

The 200 response occurs when the resource is successfully retrieved.
The 304 response helps reduce unnecessary data transfers by using cached resources.

## 2. Three Response Headers

![Headers of the data.json request](Screenshots/)

| Header | Value | Meaning |
|--------|-------|---------|
| `Cache-Control` | `public, max-age=0` | Allows public caches to store the response, but it must be revalidated before reuse. |
| `Content-Type` | `application/json; charset=UTF-8` | Identifies the response as JSON data encoded using UTF-8. |
| `ETag` | `W/"af0-1a28dea9d1c"` | Identifies a version of the resource and helps the browser check whether its cached copy is still valid. |