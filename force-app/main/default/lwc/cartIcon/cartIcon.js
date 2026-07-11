// Import the base Lightning Web Component class and @wire decorator.
import { LightningElement, wire } from 'lwc';

// Import Lightning Message Service methods.
import { subscribe, MessageContext }
from 'lightning/messageService';

// Import NavigationMixin for Experience Cloud navigation.
import { NavigationMixin } from 'lightning/navigation';

// Import the custom Lightning Message Channel.
import CART_CHANNEL
from '@salesforce/messageChannel/CartMessage__c';

// Cart Icon component.
export default class CartIcon extends NavigationMixin(LightningElement) {

    // Stores the current cart count displayed on the badge.
    cartCount = 0;

    // Stores the LMS subscription.
    subscription;

    /**
     * Provides the Lightning Message Service context
     * required for publishing and subscribing.
     */
    @wire(MessageContext)
    messageContext;

    /**
     * Executes when the component is inserted
     * into the DOM.
     */
    connectedCallback(){

        // Subscribe to the Cart Message Channel.
        this.subscribeToMessage();
    }

    /**
     * Subscribes to the Lightning Message Channel
     * to receive cart count updates.
     */
    subscribeToMessage(){

        // Prevent duplicate subscriptions.
        if(this.subscription){
            return;
        }

        // Subscribe to the message channel.
        this.subscription = subscribe(

            this.messageContext,

            CART_CHANNEL,

            // Update cart count whenever a message is received.
            (message)=>{

                this.cartCount =
                    message.cartCount;

            }

        );

    }

    /**
     * Navigates the customer to the
     * Cart page in Experience Cloud.
     */
    openCart(){

        this[NavigationMixin.Navigate]({

            type: 'comm__namedPage',

            attributes: {

                name: 'Cart__c'

            }

        });

    }

}