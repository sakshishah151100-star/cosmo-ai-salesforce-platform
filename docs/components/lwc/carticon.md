# Cart Icon (`cartIcon`)

## Purpose

The **Cart Icon** component displays the current number of items in the customer's shopping cart and provides quick navigation to the Cart page. It automatically updates the cart count by subscribing to Lightning Message Service (LMS) events.

## Salesforce Features Used

- Lightning Web Components (LWC)
- Lightning Message Service (LMS)
- Message Channels
- NavigationMixin
- Experience Cloud Named Pages
- Lightning Base Components

## Key Functionality

- Displays the shopping cart icon.
- Shows the current number of items in the cart.
- Listens for cart updates using Lightning Message Service.
- Automatically updates the cart badge without refreshing the page.
- Navigates users to the Cart page using Experience Cloud Named Page navigation.

## Best Practices Followed

- Uses Lightning Message Service for loose coupling between components.
- Uses NavigationMixin instead of hardcoded URLs.
- Prevents duplicate message subscriptions.
- Keeps component communication independent and reusable.

## Future Improvements

- Retrieve the cart count from Salesforce when the page loads.
- Unsubscribe from the message channel in `disconnectedCallback()`.
- Add tooltip and accessibility enhancements.
- Display different badge styles based on cart status.