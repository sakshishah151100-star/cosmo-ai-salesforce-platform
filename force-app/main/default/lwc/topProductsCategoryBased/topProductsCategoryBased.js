import { LightningElement, wire, track } from 'lwc'; // Import wire and track adapters
import getTopProductsPerCategory from '@salesforce/apex/ProductPopularityController.getTopProductsPerCategory'; // Import Apex method to fetch top products per category
//import defaultProduct from '@salesforce/resourceUrl/defaultProduct';// Import default product image static resource

export default class BestSellers extends LightningElement {
    @track products; // Holds product data returned from Apex
    @track error;
    @track isLoading = false;
     // Wire Apex method to automatically fetch data
    // Executes when component loads
     @wire(getTopProductsPerCategory)
    wiredProducts({ data, error }) {
        if (data) { // Transform Apex response into UI-friendly structure
            this.products = data.map(p => ({
                productId: p.productId,
                name: p.name,
                category: p.category,
                description: p.description,
               // imageUrl: p.imageUrl != null ? p.imageUrl : defaultProduct 
            }));
        } else if (error) {
            console.error(error);
        }
    }

    openProduct(event) {
        const selectedId = event.currentTarget.dataset.id || event.currentTarget.getAttribute("key");
       // window.location.href = `/s/cosmetic-product/${selectedId}`; // Experience Cloud product URL format
    }
}
