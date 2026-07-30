# Uzhavan Market

A simple full-stack vegetable marketplace where:

- Farmers can add vegetable listings.
- Customers can search available vegetables.
- Customers can place a basic order.
- The backend updates the remaining stock.

This project contains only a frontend and backend. It does not use a database,
login system or payment gateway. Data is stored in server memory and resets
whenever the server restarts.

## Technology used

- Frontend: HTML, CSS and JavaScript
- Backend: Node.js and Express
- API: REST API with JSON

## Project structure

```text
farmer-vegetable-market/
├── public/
│   ├── index.html       Page structure and forms
│   ├── style.css        Website design and responsive layout
│   └── app.js           API calls and browser interactions
├── server.js            Express backend and temporary data
├── package.json         Project details and dependencies
└── README.md            Setup guide
```

## Run in VS Code

### 1. Install Node.js

Download and install the current Node.js LTS version from:

https://nodejs.org/

After installation, open Command Prompt and check:

```bash
node --version
npm --version
```

Both commands should show a version number.

### 2. Open the project

1. Extract the downloaded ZIP file.
2. Open VS Code.
3. Select **File → Open Folder**.
4. Choose the `farmer-vegetable-market` folder.

### 3. Install the backend package

In VS Code, select **Terminal → New Terminal**, then run:

```bash
npm install
```

This reads `package.json` and installs Express.

### 4. Start the website

Run:

```bash
npm run dev
```

You should see:

```text
Farmer Market is running at http://localhost:3000
```

Open this address in Chrome:

http://localhost:3000

Use `Ctrl + C` in the terminal to stop the server.

You can also use `npm start`. The `dev` command automatically restarts the
backend when you edit and save `server.js`.

## How the project works

### Loading vegetables

1. The browser opens `public/index.html`.
2. `public/app.js` sends `GET /api/vegetables`.
3. `server.js` returns the available vegetables as JSON.
4. JavaScript creates and displays each vegetable card.

### Farmer adds a listing

1. The farmer fills the sell form.
2. JavaScript sends the form data to `POST /api/vegetables`.
3. The backend validates and stores the new listing.
4. The frontend immediately displays it.

### Customer places an order

1. The customer selects **Buy now**.
2. The order form sends data to `POST /api/orders`.
3. The backend checks the available quantity.
4. The backend reduces the stock and returns an order confirmation.

## API routes

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check whether the backend is running |
| GET | `/api/vegetables` | Get all vegetable listings |
| POST | `/api/vegetables` | Add a farmer's vegetable listing |
| POST | `/api/orders` | Place an order and reduce stock |

## Example vegetable request

```json
{
  "farmer": "Arun",
  "phone": "9876543210",
  "name": "Beans",
  "emoji": "🥬",
  "price": 60,
  "quantity": 25,
  "location": "Coimbatore"
}
```

## Important next step

This is a learning/demo project. For a real customer website, connect a
database such as MySQL so listings and orders do not disappear after a restart.
You would also add authentication, payment and stronger security before
publishing it for public use.
