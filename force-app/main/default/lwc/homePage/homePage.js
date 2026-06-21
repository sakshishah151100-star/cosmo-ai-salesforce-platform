import { LightningElement } from 'lwc';
import heroBanner from '@salesforce/resourceUrl/heroBanner';
export default class HomePage extends LightningElement {
    heroImage = heroBanner;
    navigateToProducts() {

    window.location.href = '/products';
}
}