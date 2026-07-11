import { LightningElement } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';

import heroBanner from '@salesforce/resourceUrl/heroBanner';

export default class AboutUs extends NavigationMixin(LightningElement) {

    // Banner image displayed in the hero section
    aboutImage = heroBanner;

    /**
     * Navigate to Products page.
     * Replace Products__c with your Experience Cloud Page API Name.
     */
    navigateToProducts() {

        this[NavigationMixin.Navigate]({

            type: 'comm__namedPage',

            attributes: {
                name: 'Products__c'
            }

        });

    }

}