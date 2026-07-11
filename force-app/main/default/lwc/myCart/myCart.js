// Import required decorators and base Lightning Web Component class.
import { LightningElement, track, wire } from 'lwc';

// Import Apex methods.
import getCartItems
    from '@salesforce/apex/CartController.getCartItems';

import removeCartItem
    from '@salesforce/apex/CartController.removeCartItem';

import checkoutCart
    from '@salesforce/apex/CartController.checkoutCart';

// Import Apex method to retrieve latest cart count.
import getCartCount
    from '@salesforce/apex/CartController.getCartCount';

// Import Lightning Message Service.
import {
    publish,
    MessageContext
} from 'lightning/messageService';

// Import Cart Message Channel.
import CART_CHANNEL
    from '@salesforce/messageChannel/CartMessage__c';

// Import toast notifications.
import Toast
    from 'lightning/toast';

// Main Cart component.
export default class MyCart extends LightningElement {

    // Stores all cart items retrieved from Apex.
    @track cartItems = [];

    // Lightning Message Service context.
    @wire(MessageContext)
    messageContext;

    /**
     * Invoked automatically whenever
     * the component is inserted into the DOM.
     *
     * Loads the latest cart data from Salesforce.
     */
    connectedCallback() {

        this.loadCart();

    }

    /**
     * Retrieves the latest cart items
     * from Salesforce.
     */
    loadCart() {

        getCartItems()

            .then(result => {

                this.cartItems = result;

            })

            .catch(error => {

                console.error(
                    'Error retrieving cart items:',
                    error
                );

            });

    }

    /**
     * Publishes the latest cart count
     * so every subscribed component
     * (Cart Icon) updates automatically.
     */
    refreshCartBadge() {

        getCartCount()

            .then(count => {

                publish(
                    this.messageContext,
                    CART_CHANNEL,
                    {
                        cartCount: count
                    }
                );

            })

            .catch(error => {

                console.error(
                    'Error refreshing cart badge:',
                    error
                );

            });

    }

    /**
     * Calculates the total value
     * of all products in the cart.
     */
    get grandTotal() {

        return this.cartItems.reduce(

            (sum, item) =>

                sum + item.totalPrice,

            0

        );

    }

    /**
     * Removes the selected item
     * from the shopping cart.
     */
    handleDelete(event) {

        const itemId =
            event.currentTarget.dataset.id;

        removeCartItem({

            cartItemId: itemId

        })

        .then(() => {

            Toast.show({

                label: 'Success',

                message: 'Item removed from cart.',

                variant: 'success'

            });

            // Reload latest cart.
            this.loadCart();

            // Refresh cart badge.
            this.refreshCartBadge();

        })

        .catch(error => {

            console.error(error);

            Toast.show({

                label: 'Error',

                message: 'Unable to remove item.',

                variant: 'error'

            });

        });

    }

    /**
     * Places the order
     * using all items currently
     * present in the cart.
     */
    handleCheckout() {

        checkoutCart()

            .then(() => {

                Toast.show({

                    label: 'Success',

                    message: 'Order placed successfully.',

                    variant: 'success'

                });

                // Reload latest cart.
                this.loadCart();

                // Refresh cart badge.
                this.refreshCartBadge();

            })

            .catch(error => {

                console.error(error);

                Toast.show({

                    label: 'Error',

                    message: 'Failed to place order.',

                    variant: 'error'

                });

            });

    }

}