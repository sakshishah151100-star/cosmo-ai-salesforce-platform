// Import required decorators and base Lightning Web Component class.
import { LightningElement, wire, track } from 'lwc';

// Import Apex method that retrieves popular products grouped by feedback.
import getPopularProductsByCategory from '@salesforce/apex/ProductPopularityController.getPopularProductsByCategory';

// Main Trends component.
export default class PopularProducts extends LightningElement {

    // Stores the grouped products to be displayed in the UI.
    @track categoryData = [];

    // Controls the loading spinner visibility.
    @track isLoading = true;

    /**
     * Retrieves the popular products from Apex.
     * This method executes automatically when the component loads.
     */
    @wire(getPopularProductsByCategory)
    wiredProducts({ data, error }) {

        // Process successful response.
        if (data) {

            // Create an object to group products by category.
            const grouped = {};

            // Loop through every record returned from Apex.
            data.forEach(item => {

                // Create the category if it doesn't already exist.
                if (!grouped[item.category]) {
                    grouped[item.category] = [];
                }

                // Store product name along with its positive feedback count.
                grouped[item.category].push({
                    name: item.productName,
                    count: item.positiveCount
                });

            });

            // Convert grouped object into an array for UI rendering.
            this.categoryData = Object.keys(grouped).map(cat => ({

                // Category name.
                category: cat,

                // Sort products by positive feedback count (highest first)
                // and retain only the product names for display.
                products: grouped[cat]
                    .sort((a, b) => b.count - a.count)
                    .map(p => p.name)

            }));

            // Hide loading spinner.
            this.isLoading = false;

        }

        // Handle server-side errors.
        else if (error) {

            console.error(
                'Error fetching popular products:',
                error
            );

            // Hide loading spinner.
            this.isLoading = false;

        }
    }
}