import { useState } from 'react';

const steps = [
  { title: 'Evidence Ingested', detail: 'Bank statement, GST return, ID proof', time: '12ms' },
  { title: 'SLM Extraction', detail: 'Revenue ₹18.2L · Vintage 3.4 years', time: '31ms' },
  { title: 'Policy Validation', detail: 'Rule 14 PASS · Rule 22 PASS', time: '18ms' },
  { title: 'Risk Scoring', detail: 'Confidence 0.94', time: '7ms' },
  { title: 'Decision Routed', detail: 'APPROVED · Audit ID GS-20481', time: '4ms' },
]

export default function App() {
  const [active, setActive] = useState(-1)
  const [running, setRunning] = useState(false)

  const replay = () => {
    setRunning(true)
    setActive(-1)

    steps.forEach((_, index) => {
      setTimeout(() => setActive(index), (index + 1) * 800)
    })

    setTimeout(() => setRunning(false), steps.length * 800 + 200)
  }

  return (
    <div className="min-h-screen bg-[#0B1020] text-white">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-14">
          <p className="text-blue-400 font-semibold tracking-wide uppercase mb-3">
            BPOptima GroundSet
          </p>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
            Sovereign Decision Infrastructure
          </h1>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            A transparent replay of how a regulated enterprise decision moves
            from evidence ingestion to deterministic policy enforcement with a
            complete audit trail.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold">Live Workflow</h2>
              <span className="bg-blue-500/20 text-blue-300 text-sm px-3 py-1 rounded-full">
                MSME Credit Review
              </span>
            </div>

            <div className="space-y-4 text-gray-300">
              <div className="flex justify-between">
                <span>Applicant</span>
                <span className="font-medium text-white">Ravi Traders</span>
              </div>
              <div className="flex justify-between">
                <span>Requested Amount</span>
                <span className="font-medium text-white">₹4,50,000</span>
              </div>
              <div className="flex justify-between">
                <span>Evidence</span>
                <span className="font-medium text-white">3 docs + 2 photos</span>
              </div>
              <div className="flex justify-between">
                <span>Policy Version</span>
                <span className="font-medium text-white">v2.14</span>
              </div>
            </div>

            <button
              onClick={replay}
              disabled={running}
              className="mt-8 w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 transition rounded-xl py-4 font-semibold text-lg"
            >
              {running ? 'Running Decision Replay...' : 'Run Decision Replay'}
            </button>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold">Execution Trace</h2>
              <span className="bg-green-500/20 text-green-300 text-sm px-3 py-1 rounded-full">
                Live
              </span>
            </div>

            <div className="w-full bg-white/10 rounded-full h-2 mb-6">
              <div
                className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${((active + 1) / steps.length) * 100}%` }}
              />
            </div>

            <div className="space-y-4">
              {steps.map((step, index) => {
                const done = index <= active

                return (
                  <div
                    key={index}
                    className={
                      `transition-all duration-500 rounded-xl p-4 border ${
                        done
                          ? 'bg-green-500/10 border-green-500/30'
                          : 'bg-white/5 border-white/10 opacity-60'
                      }`
                    }
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <div
                          className={
                            `w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                              done
                                ? 'bg-green-500 text-black'
                                : 'bg-gray-700 text-gray-300'
                            }`
                          }
                        >
                          {done ? '✓' : index + 1}
                        </div>

                        <div>
                          <p className="font-semibold text-white">{step.title}</p>
                          <p className="text-sm text-gray-300 mt-1">{step.detail}</p>
                        </div>
                      </div>

                      <span className="text-sm text-gray-400">{step.time}</span>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Total Latency</p>
                <p className="text-2xl font-bold text-white">72ms</p>
              </div>

              <div className="text-right">
                <p className="text-sm text-gray-400">Outcome</p>
                <p className="text-2xl font-bold text-green-400">APPROVED</p>
              </div>
            </div>
          </div>
        </div>

        {/* Policy Explainability */}
        <div className="mt-8 bg-white/5 border border-white/10 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold">Policy Explainability</h2>
            <span className="bg-green-500/20 text-green-300 text-sm px-3 py-1 rounded-full">
              Deterministic
            </span>
          </div>

          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-400 border-b border-white/10">
                <th className="pb-3">Rule</th>
                <th className="pb-3 text-right">Result</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              <tr>
                <td className="py-4">Business vintage ≥ 2 years</td>
                <td className="py-4 text-right">
                  <span className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-sm font-bold">PASS</span>
                </td>
              </tr>
              <tr>
                <td className="py-4">Monthly revenue ≥ ₹5L</td>
                <td className="py-4 text-right">
                  <span className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-sm font-bold">PASS</span>
                </td>
              </tr>
              <tr>
                <td className="py-4">GST filing consistency</td>
                <td className="py-4 text-right">
                  <span className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-sm font-bold">PASS</span>
                </td>
              </tr>
              <tr>
                <td className="py-4">Fraud signal threshold</td>
                <td className="py-4 text-right">
                  <span className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-sm font-bold">PASS</span>
                </td>
              </tr>
            </tbody>
          </table>

          <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
            <span className="text-gray-300 font-semibold">Final routing</span>
            <span className="bg-green-500 text-black px-4 py-2 rounded-full font-bold">APPROVED</span>
          </div>
        </div>

        {/* Counterfactual Check */}
        <div className="mt-8 bg-white/5 border border-white/10 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold">Counterfactual Check</h2>
            <span className="bg-blue-500/20 text-blue-300 text-sm px-3 py-1 rounded-full">
              What-if
            </span>
          </div>

          <div className="bg-white/5 rounded-xl p-4 border border-white/10 mb-6">
            <p className="text-gray-300">If <span className="text-white font-bold">GST filing consistency = FAIL</span></p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
              <div>
                <p className="font-semibold text-white">Current outcome</p>
                <p className="text-sm text-gray-400">72ms latency</p>
              </div>
              <span className="bg-green-500 text-black px-3 py-1 rounded-full font-bold text-sm">APPROVED</span>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
              <div>
                <p className="font-semibold text-white">Simulated outcome</p>
                <p className="text-sm text-gray-400">88ms latency</p>
              </div>
              <span className="bg-yellow-500 text-black px-3 py-1 rounded-full font-bold text-sm">MANUAL REVIEW</span>
            </div>
          </div>

          <div className="mt-6 p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
            <p className="text-sm text-blue-200">
              <span className="font-bold text-white">Reason:</span> Deterministic Rule 22 would trigger escalation because GST filing consistency failed validation.
            </p>
          </div>
        </div>

        <div className="mt-12 bg-blue-500/10 border border-blue-500/20 rounded-2xl p-6">
          <p className="text-blue-200 text-lg leading-relaxed">
            <span className="font-semibold text-white">Why this matters:</span> The interface does not ask the visitor to trust a marketing claim. It exposes the exact sequence of evidence extraction, deterministic policy validation, and decision routing that produced the outcome.
          </p>
        </div>
      </div>
    </div>
  )
}