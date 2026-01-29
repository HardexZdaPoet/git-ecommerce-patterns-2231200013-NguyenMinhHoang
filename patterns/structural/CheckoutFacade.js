import { InventoryService } from '../../services/InventoryService.js';
import { PaymentService } from '../../services/PaymentService.js';
import { ShippingService } from '../../services/ShippingService.js';

class CheckoutFacade {
    constructor() {
        this.inventoryService = new InventoryService();
        this.paymentService = new PaymentService();
        this.shippingService = new ShippingService();
    }

    placeOrder(orderDetails) {
        console.log("Starting checkout process...");

        // 1. Check stock
        const inStock = this.inventoryService.checkStock(orderDetails.items);
        if (!inStock) {
            console.log("Order failed: Some items are out of stock.");
            return;
        }
        console.log("Stock check passed.");

        // 2. Process payment (PASS PRIMITIVES, NOT OBJECT)
        const paymentSuccess = this.paymentService.processPayment(
            orderDetails.payment.userId,
            orderDetails.payment.amount
        );


        if (!paymentSuccess) {
            console.log("Order failed: Payment was not successful.");
            return;
        }
        console.log("Payment processed successfully.");

        // 3. Arrange shipping (PASS PRIMITIVES)
        this.shippingService.arrangeShipping(
            orderDetails.shipping.userId,
            orderDetails.shipping.address
        );
        console.log("Shipping arranged successfully.");

        console.log("Order placed successfully!");
    }


}

export { CheckoutFacade };
