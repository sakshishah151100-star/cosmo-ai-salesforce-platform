import { LightningElement, track, wire } from 'lwc';
import getProducts from '@salesforce/apex/ProductController.getProducts';
import createFeedback from '@salesforce/apex/FeedbackController.createFeedback';

export default class FeedbackForm extends LightningElement {
    @track feedback = {
        email: '',
        productId: '',
        comments: ''
    };
    @track products = [];

    @wire(getProducts)
    wiredProducts({ data, error }) {
        if (data) {
            this.products = data.map(product => ({ label: product.Name, value: product.Id }));
        } else if (error) {
            console.error(error);
        }
    }

    handleChange(event) {
        this.feedback[event.target.name] = event.target.value;
    }

    handleSubmit() {
        createFeedback({ 
            email: this.feedback.email,  
            productId: this.feedback.productId, 
            comments: this.feedback.comments 
        })
        .then(result => { 
            alert(result);
            this.feedback = { email: '', productId: '', comments: '' }; // Clear form
        })
        .catch(error => { 
            console.error(error); 
            alert('Error submitting feedback'); 
        });
    }
}