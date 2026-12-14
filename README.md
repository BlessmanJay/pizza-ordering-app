# Fast React Pizza Co.

Fast React Pizza Co. is a responsive pizza ordering single-page application built as a practical React project. Customers can enter their name, browse the live menu, add pizzas to a cart, update quantities, clear their cart, enter an order, optionally request priority delivery, locate their address, place the order, track it, search for an existing order, and upgrade an order to priority after submission.

The application emphasizes modern React patterns including React Router data APIs, Redux Toolkit state management, reusable UI components, geolocation, API-driven loading and mutations, route actions, loaders, loading indicators, and responsive Tailwind CSS styling.

## Table of contents

- [Fast React Pizza Co.](#fast-react-pizza-co)
  - [Table of contents](#table-of-contents)
  - [Features](#features)
    - [Customer onboarding](#customer-onboarding)
    - [Menu browsing](#menu-browsing)
    - [Cart management](#cart-management)
    - [Order creation](#order-creation)
    - [Order tracking and search](#order-tracking-and-search)
    - [Priority upgrades](#priority-upgrades)
  - [Application routes](#application-routes)
  - [Technology stack](#technology-stack)
    - [Core](#core)
    - [Routing](#routing)
    - [State](#state)
    - [Styling](#styling)
    - [Tooling](#tooling)
  - [Architecture](#architecture)
  - [State management](#state-management)
    - [User state](#user-state)
    - [Cart state](#cart-state)
  - [Ordering workflow](#ordering-workflow)
  - [External services](#external-services)
    - [Restaurant API](#restaurant-api)
    - [Reverse geocoding](#reverse-geocoding)
    - [Optional JSON Server menu data](#optional-json-server-menu-data)
  - [Getting started](#getting-started)
    - [Prerequisites](#prerequisites)
    - [Installation](#installation)
    - [Development server](#development-server)
    - [Optional local menu server](#optional-local-menu-server)
    - [Production build](#production-build)
    - [Preview the production build](#preview-the-production-build)
  - [Available scripts](#available-scripts)
  - [Project structure](#project-structure)
  - [Data models](#data-models)
    - [Menu item](#menu-item)
    - [Cart item](#cart-item)
    - [New order](#new-order)
    - [Order response](#order-response)
  - [Responsive design](#responsive-design)
  - [Error and loading behavior](#error-and-loading-behavior)
    - [Route loading](#route-loading)
    - [Address loading](#address-loading)
    - [Form submission](#form-submission)
    - [Validation](#validation)
    - [API and route errors](#api-and-route-errors)
  - [Development notes](#development-notes)
  - [Linting and production build](#linting-and-production-build)
  - [Known limitations](#known-limitations)
  - [Possible improvements](#possible-improvements)
  - [License](#license)

## Features

### Customer onboarding

- The home page welcomes the customer and asks for a name.
- The name is stored in the Redux user state.
- Submitting a name navigates the customer to the menu.
- The name appears in the application header and in the cart experience.
- A customer can continue directly to the menu after a name has already been entered.

### Menu browsing

- Pizza menu data is loaded by a React Router loader.
- Each pizza displays its name, ingredients, unit price, image, and availability.
- Sold-out pizzas are visually muted and cannot be added to the cart.
- The menu uses the restaurant API by default.
- Pizza cards update based on whether an item is already in the cart.

### Cart management

- Customers can add a pizza from the menu.
- Duplicate pizzas are represented as one cart entry with an adjusted quantity.
- Cart items can be increased or decreased.
- A quantity of zero removes the item automatically.
- Individual cart items can be deleted.
- The cart can be cleared in one action.
- A fixed cart overview appears at the bottom of the layout when the cart contains items.
- The overview shows the total quantity and total cart price.
- Currency values are formatted in USD.

### Order creation

- The order form requires the customer's name, phone number, address, and cart data.
- The customer name is prefilled from Redux state.
- The browser geolocation API can obtain the customer's position.
- Geoapify reverse geocoding converts the position into an address suggestion.
- The address field is disabled while address lookup is in progress.
- Customers can choose priority delivery.
- Priority delivery adds 20 percent of the cart subtotal.
- The form validates phone numbers and displays an inline error for invalid values.
- Successful submission creates an order through the restaurant API.
- The customer is redirected to the new order's detail route.
- The Redux cart is cleared after order creation.

### Order tracking and search

- Customers can open an order through `/order/:orderId`.
- The order page displays its ID, status, estimated delivery time, total prices, priority status, and cart contents.
- The estimated delivery countdown is calculated locally from the API's delivery timestamp.
- The header includes a compact order search field.
- Entering an order ID navigates directly to that order.
- The order view loads menu data in the background to display ingredient details for each item.

### Priority upgrades

- An order that is not already marked as priority can be upgraded.
- The priority update is submitted with React Router's fetcher mechanism.
- The request uses an HTTP PATCH call to the restaurant API.

## Application routes

| Route | Component | Purpose |
| --- | --- | --- |
| `/` | `Home` | Entry page and customer-name collection |
| `/menu` | `Menu` | Loads and displays the pizza menu |
| `/cart` | `Cart` | Reviews and modifies cart contents |
| `/order/new` | `CreateOrder` | Validates and submits a new order |
| `/order/:orderId` | `Order` | Searches for, loads, and tracks an order |

The application uses `createBrowserRouter` and nested route rendering. `AppLayout` supplies the shared header, outlet, navigation loader, and cart overview. Route-level loaders and actions are used for menu retrieval, order retrieval, order creation, and priority updates.

## Technology stack

### Core

- React 18
- React DOM 18
- JavaScript ES modules
- Vite 4

### Routing

- React Router DOM 6
- Browser router
- Nested layouts
- Data loaders
- Form and route actions
- Fetcher-based mutations
- Redirects
- Route-level error elements

### State

- Redux Toolkit
- React Redux

### Styling

- Tailwind CSS 3
- PostCSS
- Autoprefixer
- Responsive utility classes
- Custom loading and input styles

### Tooling

- ESLint 8
- React ESLint plugins
- Prettier 3
- Prettier Tailwind CSS plugin
- Vite ESLint integration
- JSON Server

## Architecture

The application follows a feature-oriented source layout:

- `features/cart` contains cart UI and cart state.
- `features/menu` contains menu loading and menu item UI.
- `features/order` contains order creation, search, tracking, and priority updates.
- `features/user` contains customer identity and address lookup state.
- `ui` contains shared layout and reusable presentation components.
- `services` contains external API integrations and sample menu JSON.
- `utils` contains currency, date, and delivery-time helpers.

React Router owns navigation and route-driven API operations. Redux Toolkit owns the in-memory cart and user/address state. Components read state with selectors and dispatch Redux actions for cart mutations and customer updates.

## State management

The store is configured in `src/store.js` and contains two slices:

```text
store
|-- user
`-- cart
```

### User state

The user slice manages:

| Field | Purpose |
| --- | --- |
| `username` | Customer name used by the home page, header, and checkout |
| `status` | Geocoding status: `idle`, `loading`, or `error` |
| `position` | Browser latitude and longitude |
| `address` | Reverse-geocoded address string |
| `error` | Address lookup error message |

Address lookup uses `createAsyncThunk` and exposes pending, fulfilled, and rejected states.

### Cart state

The cart slice stores an array of pizza items. Each item includes:

- `pizzaId`
- `name`
- `quantity`
- `unitPrice`
- `totalPrice`

The slice provides actions for:

- Adding an item
- Deleting an item
- Increasing quantity
- Decreasing quantity
- Clearing the cart

Selectors calculate:

- Complete cart contents
- Total item quantity
- Total cart price
- Quantity for a pizza by ID

The cart and user data are in memory; a full page reload resets Redux state. The application does not currently persist state in local storage or a database.

## Ordering workflow

1. The customer opens the home page.
2. The customer enters a name and is navigated to `/menu`.
3. Menu items are loaded through the React Router menu loader.
4. The customer adds pizzas or updates quantities.
5. The persistent cart overview provides access to `/cart`.
6. The customer reviews cart entries and can delete or clear items.
7. The customer selects “Order pizzas” to open `/order/new`.
8. The form prefills the customer name.
9. The customer supplies a valid phone number and address.
10. Optional browser geolocation retrieves and reverse-geocodes an address.
11. The customer can opt into priority delivery.
12. The form calculates the price including the 20 percent priority surcharge.
13. The form submits the cart and delivery details to the restaurant API.
14. The cart is cleared after successful submission.
15. The customer is redirected to `/order/<order-id>`.
16. The order page loads order details and can display estimated arrival and status.
17. If not already prioritized, the customer can upgrade the order.
18. The customer can find the order again with the header search field.

## External services

### Restaurant API

The restaurant API is configured in `src/services/apiRestaurant.js`:

```text
https://react-fast-pizza-api.jonas.io/api
```

It provides:

| Operation | HTTP method | Endpoint |
| --- | --- | --- |
| Read menu | GET | `/menu` |
| Read order | GET | `/order/:id` |
| Create order | POST | `/order` |
| Update order | PATCH | `/order/:id` |

Menu responses are treated as objects containing a `data` array. The API can produce route or network errors, which are surfaced through React Router's error UI.

### Reverse geocoding

`src/services/apiGeocoding.js` uses browser geolocation and Geoapify reverse geocoding:

```text
https://api.geoapify.com/v1/geocode/reverse
```

Browser permission is required for geolocation. Address lookup can fail if permission is denied, the device cannot determine a position, or the external geocoding request fails.

### Optional JSON Server menu data

`src/services/pizza.json` contains sample pizza records. The package includes JSON Server and defines:

```bash
npm run server
```

This starts JSON Server on port `8000`. The application defaults to the remote restaurant API, so local JSON Server is not required for normal use and full order creation still depends on the restaurant API. To use JSON Server solely as a menu source, update `API_URL` in `src/services/apiRestaurant.js` to the appropriate local endpoint.

## Getting started

### Prerequisites

- Node.js 18 or newer is recommended.
- npm.
- Internet access for the remote restaurant API and reverse-geocoding API.
- A browser that supports geolocation for address lookup.

### Installation

From the project directory:

```bash
npm install
```

### Development server

```bash
npm run dev
```

Vite listens on the host interface and prints the local URL in the terminal, commonly:

```text
http://localhost:5173
```

### Optional local menu server

In a second terminal:

```bash
npm run server
```

It defaults to:

```text
http://localhost:8000
```

Update the API configuration before pointing menu requests at this server.

### Production build

```bash
npm run build
```

The build output is generated in `dist/`.

### Preview the production build

```bash
npm run preview
```

## Available scripts

| Script | Command | Description |
| --- | --- | --- |
| Development | `npm run dev` | Starts Vite with host access |
| Build | `npm run build` | Creates an optimized production bundle |
| Lint | `npm run lint` | Runs ESLint across JavaScript and JSX with zero warnings allowed |
| Preview | `npm run preview` | Serves the generated production build |
| Server | `npm run server` | Starts JSON Server on port 8000 |

## Project structure

```text
fast-react-pizza/
|-- public/
|-- src/
|   |-- features/
|   |   |-- cart/
|   |   |   |-- Cart.jsx
|   |   |   |-- CartItem.jsx
|   |   |   |-- CartOverview.jsx
|   |   |   |-- DeleteItem.jsx
|   |   |   |-- EmptyCart.jsx
|   |   |   |-- UpdateItemQuantity.jsx
|   |   |   `-- cartSlice.js
|   |   |-- menu/
|   |   |   |-- Menu.jsx
|   |   |   `-- MenuItem.jsx
|   |   |-- order/
|   |   |   |-- CreateOrder.jsx
|   |   |   |-- Order.jsx
|   |   |   |-- OrderItem.jsx
|   |   |   |-- SearchOrder.jsx
|   |   |   `-- UpdateOrder.jsx
|   |   `-- user/
|   |       |-- CreateUser.jsx
|   |       |-- Username.jsx
|   |       `-- userSlice.js
|   |-- services/
|   |   |-- apiGeocoding.js
|   |   |-- apiRestaurant.js
|   |   `-- pizza.json
|   |-- ui/
|   |   |-- AppLayout.jsx
|   |   |-- Button.jsx
|   |   |-- Error.jsx
|   |   |-- Header.jsx
|   |   |-- Home.jsx
|   |   |-- LinkButton.jsx
|   |   `-- Loader.jsx
|   |-- utils/
|   |   `-- helpers.js
|   |-- App.jsx
|   |-- index.css
|   |-- main.jsx
|   `-- store.js
|-- .eslintrc.cjs
|-- .eslintrc.json
|-- index.html
|-- package.json
|-- postcss.config.js
|-- tailwind.config.js
|-- vite.config.js
`-- README.md
```

## Data models

### Menu item

```js
{
  id: 1,
  name: "Margherita",
  unitPrice: 12,
  imageUrl: "https://example.com/pizza.jpg",
  ingredients: ["tomato", "mozzarella", "basil"],
  soldOut: false
}
```

### Cart item

```js
{
  pizzaId: 1,
  name: "Margherita",
  quantity: 2,
  unitPrice: 12,
  totalPrice: 24
}
```

### New order

```js
{
  customer: "Example Customer",
  phone: "+1 555 123 4567",
  address: "Example Address",
  priority: true,
  cart: [
    {
      pizzaId: 1,
      name: "Margherita",
      quantity: 2,
      unitPrice: 12,
      totalPrice: 24
    }
  ],
  position: ""
}
```

The hidden position field is populated when geolocation and longitude/latitude values are both available.

### Order response

The application expects the order API to return fields such as:

- `id`
- `customer`
- `status`
- `priority`
- `priorityPrice`
- `orderPrice`
- `estimatedDelivery`
- `cart`

## Responsive design

The interface uses Tailwind's mobile-first breakpoints:

| Prefix | Minimum width |
| --- | --- |
| `sm` | 640px |
| `md` | 768px |
| `lg` | 1024px |
| `xl` | 1280px |
| `2xl` | 1536px |

The layout adapts from compact mobile controls to larger spacing and typography on wider screens. Header, form, cart, and order sections use flex and grid utilities to resize safely.

The app shell uses a three-row grid:

```text
Header
Scrollable main outlet
Cart overview
```

The page viewport height uses `100dvh`, and the main content area uses a centered maximum width.

## Error and loading behavior

### Route loading

React Router displays a full-page loader whenever navigation enters a loading state.

### Address loading

The address input is disabled during reverse-geocoding, and the geolocation button is disabled until the lookup finishes.

### Form submission

The order submit button is disabled while the form action is submitting and changes its text to “Placing order...”.

### Validation

- Customer name input is required by the home form logic.
- New-order name and address inputs use HTML required validation.
- Phone numbers are checked with an application regular expression.
- Invalid phone numbers show inline feedback.

### API and route errors

Route-level error elements render API failures and missing-order errors. The error page includes a back action and displays the route error message or data.

## Development notes

- React Strict Mode is enabled in `src/main.jsx`.
- React Router is initialized in `src/App.jsx`.
- The Redux Provider wraps the complete router.
- Cart state is intentionally not persisted by default.
- The menu API response shape is `menu.data`, not a direct array.
- `formatCurrency` formats values as USD.
- `calcMinutesLeft` calculates positive or negative remaining minutes from an ISO delivery date.
- Sold-out menu entries remain visible but cannot be added.
- Decreasing a cart item's quantity to zero removes that item through a case reducer.
- The order view fetches menu ingredients with a route fetcher for richer order-item details.

## Linting and production build

Run linting:

```bash
npm run lint
```

The script runs ESLint across JavaScript and JSX and is configured to report unused ESLint directives and to fail when any warning is present.

Build for production:

```bash
npm run build
```

Vite validates and transforms the application before creating optimized assets in `dist/`.

## Known limitations

- Redux state is in-memory and is lost after a reload.
- The project does not include authentication or protected customer accounts.
- There is no payment processing integration.
- The cart does not persist between browser sessions.
- Phone validation is a regular expression and may not cover every international format.
- Geolocation only works in a browser context and with the user's permission.
- Address lookup depends on an external API key and network availability.
- JSON Server is available for menu sample data but is not the default complete order backend.
- The UI does not define dedicated test suites or automated test scripts.
- The Geoapify API key is currently embedded as a client-side application constant.
- The order API and geocoding API may impose availability or request limits.

## Possible improvements

- Persist cart and user state in local storage.
- Replace hard-coded service configuration with environment variables.
- Add unit and integration tests with Vitest and Testing Library.
- Add end-to-end tests for checkout and order tracking.
- Add loading skeletons for menu and order details.
- Improve phone and address validation.
- Add authentication or customer profiles.
- Add payment-provider integration.
- Introduce stronger domain models and TypeScript.
- Add pagination or filtering to the pizza menu.
- Add order history for the current customer.
- Add offline and network error recovery.
- Add confirmation dialogs for clearing or deleting cart items.
- Add an accessible screen-reader status region for cart and loading updates.
- Move deployment configuration and API endpoints into environment-specific files.

## License

This project is provided as a React learning and demonstration application. No explicit open-source license is currently included in the repository.
