# Lab 07: Fullstack Prints React Part 2

## Run in GitHub Codespaces

Create a Codespace from this repository. The provided devcontainer starts MongoDB and installs both applications. Wait for installation and the API product import to finish, then open forwarded port **3000**. The app and API post-attach commands start automatically.

If a process stops, restart it in separate terminals from the repository root:

```sh
npm install
npm run dev
```

```sh
npm --prefix node-src install
npm run api
```

The Node API listens on port 3080. Vite forwards `/api` requests to `http://127.0.0.1:3080`, so the browser uses the React application's own origin. No private Codespace URL is hard-coded. Both processes run in the app container through the supplied post-attach commands. If running the API in a separate container instead, set `API_PROXY_TARGET=http://server:3080` before starting Vite.

For local development, supply a running MongoDB instance and set `MONGODB_URI` in the API terminal to your connection string. The default URI uses the course devcontainer's `db` host and demo credentials. Do not commit personal credentials. An independently hosted API can be selected with `VITE_API_URL` before starting or building React.

## Features

- Product list, exact tag filtering, server pagination, and product details use GET requests.
- Cart Context and a reducer manage shared data, header quantity count, removal, and totals.
- Updating quantity replaces the previous value; adding the same product increments it.
- Checkout POSTs the buyer email, products, and PENDING status. Cart contents are cleared only after the API confirms an order ID.
- The supplied order schema stores product IDs rather than line-item quantities. Repeating IDs preserves the selected quantity; the orders page groups matching IDs for display.
- Orders are fetched from the API with loading, empty, error, retry, and pagination states.
- API startup awaits database connection and product seeding. Existing product IDs are not duplicated. Seed prices are illustrative course-demo values.
- This is an unauthenticated course demonstration, not a production payment application. Cart state is in memory and resets on refresh; confirmed orders persist in MongoDB.

## Verification

```sh
npm test -- --run --threads false
npm run build
npm --prefix node-src test
```

The React suite covers navigation, pagination, tag filtering, cart quantities/totals, successful checkout, failed checkout, and API errors. Backend integration tests use a temporary MongoDB process and verify seeding, filtering, pagination, persistent orders, quantities, and invalid input. Their first run downloads a MongoDB test binary and requires internet access. The regular API uses the configured MongoDB database, not the temporary test database.

Submit the GitHub pull request URL to Canvas after uploading/committing these changes and creating the pull request.
