# Feedback Form (`feedbackForm`)

## Purpose

The **Feedback Form** component enables customers to submit product feedback through the Experience Cloud site. Each submission creates a Feedback record in Salesforce, which serves as the starting point for sentiment analysis, reporting, and business automation.

## Salesforce Features Used

- Lightning Web Components (LWC)
- Experience Cloud
- Apex Controllers
- @wire Service
- Lightning Base Components
- Reactive Properties (`@track`)

## Key Functionality

- Retrieves available cosmetic products dynamically.
- Allows customers to submit feedback for a selected product.
- Creates Feedback records in Salesforce.
- Clears the form after successful submission.
- Initiates downstream processes including sentiment analysis, reporting, and product insights.

## Best Practices Followed

- Uses the `@wire` service for automatic product retrieval.
- Separates product retrieval and feedback creation into dedicated Apex controllers.
- Uses reactive properties for data binding.
- Maintains a clear separation between UI and business logic.

## Future Improvements

- Replace browser alerts with `ShowToastEvent`.
- Add client-side form validation.
- Display a loading spinner during submission.
- Prevent duplicate submissions.
- Show detailed success and error notifications.