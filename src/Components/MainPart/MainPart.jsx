
import React from 'react';
import userImg from '../../assets/products/user.png'
import packageImg from '../../assets/products/package.png'
import rocketImg from '../../assets/products/rocket.png'
import { Check } from "lucide-react";

const MainPart = () => {
    return (
        <>
        <div className='bg-gray-50'>
            <div className='max-w-6xl mx-auto mt-15 mb-15 py-15'>
           <div className='text-center mb-5 space-y-2'>
              <h2 className='text-3xl font-bold'>Get Started In 3 Steps</h2>
              <p className='text-gray-500'>Start using premium digital tools in minutes, not hours.</p>
           </div>
           <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
              <div className='max-h-100 border border-gray-100 rounded-md shadow-lg pt-2 px-2 pb-8 space-y-3'>
              <div className='flex justify-end'>
                <p className='w-8 h-8 p-1 bg-blue-700 text-white rounded-full text-center'>01</p>
              </div>
              <div className='flex justify-center'>
                <img className='w-15 h-15 p-3 bg-purple-200 rounded-full' src={userImg} alt="" />
              </div>
              <div className='text-center space-y-3'>
                <h3 className='text-xl font-bold'>Create Account</h3>
                <p className='text-gray-500'>Sign up for free in seconds. No credit card required to get started.</p>
              </div>
           </div>

           <div className='max-h-100 border border-gray-100 rounded-md shadow-lg pt-2 px-2 pb-8 space-y-3'>
              <div className='flex justify-end'>
                <p className='w-8 h-8 p-1 bg-blue-700 text-white rounded-full text-center'>02</p>
              </div>
              <div className='flex justify-center'>
                <img className='w-15 h-15 p-3 bg-purple-200 rounded-full' src={packageImg} alt="" />
              </div>
              <div className='text-center space-y-3'>
                <h3 className='text-xl font-bold'>Choose Products</h3>
                <p className='text-gray-500'>Browse our catalog and select the tools that fit your needs.</p>
              </div>
           </div>

           <div className='max-h-100 border border-gray-100 rounded-md shadow-lg pt-2 px-2 pb-8 space-y-3'>
              <div className='flex justify-end'>
                <p className='w-8 h-8 p-1 bg-blue-700 text-white rounded-full text-center'>03</p>
              </div>
              <div className='flex justify-center'>
                <img className='w-15 h-15 p-3 bg-purple-200 rounded-full' src={rocketImg} alt="" />
              </div>
              <div className='text-center space-y-3'>
                <h3 className='text-xl font-bold'>Start Creating</h3>
                <p className='text-gray-500'>Download and start using your premium tools immediately.</p>
              </div>
           </div>
           </div>
            </div>
        </div>


        <div>
            <div className='max-w-6xl mx-auto mt-15 mb-5 py-15'>
           <div className='text-center mb-5 space-y-2'>
              <h2 className='text-3xl font-bold'>Simple, Transparent Pricing</h2>
              <p className='text-gray-500'>Choose the plan that fits your needs. Upgrade or downgrade anytime.</p>
           </div>

           <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
              <div className='max-h-150 border border-gray-100 bg-gray-100 rounded-md shadow-lg pt-2 px-2 pb-8 space-y-3'>
              <div className=''>
                <h3 className='text-xl font-bold'>Starter</h3>
                <p className='text-gray-500'>Perfect for getting started</p>
              </div>
              <div className='flex'>
                <p><span className='text-2xl font-bold'>$0</span>/Month</p>
              </div>
              <ul className='space-y-2'>
                <li className="flex items-center gap-2 text-gray-700">
                   <Check className="w-5 h-5 text-green-500 shrink-0" />
                <span>Access to 10 free tools</span>
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                   <Check className="w-5 h-5 text-green-500 shrink-0" />
                <span>Basic templates</span>
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                   <Check className="w-5 h-5 text-green-500 shrink-0" />
                <span>Community support</span>
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                   <Check className="w-5 h-5 text-green-500 shrink-0" />
                <span>1 project per month</span>
                </li>
              </ul>
              <button className='btn btn-primary w-full rounded-full mt-22'>Get Started Free</button>
              </div>

              <div className='max-h-150 border border-gray-100 bg-blue-700 rounded-md shadow-lg pt-2 px-2 pb-8 space-y-3'>
              <div className=''>
                <p className='w-28 text-center rounded-full ml-27 -mt-5 bg-orange-300'>Most Popular</p>
                <h3 className='text-xl text-white font-bold'>Pro</h3>
                <p className='text-blue-100'>Best for professionals</p>
              </div>
              <div className='flex'>
                <p className='text-white'><span className='text-2xl font-bold'>$29</span>/Month</p>
              </div>
              <ul className='space-y-2'>
                <li className="flex items-center gap-2 text-blue-100">
                   <Check className="w-5 h-5 text-cyan-300 shrink-0" />
                <span>Access to all premium tools</span>
                </li>
                <li className="flex items-center gap-2 text-blue-100">
                   <Check className="w-5 h-5 text-cyan-300 shrink-0" />
                <span>Unlimited templates</span>
                </li>
                <li className="flex items-center gap-2 text-blue-100">
                   <Check className="w-5 h-5 text-cyan-300 shrink-0" />
                <span>Priority support</span>
                </li>
                <li className="flex items-center gap-2 text-blue-100">
                   <Check className="w-5 h-5 text-cyan-300 shrink-0" />
                <span>Unlimited projects</span>
                </li>
                <li className="flex items-center gap-2 text-blue-100">
                   <Check className="w-5 h-5 text-cyan-300 shrink-0" />
                <span>Cloud sync</span>
                </li>
                <li className="flex items-center gap-2 text-blue-100">
                   <Check className="w-5 h-5 text-cyan-300 shrink-0" />
                <span>Advanced analytics</span>
                </li>
              </ul>
              <button className='w-full bg-white text-blue-700 py-2 rounded-full font bold mt-4'>Start Pro Trial</button>
              </div>

              <div className='max-h-150 border border-gray-100 bg-gray-100 rounded-md shadow-lg pt-2 px-2 pb-8 space-y-3'>
              <div className=''>
                <h3 className='text-xl font-bold'>Enterprise</h3>
                <p className='text-gray-500'>For teams and businesses</p>
              </div>
              <div className='flex'>
                <p><span className='text-2xl font-bold'>$99</span>/Month</p>
              </div>
              <ul className='space-y-2'>
                <li className="flex items-center gap-2 text-gray-700">
                   <Check className="w-5 h-5 text-green-500 shrink-0" />
                <span>Everything in Pro</span>
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                   <Check className="w-5 h-5 text-green-500 shrink-0" />
                <span>Team collaboration</span>
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                   <Check className="w-5 h-5 text-green-500 shrink-0" />
                <span>Custom integrations</span>
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                   <Check className="w-5 h-5 text-green-500 shrink-0" />
                <span>Dedicated support</span>
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                   <Check className="w-5 h-5 text-green-500 shrink-0" />
                <span>SLA guarantee</span>
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                   <Check className="w-5 h-5 text-green-500 shrink-0" />
                <span>Custom branding</span>
                </li>
              </ul>
              <button className='btn btn-primary w-full rounded-full mt-6'>Contact Sales</button>
              </div>

           </div>
            </div>
        </div>

        <div className='bg-blue-700'>
            <div className='text-center space-y-3 p-12'>
                <h2 className='text-white text-3xl font-bold'>Ready to Transform Your Workflow?</h2>
                <p className='text-white/80'>Join thousands of professionals who are already using DigiTools to work smarter. <br /> Start your free trial today.</p>
                <div className='flex gap-4 justify-center'>
                  <button className='btn rounded-full text-blue-700 p-6'>Explore Products</button>
                  <button className='btn btn-neutral btn-outline w-40 border-white text-white rounded-full p-6'>View Pricing</button>
                </div>
                <p className='text-white/80'>14-day free trial • No credit card required • Cancel anytime</p>
            </div>
        </div>
        </>
    );
};

export default MainPart;