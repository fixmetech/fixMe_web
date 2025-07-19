import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, 
  Mail, 
  Lock, 
  Phone, 
  MapPin, 
  FileText, 
  Shield, 
  CheckCircle, 
  Star,
  Users,
  Wrench,
  Clock,
  DollarSign,
  CreditCard,
  Eye,
  EyeOff,
  AlertCircle
} from 'lucide-react';

const ServiceCenterSignUp = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('standard');
  const [formData, setFormData] = useState({
    businessName: '',
    ownerName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    businessType: 'automotive',
    licenseNumber: '',
    yearsInBusiness: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
    agreeToFees: false
  });

  const plans = [
    {
      id: 'standard',
      name: 'Standard',
      price: 299,
      popular: false,
      features: [
        'Up to 50 service requests/month',
        'Basic analytics dashboard',
        'Customer review management',
        'Mobile app access',
        'Email support'
      ]
    },
    {
      id: 'professional',
      name: 'Professional',
      price: 499,
      popular: true,
      features: [
        'Up to 150 service requests/month',
        'Advanced analytics & reporting',
        'Priority customer matching',
        'Marketing tools & promotions',
        'Phone & email support',
        'Custom business profile'
      ]
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 799,
      popular: false,
      features: [
        'Unlimited service requests',
        'Full analytics suite',
        'Dedicated account manager',
        'API access & integrations',
        '24/7 priority support',
        'Multi-location management'
      ]
    }
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleNextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Service Center Registration:', { ...formData, selectedPlan });
    alert('Registration submitted! You will be redirected to payment processing.');
  };

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center mb-8">
      {[1, 2, 3].map((step) => (
        <div key={step} className="flex items-center">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
            currentStep >= step 
              ? 'bg-red-600 text-white' 
              : 'bg-gray-200 text-gray-600'
          }`}>
            {currentStep > step ? <CheckCircle className="w-5 h-5" /> : step}
          </div>
          {step < 3 && (
            <div className={`w-16 h-1 mx-2 ${
              currentStep > step ? 'bg-red-600' : 'bg-gray-200'
            }`} />
          )}
        </div>
      ))}
    </div>
  );

  const renderBusinessInfo = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Business Information</h3>
        <p className="text-gray-600">Tell us about your service center</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Business Name *
          </label>
          <div className="relative">
            <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              name="businessName"
              value={formData.businessName}
              onChange={handleInputChange}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              placeholder="Your Service Center Name"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Owner/Manager Name *
          </label>
          <input
            type="text"
            name="ownerName"
            value={formData.ownerName}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            placeholder="Full Name"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Business Email *
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              placeholder="business@example.com"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number *
          </label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              placeholder="(555) 123-4567"
              required
            />
          </div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Business Address *
        </label>
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleInputChange}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            placeholder="Street Address"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">City *</label>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">State *</label>
          <input
            type="text"
            name="state"
            value={formData.state}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">ZIP Code *</label>
          <input
            type="text"
            name="zipCode"
            value={formData.zipCode}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Business License Number
          </label>
          <div className="relative">
            <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              name="licenseNumber"
              value={formData.licenseNumber}
              onChange={handleInputChange}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              placeholder="License #"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Years in Business
          </label>
          <select
            name="yearsInBusiness"
            value={formData.yearsInBusiness}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
          >
            <option value="">Select...</option>
            <option value="0-1">Less than 1 year</option>
            <option value="1-3">1-3 years</option>
            <option value="3-5">3-5 years</option>
            <option value="5-10">5-10 years</option>
            <option value="10+">10+ years</option>
          </select>
        </div>
      </div>
    </div>
  );

  const renderPlanSelection = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Choose Your Plan</h3>
        <p className="text-gray-600">Select the plan that best fits your business needs</p>
        <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center justify-center text-blue-800">
            <AlertCircle className="w-5 h-5 mr-2" />
            <span className="font-medium">Annual Payment Required</span>
          </div>
          <p className="text-sm text-blue-700 mt-1">
            All plans are billed annually. Cancel anytime with 30-day notice.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`relative border-2 rounded-xl p-6 cursor-pointer transition-all ${
              selectedPlan === plan.id
                ? 'border-red-500 bg-red-50'
                : 'border-gray-200 hover:border-gray-300'
            } ${plan.popular ? 'ring-2 ring-red-500 ring-opacity-50' : ''}`}
            onClick={() => setSelectedPlan(plan.id)}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </span>
              </div>
            )}

            <div className="text-center mb-4">
              <h4 className="text-lg font-semibold text-gray-900">{plan.name}</h4>
              <div className="mt-2">
                <span className="text-3xl font-bold text-gray-900">${plan.price}</span>
                <span className="text-gray-600">/year</span>
              </div>
            </div>

            <ul className="space-y-3 mb-6">
              {plan.features.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>

            <div className="text-center">
              <div className={`w-4 h-4 rounded-full border-2 mx-auto ${
                selectedPlan === plan.id
                  ? 'border-red-500 bg-red-500'
                  : 'border-gray-300'
              }`}>
                {selectedPlan === plan.id && (
                  <div className="w-2 h-2 bg-white rounded-full m-0.5"></div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gray-50 rounded-lg p-6">
        <h4 className="font-semibold text-gray-900 mb-3">What's Included in All Plans:</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="flex items-center">
            <Shield className="w-4 h-4 text-green-500 mr-2" />
            <span className="text-sm text-gray-700">Verified business badge</span>
          </div>
          <div className="flex items-center">
            <Users className="w-4 h-4 text-green-500 mr-2" />
            <span className="text-sm text-gray-700">Customer messaging system</span>
          </div>
          <div className="flex items-center">
            <Star className="w-4 h-4 text-green-500 mr-2" />
            <span className="text-sm text-gray-700">Review & rating system</span>
          </div>
          <div className="flex items-center">
            <Clock className="w-4 h-4 text-green-500 mr-2" />
            <span className="text-sm text-gray-700">Appointment scheduling</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderAccountSetup = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Account Setup</h3>
        <p className="text-gray-600">Create your secure account credentials</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Password *
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              placeholder="Create password"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Confirm Password *
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              placeholder="Confirm password"
              required
            />
          </div>
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-start">
          <DollarSign className="w-5 h-5 text-yellow-600 mr-3 mt-0.5" />
          <div>
            <h4 className="font-semibold text-yellow-800 mb-2">Payment & Billing Information</h4>
            <p className="text-sm text-yellow-700 mb-3">
              Your selected <strong>{plans.find(p => p.id === selectedPlan)?.name}</strong> plan 
              costs <strong>${plans.find(p => p.id === selectedPlan)?.price}/year</strong>
            </p>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>• Payment will be processed after account verification</li>
              <li>• 14-day free trial included with all plans</li>
              <li>• Cancel anytime with 30-day notice</li>
              <li>• All major credit cards accepted</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <label className="flex items-start">
          <input
            type="checkbox"
            name="agreeToTerms"
            checked={formData.agreeToTerms}
            onChange={handleInputChange}
            className="mt-1 h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
            required
          />
          <span className="ml-3 text-sm text-gray-700">
            I agree to the{' '}
            <Link to="/terms" className="text-red-600 hover:text-red-700 underline">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link to="/privacy" className="text-red-600 hover:text-red-700 underline">
              Privacy Policy
            </Link>
          </span>
        </label>

        <label className="flex items-start">
          <input
            type="checkbox"
            name="agreeToFees"
            checked={formData.agreeToFees}
            onChange={handleInputChange}
            className="mt-1 h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
            required
          />
          <span className="ml-3 text-sm text-gray-700">
            I understand and agree to the annual registration fee of{' '}
            <strong>${plans.find(p => p.id === selectedPlan)?.price}</strong> and 
            the billing terms outlined above
          </span>
        </label>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="flex min-h-screen">
        {/* Left Side - Brand & Benefits */}
        <div className="hidden lg:flex lg:w-1/2 bg-slate-900 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-transparent"></div>
          <div className="relative z-10 flex flex-col justify-center px-12 py-16">
            {/* Logo */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <div className="bg-red-600 text-white p-3 rounded-xl mr-4">
                  <Building2 className="h-8 w-8" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-white">FixMe</h1>
                  <p className="text-slate-300">Service Center Network</p>
                </div>
              </div>
            </div>

            {/* Benefits */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-white mb-6">
                  Join the Leading Service Network
                </h2>
                <p className="text-slate-300 text-lg leading-relaxed">
                  Connect with thousands of customers looking for reliable automotive services. 
                  Grow your business with our proven platform.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-red-600/20 p-3 rounded-lg mr-4">
                    <Users className="h-6 w-6 text-red-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Expand Your Customer Base</h3>
                    <p className="text-slate-400">Access to 50,000+ active customers in your area</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-red-600/20 p-3 rounded-lg mr-4">
                    <Wrench className="h-6 w-6 text-red-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Professional Tools</h3>
                    <p className="text-slate-400">Advanced scheduling, invoicing, and customer management</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-red-600/20 p-3 rounded-lg mr-4">
                    <Shield className="h-6 w-6 text-red-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Verified & Trusted</h3>
                    <p className="text-slate-400">Build credibility with our verification system</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-red-600/20 p-3 rounded-lg mr-4">
                    <Star className="h-6 w-6 text-red-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Boost Your Reputation</h3>
                    <p className="text-slate-400">Customer reviews and ratings system</p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                <div className="flex items-center mb-3">
                  <div className="flex -space-x-2">
                    <img className="w-8 h-8 rounded-full border-2 border-slate-700" src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=32&h=32&fit=crop" alt="" />
                    <img className="w-8 h-8 rounded-full border-2 border-slate-700" src="https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=32&h=32&fit=crop" alt="" />
                    <img className="w-8 h-8 rounded-full border-2 border-slate-700" src="https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=32&h=32&fit=crop" alt="" />
                  </div>
                  <span className="text-slate-300 text-sm ml-3">2,500+ Service Centers</span>
                </div>
                <p className="text-slate-400 text-sm">
                  "FixMe has transformed our business. We've seen a 40% increase in customers 
                  and streamlined our entire operation."
                </p>
                <p className="text-slate-300 text-sm font-medium mt-2">- Mike's Auto Repair</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Registration Form */}
        <div className="w-full lg:w-1/2 bg-white">
          <div className="flex flex-col min-h-screen">
            {/* Header */}
            <div className="px-8 py-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="lg:hidden flex items-center">
                  <div className="bg-red-600 text-white p-2 rounded-lg mr-3">
                    <Building2 className="h-6 w-6" />
                  </div>
                  <span className="text-xl font-bold text-gray-900">FixMe</span>
                </div>
                <div className="text-sm text-gray-600">
                  Already have an account?{' '}
                  <Link to="/login" className="text-red-600 hover:text-red-700 font-medium">
                    Sign In
                  </Link>
                </div>
              </div>
            </div>

            {/* Form Content */}
            <div className="flex-1 px-8 py-8">
              <div className="max-w-2xl mx-auto">
                {renderStepIndicator()}

                <form onSubmit={handleSubmit}>
                  {currentStep === 1 && renderBusinessInfo()}
                  {currentStep === 2 && renderPlanSelection()}
                  {currentStep === 3 && renderAccountSetup()}

                  {/* Navigation Buttons */}
                  <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
                    <button
                      type="button"
                      onClick={handlePrevStep}
                      className={`px-6 py-3 border border-gray-300 rounded-lg font-medium transition-colors ${
                        currentStep === 1
                          ? 'text-gray-400 cursor-not-allowed'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                      disabled={currentStep === 1}
                    >
                      Previous
                    </button>

                    {currentStep < 3 ? (
                      <button
                        type="button"
                        onClick={handleNextStep}
                        className="px-6 py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
                      >
                        Continue
                      </button>
                    ) : (
                      <button
                        type="submit"
                        className="px-8 py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors flex items-center"
                        disabled={!formData.agreeToTerms || !formData.agreeToFees}
                      >
                        <CreditCard className="w-5 h-5 mr-2" />
                        Complete Registration
                      </button>
                    )}
                  </div>
                </form>
              </div>
            </div>

            {/* Footer */}
            <div className="px-8 py-4 border-t border-gray-200 bg-gray-50">
              <div className="flex items-center justify-center text-sm text-gray-600">
                <Shield className="w-4 h-4 mr-2" />
                <span>Secure SSL Encrypted Registration</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceCenterSignUp;