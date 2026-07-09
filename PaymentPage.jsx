import React, { useState, useMemo } from "react";

export default function PaymentPage({ cart, total, user, orderDetails, onPlaceOrder, onBackToMenu }) {
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [isPaid, setIsPaid] = useState(false);

  const invoiceData = useMemo(() => {
    if (!orderDetails) return null;
    return `
INVOICE - ${orderDetails.id}

Restaurant: Foodie Hub
Date: ${orderDetails.orderTime}
Customer: ${orderDetails.user.name}
Phone: ${orderDetails.user.phone}
Delivery Address: ${orderDetails.deliveryLocation}

Items:
${orderDetails.items.map(i => `${i.name} x ${i.qty} - ₹${i.price * i.qty}`).join('\n')}

Total Paid: ₹${orderDetails.total}
Payment Method: ${orderDetails.payment.method}
Payment ID: ${orderDetails.payment.transactionId}
Status: PAID
Estimated Delivery: ${orderDetails.estimatedDelivery}

Thank you for ordering!
    `;
  }, [orderDetails]);

  const handlePayment = () => {
    const paymentInfo = {
      method: paymentMethod,
      transactionId: "TXN" + Date.now(),
      status: "Success"
    };
    onPlaceOrder(paymentInfo);
    setIsPaid(true);
  };

  const downloadInvoice = () => {
    const blob = new Blob([invoiceData], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Invoice_${orderDetails.id}.txt`;
    a.click();
  };

  if (isPaid && orderDetails) {
    return (
      <section className="section">
        <div className="payment-success">
          <h2>✅ Order Placed Successfully!</h2>
          <div className="order-summary">
            <p><strong>Order ID:</strong> {orderDetails.id}</p>
            <p><strong>Order Time:</strong> {orderDetails.orderTime}</p>
            <p><strong>Delivery Location:</strong> {orderDetails.deliveryLocation}</p>
            <p><strong>Estimated Delivery:</strong> {orderDetails.estimatedDelivery}</p>
            <p><strong>Total Paid:</strong> ₹{orderDetails.total}</p>
          </div>
          <button onClick={downloadInvoice} className="btn-invoice">Download Invoice</button>
          <button onClick={onBackToMenu} className="btn-back">Order More</button>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="payment-container">
        <h2>Payment</h2>
        <div className="payment-summary">
          <p><strong>Order Time:</strong> {new Date().toLocaleString()}</p>
          <p><strong>Delivery to:</strong> {user.address}</p>
          <p><strong>Total Amount:</strong> ₹{total}</p>
        </div>
        <div className="payment-options">
          <h3>Select Payment Method</h3>
          <label><input type="radio" name="payment" value="UPI" checked={paymentMethod==="UPI"} onChange={(e)=>setPaymentMethod(e.target.value)} /> UPI</label>
          <label><input type="radio" name="payment" value="Card" checked={paymentMethod==="Card"} onChange={(e)=>setPaymentMethod(e.target.value)} /> Card</label>
          <label><input type="radio" name="payment" value="COD" checked={paymentMethod==="COD"} onChange={(e)=>setPaymentMethod(e.target.value)} /> Cash on Delivery</label>
        </div>
        <button onClick={handlePayment} className="btn-pay">Pay ₹{total}</button>
      </div>
    </section>
  );
}