import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  Phone, Mail, CreditCard, Video, ArrowRight, ArrowLeft, 
  CheckCircle, Camera, Play, User, MapPin, Calendar,
  Shield, Award, Home
} from 'lucide-react';
import toast from 'react-hot-toast';
import logo from '../assets/logo/CompanyLogo.png'

interface FormData {
  mobile: string;
  email: string;
  aadhaar: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  videoKycFrame: string;
}

const Registration: React.FC = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState<FormData>({
    mobile: '',
    email: '',
    aadhaar: '',
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    videoKycFrame: ''
  });

  const [verificationStates, setVerificationStates] = useState({
    mobile: { sent: false, verified: false },
    email: { sent: false, verified: false },
    aadhaar: { sent: false, verified: false },
    videoKyc: false
  });

  const [otpValues, setOtpValues] = useState({
    mobile: ['', '', '', '', '', ''],
    email: ['', '', '', '', '', ''],
    aadhaar: ['', '', '', '', '', '']
  });

  const otpInputRefs = {
    mobile: [useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), 
             useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null)],
    email: [useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), 
            useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null)],
    aadhaar: [useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), 
              useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null)]
  };

  const steps = [
    { icon: Phone, title: 'Mobile Verification', desc: 'Verify your mobile number' },
    { icon: Mail, title: 'Email Verification', desc: 'Verify your email address' },
    { icon: CreditCard, title: 'Aadhaar Verification', desc: 'Verify your Aadhaar number' },
    { icon: Video, title: 'Video KYC', desc: 'Complete video verification' },
    { icon: User, title: 'Personal Details', desc: 'Complete your profile' }
  ];

  const handleOtpChange = (type: 'mobile' | 'email' | 'aadhaar', index: number, value: string) => {
    if (!/^\d*$/.test(value)) return; // Only allow numbers
    
    const newOtpValues = [...otpValues[type]];
    newOtpValues[index] = value;
    setOtpValues(prev => ({ ...prev, [type]: newOtpValues }));
    
    // Auto focus to next input
    if (value !== '' && index < 5) {
      otpInputRefs[type][index + 1].current?.focus();
    }
  };

  const handleOtpKeyDown = (type: 'mobile' | 'email' | 'aadhaar', index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && otpValues[type][index] === '' && index > 0) {
      // Move focus to previous input on backspace
      otpInputRefs[type][index - 1].current?.focus();
    }
  };

  const handleSendOtp = async (type: 'mobile' | 'email' | 'aadhaar') => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setVerificationStates(prev => ({
      ...prev,
      [type]: { sent: true, verified: false }
    }));
    
    // Clear previous OTP values
    setOtpValues(prev => ({ ...prev, [type]: ['', '', '', '', '', ''] }));
    
    // Focus on first OTP input
    setTimeout(() => {
      otpInputRefs[type][0].current?.focus();
    }, 100);
    
    toast.success(`OTP sent to your ${type}`);
    setIsLoading(false);
  };

  const handleVerifyOtp = async (type: 'mobile' | 'email' | 'aadhaar') => {
    const otp = otpValues[type].join('');
    if (otp.length !== 6) {
      toast.error('Please enter a valid 6-digit OTP');
      return;
    }

    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setVerificationStates(prev => ({
      ...prev,
      [type]: { sent: true, verified: true }
    }));
    
    toast.success(`${type.charAt(0).toUpperCase() + type.slice(1)} verified successfully`);
    setIsLoading(false);
    
    if (currentStep < steps.length - 1) {
      setTimeout(() => setCurrentStep(currentStep + 1), 1000);
    }
  };

  const handleVideoCapture = () => {
    // Simulate video capture
    setFormData(prev => ({ ...prev, videoKycFrame: 'captured_frame_data' }));
    setVerificationStates(prev => ({ ...prev, videoKyc: true }));
    toast.success('Video KYC completed successfully');
    setTimeout(() => setCurrentStep(currentStep + 1), 1000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!verificationStates.mobile.verified || 
        !verificationStates.email.verified || 
        !verificationStates.aadhaar.verified || 
        !verificationStates.videoKyc) {
      toast.error('Please complete all verification steps');
      return;
    }

    setIsLoading(true);
    
    try {
      await register(formData);
      toast.success('Registration completed successfully!');
      navigate('/dashboard');
    } catch (error) {
      toast.error('Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0: return verificationStates.mobile.verified;
      case 1: return verificationStates.email.verified;
      case 2: return verificationStates.aadhaar.verified;
      case 3: return verificationStates.videoKyc;
      case 4: return formData.firstName && formData.lastName && formData.dateOfBirth;
      default: return false;
    }
  };

  // Responsive progress steps
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 768;

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
      <div className="absolute inset-0 overflow-hidden z-0">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>

      <div className="relative w-full max-w-xl z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="p-3 rounded-2xl">
              <img src={logo} alt='logo' className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Your Account</h1>
          <p className="text-gray-600">Join thousands of users finding their dream properties</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8 px-2">
          <div className="flex justify-between items-center mb-4 relative">
            <div className="absolute top-6 left-0 right-0 h-0.5 bg-gray-200 -z-10 mx-10"></div>
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = index === currentStep;
              const isCompleted = index < currentStep || 
                (index === 0 && verificationStates.mobile.verified) ||
                (index === 1 && verificationStates.email.verified) ||
                (index === 2 && verificationStates.aadhaar.verified) ||
                (index === 3 && verificationStates.videoKyc);

              return (
                <div key={index} className="flex flex-col items-center flex-1">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isCompleted 
                      ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30' 
                      : isActive 
                        ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30' 
                        : 'bg-gray-200 text-gray-400'
                  }`}>
                    {isCompleted ? <CheckCircle className="h-6 w-6" /> : <Icon className="h-6 w-6" />}
                  </div>
                  {!isMobile && (
                    <div className="mt-2 text-center">
                      <p className={`text-sm font-medium ${isActive ? 'text-blue-600' : isCompleted ? 'text-emerald-600' : 'text-gray-400'}`}>
                        {step.title}
                      </p>
                      <p className="text-xs text-gray-500">{step.desc}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Form Content */}
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
          {/* Step 0: Mobile Verification */}
          {currentStep === 0 && (
            <div className="space-y-6">
              <div className="text-center">
                <Phone className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Mobile Verification</h2>
                <p className="text-gray-600">We'll send a verification code to your mobile number</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Mobile Number</label>
                  <input
                    type="tel"
                    value={formData.mobile}
                    onChange={(e) => setFormData(prev => ({ ...prev, mobile: e.target.value.replace(/\D/g, '').slice(0, 10) }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Enter 10-digit mobile number"
                    maxLength={10}
                    disabled={verificationStates.mobile.sent}
                  />
                </div>

                {!verificationStates.mobile.sent ? (
                  <button
                    type="button"
                    onClick={() => handleSendOtp('mobile')}
                    disabled={formData.mobile.length !== 10 || isLoading}
                    className="w-full py-3 bg-gradient-to-r from-blue-600 to-emerald-600 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center"
                  >
                    {isLoading ? 'Sending...' : 'Send OTP'}
                  </button>
                ) : (
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <p className="text-sm text-blue-700">OTP sent to {formData.mobile}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Enter OTP</label>
                      <div className="flex justify-between space-x-2">
                        {otpValues.mobile.map((digit, index) => (
                          <input
                            key={index}
                            ref={otpInputRefs.mobile[index]}
                            type="text"
                            inputMode="numeric"
                            value={digit}
                            onChange={(e) => handleOtpChange('mobile', index, e.target.value)}
                            onKeyDown={(e) => handleOtpKeyDown('mobile', index, e)}
                            className="w-12 h-12 text-center text-xl font-semibold border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            maxLength={1}
                          />
                        ))}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleVerifyOtp('mobile')}
                      disabled={otpValues.mobile.some(d => d === '') || isLoading}
                      className="w-full py-3 bg-gradient-to-r from-blue-600 to-emerald-600 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center"
                    >
                      {isLoading ? 'Verifying...' : 'Verify OTP'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 1: Email Verification */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <Mail className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Email Verification</h2>
                <p className="text-gray-600">We'll send a verification code to your email address</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Enter your email address"
                    disabled={verificationStates.email.sent}
                  />
                </div>

                {!verificationStates.email.sent ? (
                  <button
                    type="button"
                    onClick={() => handleSendOtp('email')}
                    disabled={!formData.email.includes('@') || isLoading}
                    className="w-full py-3 bg-gradient-to-r from-blue-600 to-emerald-600 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center"
                  >
                    {isLoading ? 'Sending...' : 'Send OTP'}
                  </button>
                ) : (
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <p className="text-sm text-blue-700">OTP sent to {formData.email}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Enter OTP</label>
                      <div className="flex justify-between space-x-2">
                        {otpValues.email.map((digit, index) => (
                          <input
                            key={index}
                            ref={otpInputRefs.email[index]}
                            type="text"
                            inputMode="numeric"
                            value={digit}
                            onChange={(e) => handleOtpChange('email', index, e.target.value)}
                            onKeyDown={(e) => handleOtpKeyDown('email', index, e)}
                            className="w-12 h-12 text-center text-xl font-semibold border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            maxLength={1}
                          />
                        ))}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleVerifyOtp('email')}
                      disabled={otpValues.email.some(d => d === '') || isLoading}
                      className="w-full py-3 bg-gradient-to-r from-blue-600 to-emerald-600 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center"
                    >
                      {isLoading ? 'Verifying...' : 'Verify OTP'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 2: Aadhaar Verification */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <CreditCard className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Aadhaar Verification</h2>
                <p className="text-gray-600">We'll send OTP to your Aadhaar-linked mobile number</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Aadhaar Number</label>
                  <input
                    type="text"
                    value={formData.aadhaar}
                    onChange={(e) => setFormData(prev => ({ ...prev, aadhaar: e.target.value.replace(/\D/g, '').slice(0, 12) }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Enter 12-digit Aadhaar number"
                    maxLength={12}
                    disabled={verificationStates.aadhaar.sent}
                  />
                </div>

                {!verificationStates.aadhaar.sent ? (
                  <button
                    type="button"
                    onClick={() => handleSendOtp('aadhaar')}
                    disabled={formData.aadhaar.length !== 12 || isLoading}
                    className="w-full py-3 bg-gradient-to-r from-blue-600 to-emerald-600 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center"
                  >
                    {isLoading ? 'Sending...' : 'Send OTP'}
                  </button>
                ) : (
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <p className="text-sm text-blue-700">OTP sent to your Aadhaar-linked mobile</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Enter OTP</label>
                      <div className="flex justify-between space-x-2">
                        {otpValues.aadhaar.map((digit, index) => (
                          <input
                            key={index}
                            ref={otpInputRefs.aadhaar[index]}
                            type="text"
                            inputMode="numeric"
                            value={digit}
                            onChange={(e) => handleOtpChange('aadhaar', index, e.target.value)}
                            onKeyDown={(e) => handleOtpKeyDown('aadhaar', index, e)}
                            className="w-12 h-12 text-center text-xl font-semibold border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            maxLength={1}
                          />
                        ))}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleVerifyOtp('aadhaar')}
                      disabled={otpValues.aadhaar.some(d => d === '') || isLoading}
                      className="w-full py-3 bg-gradient-to-r from-blue-600 to-emerald-600 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center"
                    >
                      {isLoading ? 'Verifying...' : 'Verify OTP'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 3: Video KYC */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="text-center">
                <Video className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Video KYC</h2>
                <p className="text-gray-600">Complete your identity verification with a quick video capture</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
                    <div className="text-center">
                      <Camera className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500">Camera preview will appear here</p>
                    </div>
                  </div>
                  
                  {!verificationStates.videoKyc ? (
                    <button
                      type="button"
                      onClick={handleVideoCapture}
                      className="w-full py-3 bg-gradient-to-r from-blue-600 to-emerald-600 text-white rounded-lg hover:shadow-lg transition-all flex items-center justify-center gap-2"
                    >
                      <Play className="h-5 w-5" />
                      Start Video KYC
                    </button>
                  ) : (
                    <div className="p-4 bg-emerald-50 rounded-lg">
                      <div className="flex items-center gap-2 text-emerald-700">
                        <CheckCircle className="h-5 w-5" />
                        <span>Video KYC completed successfully!</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900">Guidelines</h3>
                  <div className="space-y-3">
                    {[
                      'Ensure good lighting on your face',
                      'Keep your face centered in the frame',
                      'Remove accessories that obscure your face',
                      'Use a plain background'
                    ].map((guideline, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                        <span className="text-gray-600">{guideline}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Personal Details */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="text-center">
                <User className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Personal Details</h2>
                <p className="text-gray-600">Complete your profile information</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                    <input
                      type="text"
                      value={formData.firstName}
                      onChange={(e) => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="Enter first name"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                    <input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) => setFormData(prev => ({ ...prev, lastName: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="Enter last name"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
                  <input
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => setFormData(prev => ({ ...prev, dateOfBirth: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                  <textarea
                    value={formData.address}
                    onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Enter your full address"
                    rows={3}
                  />
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => setFormData(prev => ({ ...prev, city: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="City"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
                    <input
                      type="text"
                      value={formData.state}
                      onChange={(e) => setFormData(prev => ({ ...prev, state: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="State"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Pincode</label>
                    <input
                      type="text"
                      value={formData.pincode}
                      onChange={(e) => setFormData(prev => ({ ...prev, pincode: e.target.value.replace(/\D/g, '').slice(0, 6) }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="Pincode"
                      maxLength={6}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={!canProceed() || isLoading}
                  className="w-full py-3 bg-gradient-to-r from-emerald-600 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    'Creating Account...'
                  ) : (
                    <>
                      <CheckCircle className="h-5 w-5" />
                      Complete Registration
                    </>
                  )}
                </button>
              </form>
            </div>
          )}

          {/* Navigation */}
          {currentStep < 4 && (
            <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                disabled={currentStep === 0}
                className="flex items-center gap-2 px-4 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ArrowLeft className="h-5 w-5" />
                Back
              </button>
              
              <button
                type="button"
                onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
                disabled={!canProceed()}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-emerald-600 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-gray-600">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-600 hover:text-blue-700 font-medium">
              Sign in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Registration;