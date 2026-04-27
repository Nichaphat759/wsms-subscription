import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
//import { useAuth } from '../context/AuthContext.tsx';
import { subscribePlan } from '../services/api.ts';





export function SubscriptionPage() {
  const navigate = useNavigate();
  //const { user } = useAuth();

  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: '0฿',
      desc: 'เหมาะสำหรับเริ่มต้น',
      features: [
        'ดูราคาน้ำมันปัจจุบัน',
        'ข้อมูลย้อนหลัง 3 วัน',
        'ใช้งานผ่านเว็บไซต์',
      ],
      highlight: false,
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '99฿/เดือน',
      desc: 'ยอดนิยม 🔥',
      features: [
        'ดูข้อมูลย้อนหลัง 90 วัน',
        'เข้าถึง API',
        'Export CSV / JSON',
      ],
      highlight: true,
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: '299฿/เดือน',
      desc: 'สำหรับองค์กร',
      features: [
        'ข้อมูล Real-time',
        'API ไม่จำกัด',
        'Support ระดับองค์กร',
      ],
      highlight: false,
    },
  ];

  const handleSubscribe = async (planId: string) => {
    setLoadingPlan(planId);
    setError(null);

    try {
      await subscribePlan({ plan: planId });
      navigate('/', { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Subscribe failed');
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <nav className="bg-gray-900 text-white w-full sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        
    {/* Logo */}
    <div className="text-2xl font-extrabold tracking-tight text-blue-400">
      Oil⛽
    </div>

    {/* Buttons */}
    <div className="flex gap-1 md:gap-4">
      <Link to="/" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-800 transition">ต้องแก้</Link>
      <Link to="/prices" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-800 transition">ต้องแก้</Link>
      <Link to="/history" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-800 transition">ต้องแก้</Link>
      <Link to="/contact" className="px-3 py-2 rounded-md text-sm font-medium bg-blue-600 hover:bg-blue-700 transition">ติดต่อเรา</Link>
    </div>
  </div>
</nav>
      <div className="max-w-6xl mx-auto px-4 mt-16">
      
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800">
            Choose your plan!
          </h1>
          <p className="text-gray-600 mt-2">
            ยินดีต้อนรับ! เลือกแพ็กเกจที่เหมาะกับคุณ
          </p>
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-2xl shadow-lg p-6 transition transform hover:-translate-y-2
              ${plan.highlight
                  ? 'bg-white border-2 border-blue-500 scale-105'
                  : 'bg-white/80'
                }`}>
              {plan.highlight && (
                <div className="text-sm text-white bg-blue-500 px-3 py-1 rounded-full inline-block mb-4">
                  ยอดนิยม
                </div>
              )}

              <h2 className="text-2xl font-bold text-gray-800">
                {plan.name}
              </h2>

              <p className="text-gray-500">{plan.desc}</p>

              <p className="text-3xl font-bold mt-4 text-blue-600">
                {plan.price}
              </p>

              <ul className="mt-4 space-y-2 text-gray-600">
                {plan.features.map((f, i) => (
                  <li key={i}>✔ {f}</li>
                ))}
              </ul>

              <button
                onClick={() => handleSubscribe(plan.id)}
                disabled={loadingPlan === plan.id}
                className={`w-full mt-6 py-2 rounded-xl text-white font-semibold
                  ${plan.highlight
                    ? 'bg-blue-600 hover:bg-blue-700'
                    : 'bg-gray-800 hover:bg-gray-900'
                  }`}
              > 
                {loadingPlan === plan.id
                  ? 'Processing...'
                  : 'เลือกแพ็กเกจ'}
              </button>
            </div>
          ))}
        </div>

        {/* Error */}
        {error && (
          <div className="mt-6 text-center text-red-500">
            {error}
          </div>
        )}

        {/* Footer */}
        <div className="mt-16 grid md:grid-cols-3 gap-6 text-center text-gray-600">
      <div className="border-2 border-gray-200 rounded-full py-3 px-6 bg-white shadow-sm hover:border-blue-400 transition-colors">
              🔒 ปลอดภัย 100%
      </div>
      <div className="border-2 border-gray-200 rounded-full py-3 px-6 bg-white shadow-sm hover:border-blue-400 transition-colors">
              ⚡ ข้อมูล Real-time
      </div>
      <div className="border-2 border-gray-200 rounded-full py-3 px-6 bg-white shadow-sm hover:border-blue-400 transition-colors">
              📞 Support 24/7
        </div>
      </div>

      </div>
    </div>
  );
}