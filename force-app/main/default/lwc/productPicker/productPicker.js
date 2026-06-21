import { LightningElement, wire, track } from 'lwc';

import { ShowToastEvent } from 'lightning/platformShowToastEvent';

import { getObjectInfo, getPicklistValues } from 'lightning/uiObjectInfoApi';

import COSMETIC_PRODUCT_OBJECT from '@salesforce/schema/Cosmetic_Product__c';
import PRODUCT_CATEGORY_FIELD from '@salesforce/schema/Cosmetic_Product__c.Category__c';

import getProductsByCategory from '@salesforce/apex/CosmeticProductFetchController.getProductsByCategory';

// NEW
import addToCart from '@salesforce/apex/CartController.addToCart';

export default class ProductCategoryPicker extends LightningElement {

    @track categoryOptions = [];
    @track selectedCategory;
    @track products = [];
    @track isLoading = false;

    // Stores quantity per product
    quantityMap = {};

    // Object Metadata
    @wire(getObjectInfo, {
        objectApiName: COSMETIC_PRODUCT_OBJECT
    })
    objectInfo;

    // Picklist Values
    @wire(getPicklistValues, {
        recordTypeId: '$objectInfo.data.defaultRecordTypeId',
        fieldApiName: PRODUCT_CATEGORY_FIELD
    })
    picklistHandler({ data, error }) {

        if (data) {

            this.categoryOptions = data.values.map(item => ({
                label: item.label,
                value: item.value
            }));

        } else if (error) {

            console.error(
                'Error fetching picklist values:',
                error
            );

        }
    }

    // Category Change
    handleChange(event) {

        this.selectedCategory =
            event.detail.value;

        this.fetchProducts();
    }

    // Fetch Products
    fetchProducts() {

        this.isLoading = true;

        getProductsByCategory({
            category: this.selectedCategory
        })
        .then(result => {

            this.products = result.map(prod => ({
                id: prod.Id,
                name: prod.Name,
                price: prod.Price__c,
                description: prod.Product_Description__c
            }));

            this.isLoading = false;

        })
        .catch(error => {

            console.error(
                'Error fetching products:',
                error
            );

            this.isLoading = false;

        });
    }

    // Quantity Changed
    handleQuantityChange(event) {

        const productId =
            event.target.dataset.productId;

        const quantity =
            parseInt(event.target.value, 10);

        this.quantityMap[productId] =
            quantity > 0 ? quantity : 1;
    }

    // Add To Cart
    handleAddToCart(event) {

        const productId =
            event.target.dataset.productId;

        const quantity =
            this.quantityMap[productId] || 1;

        this.isLoading = true;

        addToCart({
            productId: productId,
            quantity: quantity
        })
        .then(() => {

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

            console.error(error);

            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Error',
                    message:
                        error?.body?.message ||
                        'Unable to add product to cart.',
                    variant: 'error'
                })
            );

            this.isLoading = false;
        });
    }
}