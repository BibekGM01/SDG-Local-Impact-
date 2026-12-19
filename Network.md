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

![Headers of the data.json request](Screenshots/network-data-json-headers.png)

| Header | Value | Meaning |
|--------|-------|---------|
| `Cache-Control` | `public, max-age=0` | Allows public caches to store the response, but it must be revalidated before reuse. |
| `Content-Type` | `application/json; charset=UTF-8` | Identifies the response as JSON data encoded using UTF-8. |
| `ETag` | `W/"af0-1a28dea9d1c"` | Identifies a version of the resource and helps the browser check whether its cached copy is still valid. |

## 3. What Happens on a Second Load

![Network tab, second load](screenshots/network-second-load.png)

When the website is loaded again, the browser checks whether the cached data.json file has changed.

The server responds with **304 Not Modified**, meaning the file has not changed. The browser reuses its cached copy instead of downloading the entire file again.

This reduces unnecessary data transfer and improves loading efficiency.

## 4. Anatomy of the URL

`https://bibekgm01.github.io/SDG-Local-Impact-/#survey`

| Part | Value | Meaning |
|------|-------|---------|
| Scheme | `https` | HTTP over TLS: encrypted. |
| Host | `bibekgm01.github.io` | Subdomain `bibekgm01` of the domain `github.io`. DNS turns it into an IP address. |
| Port | (not written) 443 | The default for https. |
| Path | `/SDG-Local-Impact-/` | The repository folder; the server sends its `index.html`. |
| Fragment | e.g. `#survey` | Never sent to the server; the browser scrolls to the element with that id. |

## 5. DNS result

```
> nslookup bibekgm01.github.io
Addresses:  2606:50c0:8001::153
          2606:50c0:8002::153
          2606:50c0:8000::153
          2606:50c0:8003::153
          185.199.111.153
          185.199.108.153
          185.199.109.153
          185.199.110.153
```

Four IPv4 and four IPv6 addresses: these are GitHub Pages servers, shared by every `github.io` site. Several addresses give load sharing and backup.

## 6. Static or dynamic?

**Static.** GitHub Pages only sends files exactly as they are stored (`index.html`, `style.css`, `script.js`, `data.json`). No code runs on the server, and every visitor gets the same files. The page *feels* dynamic because JavaScript in the browser builds the cards, filters them and saves favourites, but that all happens on the client. New reports are saved only in the visitor's own localStorage, because a static host cannot store them.

## 7. From typing the URL to seeing the page
1. The browser checks its cache and HSTS list, then asks DNS for the IP of `bibekgm01.github.io`.
2. It opens a TCP connection to that IP on port 443 and does the TLS handshake (certificate for `*.github.io`).
3. It sends `GET /SDG-Local-Impact-/`. The CDN returns `200` with the HTML.
4. While parsing the HTML it requests `style.css`,  and `script.js`.
5. `script.js` runs `fetch("data.json")`, gets `200` and JSON, and builds the record cards and summary  in the DOM.
6. The page is painted; later clicks and typing only change the DOM, with no new requests.