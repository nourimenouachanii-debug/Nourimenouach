import { useState } from 'react';
import { GoogleGenAI } from "@google/genai";

interface TabProps {
  title: string;
  query: string;
}

const tabs: TabProps[] = [
  { title: "Trend Analysis", query: "Analyze top 3 brand violations and give recommendations." },
  { title: "Agency Coaching", query: "Suggest coaching actions for underperforming agencies." },
  { title: "Creative Harvest", query: "Extract 2-3 transferable creative ideas." },
  { title: "Flexibility Signals", query: "Identify pattern where agencies struggle with constraints." },
];

export default function StrategicInsightsPanel() {
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [insight, setInsight] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchInsight = async () => {
    setLoading(true);
    setInsight('');
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
        const response = await ai.models.generateContent({
            model: "gemini-2.0-flash",
            contents: `Act as a Brand Strategy Consultant for KLM. Context: Campaign audit logs. ${activeTab.query}`,
        });
        setInsight(response.text || 'No response.');
    } catch (error) {
        setInsight('Error fetching insight. Please try again.');
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="glass-card admin-glow flex flex-col overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
        <h3 className="bebas text-lg tracking-wider">Strategic Insights <span className="text-white/30 font-light">/ Global Audit</span></h3>
        <button onClick={fetchInsight} className="text-[10px] border border-[#00C6FF]/30 px-3 py-1 rounded text-[#00C6FF] hover:bg-[#00C6FF]/10 transition-colors uppercase">Regenerate</button>
      </div>

      <div className="flex px-6 bg-black/20">
        {tabs.map((tab) => (
          <button
            key={tab.title}
            onClick={() => setActiveTab(tab)}
            className={`py-3 px-4 text-xs font-semibold uppercase tracking-tighter ${activeTab.title === tab.title ? 'active-tab cyan-text' : 'text-white/40'}`}
          >
            {tab.title}
          </button>
        ))}
      </div>
      
      <div className="p-6 overflow-auto">
        {loading ? 'Analyzing...' : insight || 'Select a tab to generate insights.'}
      </div>
    </div>
  );
}
