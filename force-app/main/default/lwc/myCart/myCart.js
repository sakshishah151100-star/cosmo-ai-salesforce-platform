import { LightningElement, wire, track } from 'lwc';

import getCartItems
from '@salesforce/apex/CartController.getCartItems';

import removeCartItem
from '@salesforce/apex/CartController.removeCartItem';

import checkoutCart
from '@salesforce/apex/CartController.checkoutCart';

import { ShowToastEvent }
from 'lightning/platformShowToastEvent';

import { refreshApex }
from '@salesforce/apex';

export default class MyCart
extends LightningElement {

    @track cartItems = [];

    wiredResult;

    @wire(getCartItems)
    wiredCart(result){

        this.wiredResult = result;

        if(result.data){

            this.cartItems =
                result.data;

        }
    }

    get grandTotal(){

        return this.cartItems.reduce(
            (sum,item)=>
                sum + item.totalPrice,
            0
        );
    }

    handleDelete(event){

        const itemId =
            event.currentTarget.dataset.id;

        removeCartItem({
            cartItemId:itemId
        })
        .then(()=>{

            refreshApex(
                this.wiredResult
            );

        });
    }

    handleCheckout(){

        checkoutCart()
        .then(()=>{

            this.dispatchEvent(
                new ShowToastEvent({
                    title:'Success',
                    message:
                        'Order placed successfully.',
                    variant:'success'
                })
            );

            refreshApex(
                this.wiredResult
            );

        });
    }
}