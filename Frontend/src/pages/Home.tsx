import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Button } from '../components/ui';
import { resetAudit } from '../store/slices/auditSlice';

export default function Home() {
  const dispatch = useDispatch();
  return (
    <div className="flex-1 flex flex-col items-center justify-center relative overflow-hidden bg-linear-to-b from-blue-900 via-blue-800 to-transparent pt-16 pb-32">
      {/* Decorative background shapes */}
      <div className="absolute top-0 left-0 right-0 h-125 w-full z-0 overflow-hidden opacity-50 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-500 blur-[120px] mix-blend-screen" />
        <div className="absolute top-[20%] right-[-10%] w-[40%] h-[60%] rounded-full bg-indigo-500 blur-[120px] mix-blend-screen" />
      </div>

      <div className="container relative z-10 mx-auto px-4 text-center text-white">
        <div className="mx-auto flex max-w-fit items-center justify-center space-x-2 overflow-hidden rounded-full border border-blue-400 bg-blue-500/20 px-4 py-1.5 shadow-sm backdrop-blur-sm mb-6">
          <span className="text-sm font-medium flex items-center gap-2">
            <span className="bg-blue-600 font-bold text-white text-xs px-1.5 py-0.5 rounded-sm tracking-wider">Ai</span>
            AI Audit Pro
          </span>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 max-w-3xl mx-auto leading-tight">
          Uncover hidden AI overspend
        </h1>

        <p className="text-xl md:text-2xl text-blue-100 mb-10 max-w-2xl mx-auto">
          Optimize your AI subscriptions, reduce costs, and maximize ROI with detailed analysis.
        </p>

        <Link to="/audit" onClick={() => dispatch(resetAudit())}>
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white border-0 text-lg px-8 py-6 rounded-lg font-semibold shadow-lg transition-transform hover:scale-105">
            Get Started
          </Button>
        </Link>
      </div>
    </div>
  );
}
