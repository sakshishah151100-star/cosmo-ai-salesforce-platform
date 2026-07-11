// Import required decorators and base Lightning Web Component class.
import { LightningElement, track, wire } from 'lwc';

// Import Apex method to retrieve available cosmetic products.
import getProducts from '@salesforce/apex/ProductController.getProducts';

// Import Apex method to create a feedback record.
import createFeedback from '@salesforce/apex/FeedbackController.createFeedback';

// Feedback Form component.
export default class FeedbackForm extends LightningElement {

    // Stores all customer inputs.
    @track feedback = {
        email: '',
        productId: '',
        comments: ''
    };

    // Stores products for the dropdown.
    @track products = [];

    /**
     * Retrieves all available products
     * when the component loads.
     */
    @wire(getProducts)
    wiredProducts({ data, error }) {

        if (data) {

            // Convert product records into combobox options.
            this.products = data.map(product => ({
                label: product.Name,
                value: product.Id
            }));

        } else if (error) {

            // Log any server-side errors.
            console.error(error);

        }
    }

    /**
     * Updates the feedback object whenever
     * the user changes a field.
     */
    handleChange(event) {

        this.feedback[event.target.name] =
            event.target.value;

    }

    /**
     * Creates a Feedback record in Salesforce
     * using the customer inputs.
     */
    handleSubmit() {

        createFeedback({

            email: this.feedback.email,

            productId: this.feedback.productId,

            comments: this.feedback.comments

        })

        .then(result => {

            // Display success message.
            alert(result);

            // Clear the form after successful submission.
            this.feedback = {

                email: '',

                productId: '',

                comments: ''

            };

        })

        .catch(error => {

            // Log server-side errors.
            console.error(error);

            // Display error message.
            alert('Error submitting feedback');

        });

    }

}