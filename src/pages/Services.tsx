import React from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  Phone, 
  MessageSquare, 
  Settings, 
  Share2, 
  Zap,
  Users,
  TrendingUp,
  Shield,
  Clock,
  Target,
  ArrowRight
} from 'lucide-react';

const Services: React.FC = () => {
  const assessmentUrl = 'https://lillianmgt.com';

  const coreServices = [
    {
      icon: Calendar,
      title: 'AI Appointment Setter',
      description: 'Automated booking system that qualifies leads and schedules meetings 24/7',
      features: ['Lead qualification', 'Calendar integration', 'Follow-up sequences', 'No-show prevention'],
      price: 'Starting at $500/month',
    },
    {
      icon: Phone,
      title: 'Voice Agent Re-activation',
      description: 'Human-like voice AI that reactivates cold leads with personalized calls',
      features: ['Natural conversation', 'Lead scoring', 'Callback scheduling', 'CRM integration'],
      price: 'Starting at $800/month',
    },
    {
      icon: MessageSquare,
      title: 'AI Customer Service',
      description: 'Intelligent chatbots that handle customer inquiries and support tickets',
      features: ['24/7 availability', 'Multi-channel support', 'Escalation protocols', 'Knowledge base'],
      price: 'Starting at $300/month',
    },
    {
      icon: Settings,
      title: 'CRM Automation',
      description: 'Smart pipeline management that updates and organizes your customer data',
      features: ['Data synchronization', 'Pipeline automation', 'Reporting dashboards', 'Task management'],
      price: 'Starting at $400/month',
    },
    {
      icon: Share2,
      title: 'Social Media Outreach',
      description: 'AI-powered social engagement that builds relationships and generates leads',
      features: ['Content automation', 'Engagement tracking', 'Lead identification', 'Response management'],
      price: 'Starting at $600/month',
    },
    {
      icon: Zap,
      title: 'Workflow Automation',
      description: 'Custom automation solutions for your specific business processes',
      features: ['Process mapping', 'Custom integrations', 'Performance monitoring', 'Optimization'],
      price: 'Custom pricing',
    },
  ];

  const industries = [
    {
      icon: Users,
      title: 'Contractors',
      description: 'Lead qualification, project scheduling, and follow-up automation',
      benefits: ['40% more qualified leads', 'Reduced no-shows', 'Faster project turnaround'],
    },
    {
      icon: TrendingUp,
      title: 'Coaches & Consultants',
      description: 'Client onboarding, discovery calls, and nurture sequences',
      benefits: ['Higher conversion rates', 'Automated onboarding', 'Scalable client management'],
    },
    {
      icon: Shield,
      title: 'Healthcare',
      description: 'Patient scheduling, reminders, and follow-up care coordination',
      benefits: ['Reduced missed appointments', 'Better patient outcomes', 'Streamlined workflows'],
    },
    {
      icon: Target,
      title: 'Real Estate',
      description: 'Lead nurturing, showing scheduling, and client communication',
      benefits: ['More showings booked', 'Faster lead response', 'Pipeline visibility'],
    },
  ];

  return (
    <div className="pb-20 md:pb-0">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6"
            >
              AI Services That Scale Your Business
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-600 max-w-3xl mx-auto mb-8"
            >
              Comprehensive AI automation solutions designed to grow your business without adding staff
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <a
                href="https://lillianmgt.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Take the 2-Minute Assessment
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core AI Services</h2>
            <p className="text-xl text-gray-600">Everything you need to automate and scale</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-200 border border-gray-200"
              >
                <service.icon className="h-12 w-12 text-blue-600 mb-4" />
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2 mb-4">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-2"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="text-blue-600 font-semibold">{service.price}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Solutions */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Tailored by Industry</h2>
            <p className="text-xl text-gray-600">Specialized solutions for your specific business needs</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {industries.map((industry, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-lg"
              >
                <div className="flex items-center mb-4">
                  <industry.icon className="h-8 w-8 text-blue-600 mr-3" />
                  <h3 className="text-xl font-semibold">{industry.title}</h3>
                </div>
                <p className="text-gray-600 mb-4">{industry.description}</p>
                <div className="space-y-2">
                  {industry.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-center text-sm text-green-600">
                      <div className="w-2 h-2 bg-green-600 rounded-full mr-2"></div>
                      {benefit}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

     {/* ROI Calculator (dynamic task version) */}
<section className="py-20 bg-white">
  <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-12">
      <h2 className="text-3xl font-bold text-gray-900 mb-4">
        Calculate Your ROI
      </h2>
      <p className="text-xl text-gray-600">
        Discover how much AI automation can save or make for your business
      </p>
    </div>

    <div className="bg-gray-50 p-8 rounded-lg">
      <form className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Monthly Revenue (kept for revenue calc) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Monthly Revenue
            </label>
            <input
              type="number"
              name="revenue"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="50000"
            />
          </div>

          {/* --- NEW: Task Type Dropdown --- */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Task to Automate
            </label>
            <select
              name="task"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option>Follow‑ups</option>
              <option>Data Entry</option>
              <option>Prospecting Outreach</option>
              <option>Social Media Posting</option>
              <option>Customer Support</option>
              <option>Other Repetitive Task</option>
            </select>
          </div>

          {/* Hours Spent Weekly on selected task */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Hours Spent on this Task Weekly
            </label>
            <input
              type="number"
              name="hours"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="10"
            />
          </div>

          {/* Hourly Value */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Your Hourly Value ($/hr)
            </label>
            <input
              type="number"
              name="rate"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="40"
            />
          </div>

          {/* Average Deal Value */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Average Deal Value
            </label>
            <input
              type="number"
              name="dealValue"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="2000"
            />
          </div>

          {/* Automation Potential */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Automation Potential (%)
            </label>
            <input
              type="number"
              name="automation"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="50"
            />
          </div>

          {/* Estimated Monthly Service Cost */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Estimated Monthly Service Cost ($)
            </label>
            <input
              type="number"
              name="serviceCost"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="800"
            />
            <p className="text-xs text-gray-500 mt-1">Based on your selected services (typically $300-$1,500/month)</p>
          </div>
        </div>

        {/* Calculate Button */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            const form = e.target.closest("form");
            const revenue     = parseFloat(form.revenue.value) || 0;
            const hours       = parseFloat(form.hours.value) || 0;
            const rate        = parseFloat(form.rate.value) || 0;
            const dealValue   = parseFloat(form.dealValue.value) || 0;
            const automation  = parseFloat(form.automation.value) / 100 || 0;
            const taskLabel   = form.task.value || "the task";
            const serviceCost = parseFloat(form.serviceCost.value) || 0;

            /* --- ROI Logic --- */
            const hoursSavedMonthly   = hours * 4.33 * automation;         // monthly hours saved
            const timeSavingsValue    = hoursSavedMonthly * rate;          // $
            const additionalRevenue   = revenue * 0.20 * automation;       // 20% lift
            const extraDealsValue     = dealValue * automation;            // simple proxy
            
            // Annual calculations
            const timeSavingsAnnual   = hours * 52 * automation * rate;
            const additionalRevenueAnnual = additionalRevenue * 12;
            const extraDealsAnnual    = extraDealsValue * 12;
            const totalBenefitAnnual  = timeSavingsAnnual + additionalRevenueAnnual + extraDealsAnnual;
            const totalCostAnnual     = serviceCost * 12;
            const netBenefitAnnual    = totalBenefitAnnual - totalCostAnnual;
            const roiPercent          = totalCostAnnual > 0 ? (netBenefitAnnual / totalCostAnnual) * 100 : 0;

            /* --- Output --- */
            const resultBox = document.getElementById("roi-result");
            resultBox.style.display = "block";
            resultBox.innerHTML = `
              <h3 class="text-xl font-bold text-gray-800 mb-2">Your Estimated ROI</h3>
             
             <div class="space-y-4">
               <div class="bg-blue-50 p-4 rounded-lg">
                 <h4 class="font-semibold text-blue-800 mb-2">⏱️ Time Savings</h4>
                 <p class="text-sm text-gray-700 mb-1">Calculation: ${hours} hrs/week × 52 weeks × ${automation * 100}% automation = ${(hours * 52 * automation).toFixed(1)} hrs/year</p>
                 <p class="text-sm text-gray-700 mb-1">Value: ${(hours * 52 * automation).toFixed(1)} hrs × $${rate}/hr = <strong>$${timeSavingsAnnual.toLocaleString()}/year</strong></p>
               </div>
               
               <div class="bg-green-50 p-4 rounded-lg">
                 <h4 class="font-semibold text-green-800 mb-2">📈 Additional Revenue</h4>
                 <p class="text-sm text-gray-700 mb-1">Calculation: $${revenue.toLocaleString()}/month × 12 months × 20% growth × ${automation * 100}% automation</p>
                 <p class="text-sm text-gray-700 mb-1">Value: $${(revenue * 12).toLocaleString()} × 20% × ${automation * 100}% = <strong>$${additionalRevenueAnnual.toLocaleString()}/year</strong></p>
               </div>
               
               <div class="bg-purple-50 p-4 rounded-lg">
                 <h4 class="font-semibold text-purple-800 mb-2">🎯 Extra Deal Value</h4>
                 <p class="text-sm text-gray-700 mb-1">Calculation: $${dealValue.toLocaleString()} avg deal × 12 months × ${automation * 100}% automation</p>
                 <p class="text-sm text-gray-700 mb-1">Value: <strong>$${extraDealsAnnual.toLocaleString()}/year</strong></p>
               </div>
               
               <div class="bg-red-50 p-4 rounded-lg">
                 <h4 class="font-semibold text-red-800 mb-2">💸 Implementation Cost</h4>
                 <p class="text-sm text-gray-700 mb-1">Calculation: $${serviceCost.toLocaleString()}/month × 12 months</p>
                 <p class="text-sm text-gray-700 mb-1">Annual Cost: <strong>$${totalCostAnnual.toLocaleString()}/year</strong></p>
               </div>
               
               <div class="bg-yellow-50 p-4 rounded-lg border-2 border-yellow-200">
                 <h4 class="font-semibold text-yellow-800 mb-2">💰 Net ROI Calculation</h4>
                 <p class="text-sm text-gray-700 mb-2">
                   Time Savings: $${timeSavingsAnnual.toLocaleString()}<br>
                   + Additional Revenue: $${additionalRevenueAnnual.toLocaleString()}<br>
                   + Extra Deal Value: $${extraDealsAnnual.toLocaleString()}<br>
                   <strong>= $${totalBenefitAnnual.toLocaleString()} total benefits</strong>
                 </p>
                 <p class="text-sm text-gray-700 mb-2">
                   - Implementation Cost: $${totalCostAnnual.toLocaleString()}<br>
                   <strong>= $${netBenefitAnnual.toLocaleString()} net annual benefit</strong>
                 </p>
                 <p class="text-lg font-bold ${netBenefitAnnual > 0 ? 'text-green-600' : 'text-red-600'} mt-2">
                   ROI: ${roiPercent.toFixed(0)}% return on investment
                 </p>
                 <p class="text-sm ${netBenefitAnnual > 0 ? 'text-green-600' : 'text-red-600'} mt-1">
                   ${netBenefitAnnual > 0 ? 'Positive ROI - Investment pays for itself!' : 'Negative ROI - Consider adjusting automation scope or service level'}
                 </p>
               </div>
             </div>
             
             <p class="text-xs text-gray-500 mt-4 italic">* ROI = (Net Annual Benefit ÷ Annual Cost) × 100. Calculations based on industry averages and your inputs. Individual results may vary.</p>
            `;
          }}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200"
        >
          Calculate My ROI
        </button>

        {/* Result Box */}
        <div
          id="roi-result"
          className="mt-6 p-4 bg-white rounded-lg border border-gray-200"
          style={{ display: "none" }}
        ></div>
      </form>
    </div>
  </div>
</section>



      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Transform Your Business?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Take the assessment to get matched with the right AI system for your needs
          </p>
          <a
            href="https://lillianmgt.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            Take the Free Assessment to Get Matched
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>
        </div>
      </section>
    </div>
  );
};

export default Services;