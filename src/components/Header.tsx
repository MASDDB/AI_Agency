import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Bot } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/services', label: 'Services' },
    { path: '/pricing', label: 'Pricing' },
    { path: '/contact', label: 'Contact' },
    { path: '/free-resources', label: 'Free Resources', hasDropdown: true },
  ];

  const assessmentUrl = 'https://lillianmgt.com';
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showInactionCalculator, setShowInactionCalculator] = useState(false);
  const [showVulnerabilityQuiz, setShowVulnerabilityQuiz] = useState(false);
  const [showROICalculator, setShowROICalculator] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Bot className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">Lillian Management LLC</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <div key={item.path} className="relative">
                {item.hasDropdown ? (
                  <div
                    className="relative"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={(e) => {
                      // Add delay to prevent dropdown from closing too quickly
                     const capturedCurrentTarget = e.currentTarget;
                      setTimeout(() => {
                       if (!document.activeElement || !capturedCurrentTarget.contains(document.activeElement)) {
                          setDropdownOpen(false);
                        }
                      }, 150);
                    }}
                  >
                    <button
                      className={`text-sm font-medium transition-colors duration-200 flex items-center ${
                        location.pathname === item.path
                          ? 'text-blue-600 border-b-2 border-blue-600'
                          : 'text-gray-700 hover:text-blue-600'
                      }`}
                    >
                      {item.label}
                      <svg className="ml-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {dropdownOpen && (
                      <div 
                        className="absolute top-full left-0 mt-1 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50"
                        onMouseEnter={() => setDropdownOpen(true)}
                        onMouseLeave={() => setDropdownOpen(false)}
                      >
                        <button
                          onClick={() => {
                            setShowInactionCalculator(true);
                            setDropdownOpen(false);
                          }}
                          className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                        >
                          AI Inaction Calculator
                        </button>
                        <button
                          onClick={() => {
                            setShowVulnerabilityQuiz(true);
                            setDropdownOpen(false);
                          }}
                          className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                        >
                          AI Vulnerability Quiz
                        </button>
                        <button
                          onClick={() => {
                            setShowROICalculator(true);
                            setDropdownOpen(false);
                          }}
                          className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                        >
                          ROI Calculator
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    to={item.path}
                    className={`text-sm font-medium transition-colors duration-200 ${
                      location.pathname === item.path
                        ? 'text-blue-600 border-b-2 border-blue-600'
                        : 'text-gray-700 hover:text-blue-600'
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a
              href={assessmentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Take Assessment
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <div key={item.path}>
                  {item.hasDropdown ? (
                    <div>
                      <div className="text-sm font-medium text-gray-700 mb-2">{item.label}</div>
                      <div className="pl-4 space-y-2">
                        <button
                          onClick={() => {
                            setShowInactionCalculator(true);
                            setIsMenuOpen(false);
                          }}
                          className="block text-sm text-gray-600 hover:text-blue-600"
                        >
                          AI Inaction Calculator
                        </button>
                        <button
                          onClick={() => {
                            setShowVulnerabilityQuiz(true);
                            setIsMenuOpen(false);
                          }}
                          className="block text-sm text-gray-600 hover:text-blue-600"
                        >
                          AI Vulnerability Quiz
                        </button>
                        <button
                          onClick={() => {
                            setShowROICalculator(true);
                            setIsMenuOpen(false);
                          }}
                          className="block text-sm text-gray-600 hover:text-blue-600"
                        >
                          ROI Calculator
                        </button>
                      </div>
                    </div>
                  ) : (
                    <Link
                      to={item.path}
                      className={`text-sm font-medium transition-colors duration-200 ${
                        location.pathname === item.path
                          ? 'text-blue-600'
                          : 'text-gray-700 hover:text-blue-600'
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
              <a
                href={assessmentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg font-semibold text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Take Assessment
              </a>
            </nav>
          </div>
        )}
      </div>

      {/* AI Inaction Calculator Modal */}
      {showInactionCalculator && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">AI Inaction Calculator</h2>
              <button
                onClick={() => setShowInactionCalculator(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-red-600 mb-2">
                THE COST OF WAITING: CALCULATE YOUR MONTHLY INACTION PENALTY
              </h3>
              <p className="text-gray-600 mb-6">
                Every day you delay implementing strategic AI in your business has a quantifiable cost.
              </p>
            </div>

            <form className="space-y-4" onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target as HTMLFormElement);
              const revenue = parseFloat(formData.get('revenue') as string) || 0;
              const currentMargin = parseFloat(formData.get('currentMargin') as string) || 0;
              const aiMargin = parseFloat(formData.get('aiMargin') as string) || 0;
              
              const currentProfit = revenue * (currentMargin / 100);
              const aiProfit = revenue * (aiMargin / 100);
              const monthlyOpportunityCost = (aiProfit - currentProfit) / 12;
              
              const resultDiv = document.getElementById('inaction-result');
              if (resultDiv) {
                resultDiv.innerHTML = `
                  <div class="bg-gradient-to-r from-red-50 to-orange-50 p-6 rounded-lg border border-red-200 mt-6">
                    <h4 class="text-lg font-bold text-red-800 mb-4">Your Inaction Analysis:</h4>
                    <div class="space-y-2 text-sm">
                      <div class="flex justify-between">
                        <span>Current annual profit:</span>
                        <span class="font-semibold">$${currentProfit.toLocaleString()}</span>
                      </div>
                      <div class="flex justify-between">
                        <span>Potential AI-accelerated profit:</span>
                        <span class="font-semibold">$${aiProfit.toLocaleString()}</span>
                      </div>
                      <div class="border-t pt-2 mt-4">
                        <div class="flex justify-between text-lg font-bold text-red-700">
                          <span>MONTHLY OPPORTUNITY COST:</span>
                          <span class="text-2xl">$${monthlyOpportunityCost.toLocaleString()}</span>
                        </div>
                      </div>
                      <p class="text-xs text-red-600 mt-2 italic">
                        This is what you're potentially losing every month by not implementing AI systems.
                      </p>
                      <div class="text-center mt-6">
                        <a
                          href="https://cal.com/derrick-barnett-kxiqoc/30min"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="inline-flex items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200"
                        >
                          Book a Free Consultation
                        </a>
                      </div>
                    </div>
                  </div>
                `;
                resultDiv.style.display = 'block';
                // Scroll to bottom of modal to show all results
                setTimeout(() => {
                  resultDiv.scrollIntoView({ behavior: 'smooth', block: 'end' });
                }, 100);
              }
            }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Current annual revenue ($)
                  </label>
                  <input
                    type="number"
                    name="revenue"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="500000"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Industry average profit margin (%) <span className="text-gray-500">(typically 15-25%)</span>
                  </label>
                  <input
                    type="number"
                    name="currentMargin"
                    min="0"
                    max="100"
                    step="0.1"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="20"
                    required
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Potential AI-accelerated profit margin (%) <span className="text-gray-500">(typically 45-75%)</span>
                  </label>
                  <input
                    type="number"
                    name="aiMargin"
                    min="0"
                    max="100"
                    step="0.1"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="60"
                    required
                  />
                </div>
              </div>
              
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-red-600 to-orange-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-red-700 hover:to-orange-700 transition-all duration-200"
              >
                Calculate My Inaction Cost
              </button>
            </form>
            
            <div id="inaction-result" style={{ display: 'none' }}></div>
          </div>
        </div>
      )}

      {/* AI Vulnerability Quiz Modal */}
      {showVulnerabilityQuiz && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">AI Vulnerability Quiz</h2>
              <button
                onClick={() => setShowVulnerabilityQuiz(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-blue-600 mb-2">
                THE AI "READINESS" INDEX: ASSESS YOUR VULNERABILITY
              </h3>
              <p className="text-gray-600 mb-4">
                Rate your business from 1 (high risk) to 10 (fully prepared) in each category:
              </p>
            </div>

            <form className="space-y-6" onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target as HTMLFormElement);
              const scores = [
                parseInt(formData.get('strategy') as string) || 0,
                parseInt(formData.get('tools') as string) || 0,
                parseInt(formData.get('team') as string) || 0,
                parseInt(formData.get('data') as string) || 0,
                parseInt(formData.get('processes') as string) || 0,
                parseInt(formData.get('culture') as string) || 0,
              ];
              
              const totalScore = scores.reduce((sum, score) => sum + score, 0);
              let vulnerability = '';
              let color = '';
              let message = '';
              
              if (totalScore <= 18) {
                vulnerability = 'Critical vulnerability';
                color = 'red';
                message = 'Your business is at immediate risk.';
              } else if (totalScore <= 42) {
                vulnerability = 'Moderate vulnerability';
                color = 'yellow';
                message = 'You have a narrowing window to implement.';
              } else {
                vulnerability = 'Low vulnerability';
                color = 'green';
                message = "You're ahead of most, but sustained advantage requires continuous innovation.";
              }
              
              const resultDiv = document.getElementById('quiz-result');
              if (resultDiv) {
                resultDiv.innerHTML = `
                  <div class="bg-${color === 'red' ? 'red' : color === 'yellow' ? 'yellow' : 'green'}-50 p-6 rounded-lg border border-${color === 'red' ? 'red' : color === 'yellow' ? 'yellow' : 'green'}-200 mt-6">
                    <h4 class="text-xl font-bold text-${color === 'red' ? 'red' : color === 'yellow' ? 'yellow' : 'green'}-800 mb-4">Your AI Readiness Score</h4>
                    <div class="text-center mb-4">
                      <div class="text-4xl font-bold text-${color === 'red' ? 'red' : color === 'yellow' ? 'yellow' : 'green'}-700">${totalScore}/60</div>
                      <div class="text-lg font-semibold text-${color === 'red' ? 'red' : color === 'yellow' ? 'yellow' : 'green'}-700 mt-2">${vulnerability}</div>
                      <p class="text-${color === 'red' ? 'red' : color === 'yellow' ? 'yellow' : 'green'}-600 mt-2">${message}</p>
                    </div>
                    <div class="text-center mt-6">
                      <a
                        href="https://cal.com/derrick-barnett-kxiqoc/30min"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200"
                      >
                        Schedule Free Consultation
                      </a>
                    </div>
                  </div>
                `;
                resultDiv.style.display = 'block';
                // Scroll to bottom of modal to show all results
                setTimeout(() => {
                  resultDiv.scrollIntoView({ behavior: 'smooth', block: 'end' });
                }, 100);
              }
            }}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    name: 'strategy',
                    label: 'Strategy',
                    lowRisk: 'No AI strategy',
                    moderateRisk: 'Basic AI tools without integration',
                    highRisk: 'Comprehensive AI implementation plan'
                  },
                  {
                    name: 'tools',
                    label: 'Tools',
                    lowRisk: 'Using basic software only',
                    moderateRisk: 'Some AI tools',
                    highRisk: 'Integrated AI ecosystem'
                  },
                  {
                    name: 'team',
                    label: 'Team',
                    lowRisk: 'No AI knowledge',
                    moderateRisk: 'Some awareness',
                    highRisk: 'Trained in AI integration'
                  },
                  {
                    name: 'data',
                    label: 'Data',
                    lowRisk: 'Unorganized data',
                    moderateRisk: 'Partially organized',
                    highRisk: 'Fully leveraged data'
                  },
                  {
                    name: 'processes',
                    label: 'Processes',
                    lowRisk: 'Manual processes',
                    moderateRisk: 'Some automation',
                    highRisk: 'AI-optimized workflows'
                  },
                  {
                    name: 'culture',
                    label: 'Culture',
                    lowRisk: 'Resistance to change',
                    moderateRisk: 'Cautious adoption',
                    highRisk: 'Innovation-driven'
                  }
                ].map((category) => (
                  <div key={category.name} className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-3">{category.label}</h4>
                    <div className="space-y-2 text-xs text-gray-600 mb-4">
                      <div><span className="font-medium text-red-600">1-3:</span> {category.lowRisk}</div>
                      <div><span className="font-medium text-yellow-600">4-7:</span> {category.moderateRisk}</div>
                      <div><span className="font-medium text-green-600">8-10:</span> {category.highRisk}</div>
                    </div>
                    <select
                      name={category.name}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    >
                      <option value="">Select score</option>
                      {[1,2,3,4,5,6,7,8,9,10].map(num => (
                        <option key={num} value={num}>{num}</option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
              
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200"
              >
                Calculate My AI Readiness Score
              </button>
            </form>
            
            <div id="quiz-result" style={{ display: 'none' }}></div>
          </div>
        </div>
      )}

      {/* ROI Calculator Modal */}
      {showROICalculator && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">ROI Calculator</h2>
              <button
                onClick={() => setShowROICalculator(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-blue-600 mb-2">
                CALCULATE YOUR RETURN ON INVESTMENT
              </h3>
              <p className="text-gray-600 mb-4">
                See exactly when your AI investment pays for itself and your total ROI potential.
              </p>
            </div>

            <form className="space-y-6" onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target as HTMLFormElement);
              const avgTicket = parseFloat(formData.get('avgTicket') as string) || 0;
              const additionalSales = parseFloat(formData.get('additionalSales') as string) || 0;
              const conversionIncrease = parseFloat(formData.get('conversionIncrease') as string) || 0;
              const timeSaved = parseFloat(formData.get('timeSaved') as string) || 0;
              const hourlyValue = parseFloat(formData.get('hourlyValue') as string) || 0;
              const servicePackage = formData.get('servicePackage') as string;
              
              // Service package costs
              const packages = {
                'momentum': { setup: 297, monthly: 297, name: 'Momentum Engine' },
                'ai-closer': { setup: 497, monthly: 497, name: 'AI Closer' },
                'infinity': { setup: 997, monthly: 997, name: 'Infinity Stack' }
              };
              
              const selectedPackage = packages[servicePackage as keyof typeof packages];
              if (!selectedPackage) return;
              
              // Calculate monthly benefits
              const additionalRevenue = avgTicket * additionalSales;
              const conversionBonus = (avgTicket * additionalSales * conversionIncrease) / 100;
              const timeSavingsValue = timeSaved * hourlyValue * 4.33; // monthly
              const totalMonthlyBenefit = additionalRevenue + conversionBonus + timeSavingsValue;
              
              // Calculate costs
              const setupCost = selectedPackage.setup;
              const monthlyCost = selectedPackage.monthly;
              const totalFirstYearCost = setupCost + (monthlyCost * 12);
              
              // Calculate breakeven
              const netMonthlyBenefit = totalMonthlyBenefit - monthlyCost;
              const breakEvenMonths = netMonthlyBenefit > 0 ? Math.ceil(setupCost / netMonthlyBenefit) : 0;
              
              // Calculate annual ROI
              const annualBenefit = totalMonthlyBenefit * 12;
              const annualROI = totalFirstYearCost > 0 ? ((annualBenefit - totalFirstYearCost) / totalFirstYearCost) * 100 : 0;
              
              // Determine color coding
              let roiColor = 'red';
              let roiMessage = 'Consider optimizing your approach';
              if (annualROI > 200) {
                roiColor = 'green';
                roiMessage = 'Excellent ROI - Strong investment!';
              } else if (annualROI > 100) {
                roiColor = 'green';
                roiMessage = 'Great ROI - Solid investment!';
              } else if (annualROI > 50) {
                roiColor = 'yellow';
                roiMessage = 'Good ROI - Worthwhile investment';
              }
              
              const resultDiv = document.getElementById('roi-result');
              if (resultDiv) {
                resultDiv.innerHTML = `
                  <div class="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg border border-blue-200 mt-6">
                    <h4 class="text-xl font-bold text-gray-800 mb-4">Your ROI Analysis for ${selectedPackage.name}</h4>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div class="bg-white p-4 rounded-lg">
                        <h5 class="font-semibold text-gray-700 mb-2">💰 Monthly Benefits</h5>
                        <div class="space-y-1 text-sm">
                          <div class="flex justify-between">
                            <span>Additional Revenue:</span>
                            <span class="font-semibold">$${additionalRevenue.toLocaleString()}</span>
                          </div>
                          <div class="flex justify-between">
                            <span>Conversion Bonus:</span>
                            <span class="font-semibold">$${conversionBonus.toLocaleString()}</span>
                          </div>
                          <div class="flex justify-between">
                            <span>Time Savings Value:</span>
                            <span class="font-semibold">$${timeSavingsValue.toLocaleString()}</span>
                          </div>
                          <div class="border-t pt-2 flex justify-between font-bold text-green-600">
                            <span>Total Monthly Benefit:</span>
                            <span>$${totalMonthlyBenefit.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div class="bg-white p-4 rounded-lg">
                        <h5 class="font-semibold text-gray-700 mb-2">💸 Investment Costs</h5>
                        <div class="space-y-1 text-sm">
                          <div class="flex justify-between">
                            <span>Setup Fee:</span>
                            <span class="font-semibold">$${setupCost.toLocaleString()}</span>
                          </div>
                          <div class="flex justify-between">
                            <span>Monthly Service:</span>
                            <span class="font-semibold">$${monthlyCost.toLocaleString()}</span>
                          </div>
                          <div class="border-t pt-2 flex justify-between font-bold text-red-600">
                            <span>First Year Total:</span>
                            <span>$${totalFirstYearCost.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div class="bg-${roiColor === 'green' ? 'green' : roiColor === 'yellow' ? 'yellow' : 'red'}-50 p-6 rounded-lg border border-${roiColor === 'green' ? 'green' : roiColor === 'yellow' ? 'yellow' : 'red'}-200">
                      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div class="text-center">
                          <div class="text-2xl font-bold text-${roiColor === 'green' ? 'green' : roiColor === 'yellow' ? 'yellow' : 'red'}-700">
                            ${breakEvenMonths} months
                          </div>
                          <div class="text-sm text-${roiColor === 'green' ? 'green' : roiColor === 'yellow' ? 'yellow' : 'red'}-600">Breakeven Time</div>
                        </div>
                        <div class="text-center">
                          <div class="text-2xl font-bold text-${roiColor === 'green' ? 'green' : roiColor === 'yellow' ? 'yellow' : 'red'}-700">
                            ${annualROI.toFixed(0)}%
                          </div>
                          <div class="text-sm text-${roiColor === 'green' ? 'green' : roiColor === 'yellow' ? 'yellow' : 'red'}-600">Annual ROI</div>
                        </div>
                      </div>
                      <div class="text-center">
                        <p class="text-${roiColor === 'green' ? 'green' : roiColor === 'yellow' ? 'yellow' : 'red'}-700 font-semibold">${roiMessage}</p>
                        <p class="text-sm text-${roiColor === 'green' ? 'green' : roiColor === 'yellow' ? 'yellow' : 'red'}-600 mt-1">
                          Annual Profit Increase: $${(annualBenefit - totalFirstYearCost).toLocaleString()}
                        </p>
                      </div>
                    </div>
                    
                    <div class="text-center mt-6">
                      <a
                        href="https://cal.com/derrick-barnett-kxiqoc/30min"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200"
                      >
                        Book a Free Consultation
                      </a>
                    </div>
                  </div>
                `;
                resultDiv.style.display = 'block';
                // Scroll to bottom of modal to show all results
                setTimeout(() => {
                  resultDiv.scrollIntoView({ behavior: 'smooth', block: 'end' });
                }, 100);
              }
            }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Average Ticket Size ($)
                  </label>
                  <input
                    type="number"
                    name="avgTicket"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="2500"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Additional Sales Per Month
                  </label>
                  <input
                    type="number"
                    name="additionalSales"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="5"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Conversion Rate Increase (%)
                  </label>
                  <input
                    type="number"
                    name="conversionIncrease"
                    min="0"
                    max="100"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="25"
                  />
                  <p className="text-xs text-gray-500 mt-1">Typical improvement with AI automation</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Hours Saved Per Week
                  </label>
                  <input
                    type="number"
                    name="timeSaved"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="15"
                  />
                  <p className="text-xs text-gray-500 mt-1">Time freed up for high-value activities</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Hourly Value ($)
                  </label>
                  <input
                    type="number"
                    name="hourlyValue"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="75"
                  />
                  <p className="text-xs text-gray-500 mt-1">What your time is worth per hour</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Service Package
                  </label>
                  <select
                    name="servicePackage"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select a package</option>
                    <option value="momentum">Momentum Engine ($297 setup + $297/month)</option>
                    <option value="ai-closer">AI Closer ($497 setup + $497/month)</option>
                    <option value="infinity">Infinity Stack ($997 setup + $997/month)</option>
                  </select>
                </div>
              </div>
              
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200"
              >
                Calculate My ROI
              </button>
            </form>
            
            <div id="roi-result" style={{ display: 'none' }}></div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;