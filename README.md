# Sample app

A small to-do list web app that Hive uses for first runs: one server file, one page and a few tests, in plain Node 22 with nothing to install.

```sh
npm start   # then open http://localhost:3000
npm test    # Node's own test runner, no network needed
```

`server.js` serves `public/index.html` and a JSON API at `/api/todos`; `todos.js` keeps the list in memory. MIT licence.
