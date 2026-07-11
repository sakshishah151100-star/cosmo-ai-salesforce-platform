// Import the base Lightning Web Component class.
import { LightningElement } from 'lwc';

// Import NavigationMixin to enable Salesforce-native page navigation.
import { NavigationMixin } from 'lightning/navigation';

// Import the hero banner image from Salesforce Static Resources.
import heroBanner from '@salesforce/resourceUrl/heroBanner';

// Extend NavigationMixin to enable navigation capabilities.
export default class HomePage extends NavigationMixin(LightningElement) {

    // Store the static resource URL so it can be referenced in the HTML template.
    heroImage = heroBanner;

    /**
     * Navigates the user to the Products page within the Experience Cloud site.
     * Using NavigationMixin ensures framework-aware navigation instead of
     * relying on hardcoded browser URLs.
     */
    navigateToProducts() {
        this[NavigationMixin.Navigate]({
            // Specifies navigation to an Experience Cloud named page.
            type: 'comm__namedPage',

            // Replace 'Products__c' with your Experience Cloud page API Name.
            attributes: {
                name: 'Products__c'
            }
        });
    }
}