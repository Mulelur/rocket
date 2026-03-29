import React from "react";
import { Crown, Check, Zap, Shield, Star } from "lucide-react";

const PremiumPage: React.FC = () => {
  const features = [
    {
      icon: <Zap className="text-yellow-500" size={24} />,
      title: "Lightning Fast",
      description: "Priority processing for all your posts and interactions",
    },
    {
      icon: <Shield className="text-green-500" size={24} />,
      title: "Enhanced Privacy",
      description: "Advanced privacy controls and encrypted messaging",
    },
    {
      icon: <Star className="text-purple-500" size={24} />,
      title: "Exclusive Features",
      description: "Access to beta features and premium content",
    },
  ];

  const plans = [
    {
      name: "Monthly",
      price: "9.99",
      period: "month",
      popular: false,
    },
    {
      name: "Yearly",
      price: "99.99",
      period: "year",
      popular: true,
      savings: "Save 17%",
    },
  ];

  return (
    <div className="flex-1 bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Crown className="text-yellow-500" size={32} />
            <h2 className="text-3xl font-bold text-gray-900">
              Premium Features
            </h2>
          </div>
          <p className="text-xl text-gray-600">
            Unlock the full potential of nostr
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl border border-gray-200 p-6 text-center"
            >
              <div className="flex justify-center mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-8">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Choose Your Plan
          </h3>

          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative border-2 rounded-xl p-6 ${
                  plan.popular
                    ? "border-purple-500 bg-purple-50"
                    : "border-gray-200 bg-white"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-purple-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center">
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">
                    {plan.name}
                  </h4>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-gray-900">
                      ${plan.price}
                    </span>
                    <span className="text-gray-600">/{plan.period}</span>
                  </div>
                  {plan.savings && (
                    <p className="text-green-600 font-medium mb-4">
                      {plan.savings}
                    </p>
                  )}

                  <button
                    className={`w-full py-3 px-6 rounded-lg font-medium transition-colors ${
                      plan.popular
                        ? "bg-purple-600 text-white hover:bg-purple-700"
                        : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                    }`}
                  >
                    Get Started
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-8 border-t border-gray-200">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">
              What&apos;s included:
            </h4>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Unlimited posts and interactions",
                "Priority customer support",
                "Advanced analytics dashboard",
                "Custom profile themes",
                "Early access to new features",
                "Enhanced security features",
              ].map((feature, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Check className="text-green-500" size={16} />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PremiumPage;
