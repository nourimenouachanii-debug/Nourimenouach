import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from 'recharts';

const data = [
  { name: 'EU', score: 85 },
  { name: 'AP', score: 60 },
  { name: 'NA', score: 75 },
  { name: 'LA', score: 55 },
  { name: 'AF', score: 40 },
];

const trendData = [
  { month: 'JAN', violations: 45 },
  { month: 'FEB', violations: 30 },
  { month: 'MAR', violations: 50 },
  { month: 'APR', violations: 20 },
  { month: 'MAY', violations: 35 },
  { month: 'JUN', violations: 15 },
];

interface VizProps { isAdminMode: boolean }

export default function Visualizations({ isAdminMode }: VizProps) {
  const chartProps = isAdminMode ? { stroke: '#00C6FF', tick: {fill: '#A0AEC0'} } : { stroke: '#002741', tick: {fill: '#002741'} };

  return (
    <div className="grid grid-cols-2 gap-6">
        <div className={`p-6 ${isAdminMode ? 'glass-card admin-glow' : 'klm-card'}`}>
            <h4 className={`text-lg font-bold mb-6 ${isAdminMode ? 'bebas text-white/50' : 'text-[var(--klm-dark)]'}`}>Global Compliance</h4>
            <ResponsiveContainer width="100%" height={250}>
                <BarChart data={data}>
                    <XAxis dataKey="name" {...chartProps} />
                    <YAxis {...chartProps} />
                    <Tooltip contentStyle={{ backgroundColor: isAdminMode ? '#070E14' : '#fff' }} />
                    <Bar dataKey="score" fill={isAdminMode ? '#00C6FF' : '#00A1DE'} />
                </BarChart>
            </ResponsiveContainer>
        </div>
        <div className={`p-6 ${isAdminMode ? 'glass-card admin-glow' : 'klm-card'}`}>
            <h4 className={`text-lg font-bold mb-6 ${isAdminMode ? 'bebas text-white/50' : 'text-[var(--klm-dark)]'}`}>Violation Trend</h4>
            <ResponsiveContainer width="100%" height={250}>
                <LineChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke={isAdminMode ? '#ffffff10' : '#E2E8F0'} />
                    <XAxis dataKey="month" {...chartProps} />
                    <YAxis {...chartProps} />
                    <Tooltip contentStyle={{ backgroundColor: isAdminMode ? '#070E14' : '#fff' }} />
                    <Line type="monotone" dataKey="violations" stroke={isAdminMode ? '#00C6FF' : '#00A1DE'} strokeWidth={3} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    </div>
  );
}
