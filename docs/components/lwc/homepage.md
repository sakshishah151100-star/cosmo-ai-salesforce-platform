# Home Page (`homePage`)

## Purpose

Serves as the landing page of the Salesforce Experience Cloud application. It introduces the cosmetic brand, highlights key product values, and provides a clear call-to-action that directs customers to the Products page.

## Salesforce Features Used

* Lightning Web Components (LWC)
* Salesforce Experience Cloud
* Salesforce Lightning Design System (SLDS)
* Lightning Base Components (`lightning-button`, `lightning-icon`)
* Static Resources
* NavigationMixin (`lightning/navigation`)

## Key Functionality

* Displays the hero banner using a Salesforce Static Resource.
* Presents the brand's core message and product highlights.
* Provides a "Shop Bestsellers" call-to-action.
* Navigates users to the Products page using Salesforce's `NavigationMixin` and Experience Cloud Named Pages.
* Maintains a responsive layout using the SLDS Grid System.

## Best Practices Followed

* Uses Salesforce-native navigation (`NavigationMixin`) instead of browser URL redirection.
* Leverages Static Resources for image management.
* Uses reusable Lightning Base Components.
* Follows responsive design principles using SLDS.
* Maintains separation between presentation (HTML) and client-side logic (JavaScript).

## Future Improvements

* Move marketing content to Custom Labels or Experience Cloud CMS for easier content management.
* Improve image accessibility with more descriptive alternative text.

