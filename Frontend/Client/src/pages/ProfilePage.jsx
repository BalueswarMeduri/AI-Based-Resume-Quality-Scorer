import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import toast from 'react-hot-toast';

const ProfilePage = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    const fetchHistory = async () => {
      if (!user.id) return;
      try {
        const response = await axios.get(`http://localhost:5000/api/results/user/${user.id}`);
        setHistory(response.data);
      } catch (err) {
        toast.error("Failed to load analysis history.");
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, [user.id]);

  const chartData = history.map((item, index) => ({
    name: `Scan ${index + 1}`,
    score: item.score,
    date: new Date(item.createdAt || Date.now()).toLocaleDateString()
  }));

  if (loading) return <div className="min-h-screen bg-primary flex items-center justify-center"><div className="animate-spin h-10 w-10 border-t-2 border-white rounded-full"></div></div>;

  return (
    <div className="py-[100px] px-[5%] max-w-[1200px] mx-auto min-h-screen bg-primary text-white">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-10"
      >
        {/* Profile Card */}
        <div className="lg:col-span-1 border border-border bg-black/50 backdrop-blur-xl p-8 rounded-3xl self-start">
          <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center text-black font-bold text-3xl mb-6">
            {user.name?.[0]}
          </div>
          <h2 className="text-2xl font-bold mb-1">{user.name}</h2>
          <p className="text-muted text-sm mb-6">{user.email}</p>
          
          <div className="space-y-4 pt-6 border-t border-white/5">
            <div className="flex justify-between items-center">
              <span className="text-muted text-sm font-medium">Total Scans</span>
              <span className="text-white font-bold">{history.length}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted text-sm font-medium">Avg Score</span>
              <span className="text-white font-bold">
                {history.length ? Math.round(history.reduce((a, b) => a + b.score, 0) / history.length) : 0}%
              </span>
            </div>
          </div>
        </div>

        {/* Chart & History Section */}
        <div className="lg:col-span-2 space-y-10">
          <div className="border border-border bg-black/50 backdrop-blur-xl p-8 rounded-3xl h-[400px]">
            <h3 className="text-xl font-bold mb-8">Score Progression</h3>
            <div className="w-full h-full pb-10">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                  <XAxis dataKey="name" stroke="#555" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#555" fontSize={12} tickLine={false} axisLine={false} domain={[0, 100]} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#000', border: '1px solid #222', borderRadius: '12px', fontSize: '12px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="score" 
                    stroke="#fff" 
                    strokeWidth={3} 
                    dot={{ r: 6, fill: '#000', stroke: '#fff', strokeWidth: 2 }}
                    activeDot={{ r: 8, fill: '#fff' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold px-2">Recent Scans</h3>
            <div className="grid gap-4">
              {history.slice().reverse().map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-6 bg-secondary border border-border rounded-2xl hover:border-white/20 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center font-mono text-xs">
                      #{history.length - idx}
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">Full Resume Scan</h4>
                      <p className="text-xs text-muted">{new Date(item.createdAt || Date.now()).toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold">{item.score}%</div>
                    <div className="text-[10px] text-muted tracking-widest uppercase">ATS Grade</div>
                  </div>
                </div>
              ))}
              {history.length === 0 && <p className="text-center text-muted py-10">No scan history available yet.</p>}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProfilePage;
