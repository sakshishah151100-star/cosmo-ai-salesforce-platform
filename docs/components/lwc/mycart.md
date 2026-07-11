# My Cart (`myCart`)

## Purpose

The **My Cart** component allows customers to review products added to their shopping cart, remove unwanted items, view the total amount, and proceed to checkout.

## Salesforce Features Used

- Lightning Web Components (LWC)
- Experience Cloud
- Apex Controllers
- @wire Service
- refreshApex
- ShowToastEvent
- Lightning Base Components
- Salesforce Lightning Design System (SLDS)

## Key Functionality

- Retrieves cart items from Salesforce.
- Displays product details, quantity, price, and total amount.
- Calculates the grand total dynamically.
- Removes selected items from the cart.
- Initiates the checkout process.
- Refreshes the cart automatically after updates.

## Best Practices Followed

- Uses the `@wire` service for automatic data retrieval.
- Uses `refreshApex` to synchronize UI with backend changes.
- Calculates totals using a getter instead of storing duplicate values.
- Separates UI, business logic, and server-side operations.
- Uses toast notifications to provide user feedback.

## Future Improvements

- Add confirmation before deleting cart items.
- Disable the Checkout button while processing.
- Display detailed error messages for failed operations.
- Support quantity updates directly from the cart.
- Integrate with the Order Management workflow after checkout.