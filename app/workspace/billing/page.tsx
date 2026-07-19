import { CreditCard, CheckCircle } from "lucide-react";

export default function BillingPage() {
  const plans = [
    { name: "Starter Tier", price: "$0", desc: "For single-tenant playground workflows", current: true },
    { name: "Team Platform", price: "$49/mo", desc: "Includes multiple collaborators and document auditing tools", current: false },
    { name: "Enterprise Core", price: "$299/mo", desc: "Features custom SAML setups and detailed raw logging features", current: false },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Platform Subscriptions</h1>
        <p className="text-slate-500 mt-2">Manage workspace plans, billing info, and view active usage quotas.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`border rounded-lg p-6 bg-white relative ${
              plan.current ? "ring-2 ring-blue-500 border-transparent" : "border-slate-200"
            }`}
          >
            {plan.current && (
              <span className="absolute -top-3 left-4 bg-blue-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                Active Tier
              </span>
            )}
            <h3 className="font-bold text-slate-800 text-lg">{plan.name}</h3>
            <p className="text-2xl font-extrabold mt-2 text-slate-900">{plan.price}</p>
            <p className="text-slate-400 text-xs mt-2">{plan.desc}</p>
            <button
              disabled={plan.current}
              className={`w-full mt-6 py-2 rounded text-xs font-medium ${
                plan.current
                  ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                  : "bg-blue-600 text-white hover:bg-blue-700"
              }`}
            >
              Upgrade Tier
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
