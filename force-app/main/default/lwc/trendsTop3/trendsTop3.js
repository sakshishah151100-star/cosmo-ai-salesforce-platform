import { LightningElement, wire, track } from 'lwc';
import getPopularProductsByCategory from '@salesforce/apex/ProductPopularityController.getPopularProductsByCategory';

export default class PopularProducts extends LightningElement {
    @track categoryData = [];
    @track isLoading = true;

    @wire(getPopularProductsByCategory)
    wiredProducts({ data, error }) {
        if (data) {
            // Group by category
            const grouped = {};
            data.forEach(item => {
                if (!grouped[item.category]) {
                    grouped[item.category] = [];
                }
                grouped[item.category].push({
                    name: item.productName,
                    count: item.positiveCount
                });
            });

            // Sort each category's products by positive count (descending)
            this.categoryData = Object.keys(grouped).map(cat => ({
                category: cat,
                products: grouped[cat]
                    .sort((a, b) => b.count - a.count)
                    .map(p => p.name) // Only keep the name for UI
            }));

            this.isLoading = false;
        } else if (error) {
            console.error('Error fetching popular products:', error);
            this.isLoading = false;
        }
    }
}
