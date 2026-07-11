# Product Category Picker (`productCategoryPicker`)

## Purpose

The **Product Category Picker** enables customers to browse cosmetic products by category, select quantities, and add products to their shopping cart. It dynamically retrieves category values from Salesforce, displays matching products, and synchronizes the cart count across the Experience Cloud site.

## Salesforce Features Used

- Lightning Web Components (LWC)
- Experience Cloud
- Apex Controllers
- Lightning UI API
- Object Metadata API
- Picklist Values API
- Lightning Message Service (LMS)
- Lightning Base Components
- ShowToastEvent
- Salesforce Lightning Design System (SLDS)

## Key Functionality

- Dynamically loads product categories from Salesforce metadata.
- Retrieves products based on the selected category.
- Displays products in responsive product cards.
- Allows customers to select product quantities.
- Adds selected products to the shopping cart.
- Publishes cart count updates using Lightning Message Service to keep the cart icon synchronized.
- Displays loading indicators and success/error notifications.

## Best Practices Followed

- Uses the Lightning UI API instead of hardcoded picklist values.
- Uses imperative Apex calls for user-driven data retrieval and cart operations.
- Uses Lightning Message Service for component communication without tight coupling.
- Implements loading states to improve user experience.
- Separates UI, business logic, and server-side operations into independent layers.

## Future Improvements

- Add product search, sorting, and pagination.
- Display product images and ratings.
- Disable the "Add to Cart" button while requests are in progress.
- Implement server-side quantity validation and inventory checks.