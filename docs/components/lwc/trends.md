# Popular Products (`popularProducts`)

## Purpose

The **Popular Products** component displays trending cosmetic products grouped by category based on customer feedback. It helps customers discover the most positively received products across different categories.

## Salesforce Features Used

- Lightning Web Components (LWC)
- Experience Cloud
- Apex Controllers
- @wire Service
- Salesforce Lightning Design System (SLDS)
- Conditional Rendering
- Reactive Properties

## Key Functionality

- Retrieves popular products from Apex.
- Groups products by category.
- Sorts products based on positive feedback count.
- Displays trending products under their respective categories.
- Shows a loading spinner while data is being retrieved.

## Best Practices Followed

- Uses the `@wire` service for automatic data retrieval.
- Separates server-side and client-side responsibilities.
- Uses client-side JavaScript for grouping and sorting data.
- Implements responsive layouts using SLDS.
- Provides loading indicators for improved user experience.

## Future Improvements

- Display product images and feedback scores.
- Limit results to the Top 5 products per category.
- Navigate directly to the selected product.
- Add search, filters, and pagination.