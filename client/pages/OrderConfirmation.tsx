import { Link } from "react-router-dom";

export default function OrderConfirmation() {
  return (
    <main className="min-h-screen bg-white flex items-center justify-center p-6">
      <section className="max-w-md w-full text-center">
        <h1 className="text-2xl font-semibold mb-2">Your free order is confirmed</h1>
        <p className="text-gray-600 mb-6">Thank you. We have received your request. You will not be charged.</p>
        <div className="space-x-3">
          <Link className="text-amber-600 underline" to="/">Back to home</Link>
          <Link className="text-gray-700 underline" to="/checkout">View details</Link>
        </div>
      </section>
    </main>
  );
}
