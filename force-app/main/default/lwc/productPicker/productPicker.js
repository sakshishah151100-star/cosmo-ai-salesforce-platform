// Import required decorators and base Lightning Web Component class.
import { LightningElement, wire, track } from 'lwc';

// Import toast event to display success and error notifications.
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

// Import UI API adapters to retrieve Salesforce object metadata and picklist values.
import { getObjectInfo, getPicklistValues } from 'lightning/uiObjectInfoApi';

// Import the Cosmetic Product object and Category field schema.
import COSMETIC_PRODUCT_OBJECT from '@salesforce/schema/Cosmetic_Product__c';
import PRODUCT_CATEGORY_FIELD from '@salesforce/schema/Cosmetic_Product__c.Category__c';

// Import Apex method to fetch products based on the selected category.
import getProductsByCategory from '@salesforce/apex/CosmeticProductFetchController.getProductsByCategory';

// Import Apex method to add a selected product to the shopping cart.
import addToCart from '@salesforce/apex/CartController.addToCart';

import { publish,MessageContext} from 'lightning/messageService';
import getCartCount from '@salesforce/apex/CartController.getCartCount';

import CART_CHANNEL
from '@salesforce/messageChannel/CartMessage__c';

// Main Product Category Picker component.
export default class ProductCategoryPicker extends LightningElement {

    // Stores available product categories for the combobox.
    @track categoryOptions = [];

    // Stores the currently selected category.
    @track selectedCategory;

    // Stores the list of products returned from Apex.
    @track products = [];

    // Controls the loading spinner visibility.
    @track isLoading = false;

    // Maintains the selected quantity for each product.
    quantityMap = {};
    @wire(MessageContext)
    messageContext;
    /**
     * Retrieves metadata for the Cosmetic Product object.
     * This is required to dynamically fetch picklist values.
     */
    @wire(getObjectInfo, {
        objectApiName: COSMETIC_PRODUCT_OBJECT
    })
    objectInfo;

    /**
     * Retrieves Category picklist values dynamically
     * using the object's default Record Type.
     */
    @wire(getPicklistValues, {
        recordTypeId: '$objectInfo.data.defaultRecordTypeId',
        fieldApiName: PRODUCT_CATEGORY_FIELD
    })
    picklistHandler({ data, error }) {

        if (data) {

            // Convert picklist values into combobox options.
            this.categoryOptions = data.values.map(item => ({
                label: item.label,
                value: item.value
            }));

        } else if (error) {

            // Log any errors encountered while retrieving picklist values.
            console.error(
                'Error fetching picklist values:',
                error
            );

        }
    }

    /**
     * Handles category selection from the combobox
     * and retrieves matching products.
     */
    handleChange(event) {

        // Store selected category.
        this.selectedCategory =
            event.detail.value;

        // Retrieve products belonging to the selected category.
        this.fetchProducts();
    }

    /**
     * Calls Apex to retrieve products for
     * the selected category.
     */
    fetchProducts() {

        // Display loading spinner.
        this.isLoading = true;

        getProductsByCategory({
            category: this.selectedCategory
        })
        .then(result => {

            // Transform Apex records into a simplified
            // JavaScript object for UI rendering.
            this.products = result.map(prod => ({
                id: prod.Id,
                name: prod.Name,
                price: prod.Price__c,
                description: prod.Product_Description__c
            }));

            // Hide spinner after successful retrieval.
            this.isLoading = false;

        })
        .catch(error => {

            // Log server-side errors.
            console.error(
                'Error fetching products:',
                error
            );

            // Hide spinner even if an error occurs.
            this.isLoading = false;

        });
    }

    /**
     * Stores the quantity selected by the user
     * for a particular product.
     */
    handleQuantityChange(event) {

        // Retrieve product Id from the input field.
        const productId =
            event.target.dataset.productId;

        // Convert quantity from string to integer.
        const quantity =
            parseInt(event.target.value, 10);

        // Store quantity, ensuring minimum value is 1.
        this.quantityMap[productId] =
            quantity > 0 ? quantity : 1;
    }

    /**
     * Adds the selected product and quantity
     * to the customer's shopping cart.
     */
    handleAddToCart(event) {
        
        // Retrieve the selected product Id.
        const productId =
            event.target.dataset.productId;

        // Use stored quantity or default to 1.
        const quantity =
            this.quantityMap[productId] || 1;

        // Display loading spinner while processing.
        this.isLoading = true;

        addToCart({
            productId: productId,
            quantity: quantity
        })
        .then(() => {

    // Refresh the cart count from Apex
    getCartCount()
        .then(count => {

            publish(
                this.messageContext,
                CART_CHANNEL,
                {
                    cartCount: count
                }
            );

        });

    this.dispatchEvent(
        new ShowToastEvent({
            title: 'Success',
            message: 'Product added to cart successfully.',
            variant: 'success'
        })
    );

    this.isLoading = false;
     })
        .catch(error => {

            // Log server-side error.
            console.error(error);

            // Display user-friendly error notification.
            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Error',
                    message:
                        error?.body?.message ||
                        'Unable to add product to cart.',
                    variant: 'error'
                })
            );

            // Hide loading spinner.
            this.isLoading = false;
        });

    }
}