// Default export function to calculate amount to pay
export default function processPayment(amount) {
    if (amount <= 0) {
      return "Invalid payment amount";
    }

    //Return an object of payment details
    return {
      status: "success",
      paidAmount: amount,
      reference: `PAY-${Date.now()}`, // Date.now returns date in milliseconds good for a reference number
    };
}
