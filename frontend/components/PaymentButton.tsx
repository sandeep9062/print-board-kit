'use client';
import Script from 'next/script';

interface PaymentButtonProps {
  amount: number;
  onValidation?: () => boolean;
  orderData?: {
    customerName: string;
    customerEmail: string;
    phone: string;
    address: string;
    city: string;
    pincode: string;
    cart: any[];
    addOnQuantities: { [key: string]: number };
    orderBumpSelections: { [key: string]: boolean };
  };
}

export default function PaymentButton({ amount, onValidation, orderData }: PaymentButtonProps) {
  const makePayment = async () => {
    // Call the validation function first
    if (onValidation && !onValidation()) {
      return; // Validation failed, don't proceed with payment
    }

    // Validate amount
    if (amount <= 0 || !isFinite(amount)) {
      alert("Invalid payment amount");
      return;
    }

    // Validate order data
    if (!orderData) {
      alert("Order data is missing");
      return;
    }

    // 1. Create order on the server with complete details
    const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/orders/create`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customerName: orderData.customerName,
        customerEmail: orderData.customerEmail,
        phone: orderData.phone,
        address: orderData.address,
        city: orderData.city,
        pincode: orderData.pincode,
        cart: orderData.cart,
        addOnQuantities: orderData.addOnQuantities,
        orderBumpSelections: orderData.orderBumpSelections,
        totalAmount: amount
      }),
    });

    const order = await res.json();

    if (!order.success) {
      alert("Failed to create order");
      return;
    }

    const options = {
      key: order.key_id,
      amount: order.amount,
      currency: "INR",
      name: "SignKit",
      description: "Test Transaction",
      order_id: order.razorpay_order_id,
      handler: async function (response: any) {
        // 2. Verify payment on server
        const verifyRes = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/orders/verify`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          }),
        });
        const vData = await verifyRes.json();
        if (vData.success) {
          alert("Payment Success! Order completed.");
          // Optionally redirect to order confirmation page
          window.location.reload(); // Simple reload for now
        } else {
          alert("Payment verification failed");
        }
      },
      prefill: {
        name: orderData.customerName,
        email: orderData.customerEmail,
      },
      theme: { color: "#3399cc" },
    };

    const paymentObject = new (window as any).Razorpay(options);
    paymentObject.open();
  };

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />
      <button
        onClick={makePayment}
        className="px-6 py-2 rounded-lg text-white bg-blue-600 hover:bg-blue-700"
      >
        Pay ₹{amount.toFixed(2)}
      </button>
    </>
  );
}
