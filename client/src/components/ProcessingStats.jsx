import React from 'react';

const StatCard = ({ label, value, accent }) => (
  <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/10">
    <p className="text-white/70 text-sm mb-1">{label}</p>
    <p className={`text-3xl font-bold ${accent}`}>{value}</p>
  </div>
);

const ProcessingStats = ({ stats }) => {
  return (
    <div className="space-y-6">
      <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/10 shadow-lg">
        <h3 className="text-white text-xl font-semibold mb-4">Processing Insights</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <StatCard label="Total Images" value={stats.total} accent="text-white" />
          <StatCard
            label="Background Removals"
            value={stats.background}
            accent="text-indigo-200"
          />
          <StatCard label="Face Crops" value={stats.face} accent="text-blue-200" />
          <StatCard
            label="Success Rate"
            value={`${stats.successRate}%`}
            accent="text-green-200"
          />
        </div>
      </div>
      <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/10 shadow-lg">
        <h4 className="text-white text-lg font-semibold mb-2">Latest Activity</h4>
        {stats.lastProcessed ? (
          <div className="text-white/80">
            <p className="text-sm">Last processed</p>
            <p className="text-xl font-semibold">
              {stats.lastProcessed.toLocaleDateString()} at{' '}
              {stats.lastProcessed.toLocaleTimeString()}
            </p>
            <p className="text-white/60 mt-1">Mode: {stats.lastProcessedType}</p>
          </div>
        ) : (
          <p className="text-white/60">No images processed yet.</p>
        )}
      </div>
    </div>
  );
};

export default ProcessingStats;


