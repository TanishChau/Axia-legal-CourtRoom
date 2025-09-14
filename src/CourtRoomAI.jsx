import React, { useState } from "react";
import { Card, CardContent } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import {
  Volume2,
  Search,
  Camera,
  ShieldCheck,
  CalendarDays,
  FileSignature,
  BarChart,
  BrainCog,
  Video,
  Scale,
  Lock,
  Globe,
  LayoutDashboard,
  MessageCircle,
} from 'lucide-react';
import { motion } from 'framer-motion';

const features = {
  transcription: {
    title: 'Real-Time Transcription & Translation',
    description: (
      <>
        <p>AI-powered speech-to-text for accurate courtroom transcripts.</p>
        <p>Multi-language translation for non-native speakers.</p>
        <p>Speaker identification (judge, lawyer, witness).</p>
      </>
    ),
    icon: Volume2,
  },
  transcriber: {
    title: 'Transcriber',
    description: (
      <>
        <p>Manual typing and note-taking for transcribers.</p>
        <p>Save and edit live court proceedings.</p>
        <p>Organize notes with timestamps and speaker tags.</p>
      </>
    ),
    icon: MessageCircle,
  },
  research: {
    title: 'Legal Research & Precedent Analysis',
    description: (
      <>
        <p>Instant case law retrieval based on arguments.</p>
        <p>Statute & regulation lookup with citations.</p>
        <p>Predictive analytics on case outcomes based on historical data.</p>
      </>
    ),
    icon: Search,
  },
  evidence: {
    title: 'Evidence Management & Analysis',
    description: (
      <>
        <p>Document scanning & OCR for digitized evidence.</p>
        <p>Facial/object recognition in video/image evidence.</p>
        <p>Fraud detection in documents (deepfake detection, forgery analysis).</p>
      </>
    ),
    icon: Camera,
  },
  forensics: {
    title: 'Forensic Analysis',
    description: (
      <>
        <p>Audio and video forensics to verify evidence authenticity.</p>
        <p>Digital watermarking and chain-of-custody tracking.</p>
      </>
    ),
    icon: ShieldCheck,
  },
  scheduling: {
    title: 'Scheduling & Milestones',
    description: (
      <>
        <p>Automated hearing scheduling and reminders.</p>
        <p>Milestone tracking with deadline alerts.</p>
      </>
    ),
    icon: CalendarDays,
  },
  judgeAssistance: {
    title: 'Judge Assistance',
    description: (
      <>
        <p>AI-generated summaries of cases.</p>
        <p>Automated drafting of judgments and orders.</p>
      </>
    ),
    icon: FileSignature,
  },
  analytics: {
    title: 'Real-Time Analytics',
    description: (
      <>
        <p>Dashboard with case progress and performance metrics.</p>
        <p>Sentiment analysis of courtroom interactions.</p>
      </>
    ),
    icon: BarChart,
  },
  aiAssistant: {
    title: 'Smart Legal Assistant',
    description: (
      <>
        <p>AI chatbot to assist lawyers and judges with queries.</p>
        <p>Automated legal document review.</p>
      </>
    ),
    icon: BrainCog,
  },
  virtualCourtroom: {
    title: 'Virtual Courtroom',
    description: (
      <>
        <p>Secure video conferencing with courtroom controls.</p>
        <p>Real-time transcription and case document sharing.</p>
      </>
    ),
    icon: Video,
  },
  judicialSupport: {
    title: 'Judicial Decision Support',
    description: (
      <>
        <p>AI-driven suggestions for case rulings.</p>
        <p>Risk and precedent analysis.</p>
      </>
    ),
    icon: Scale,
  },
  security: {
    title: 'Data Privacy & Security',
    description: (
      <>
        <p>End-to-end encryption for all communications and document storage.</p>
        <p>Role-Based Access Control with audit trails.</p>
      </>
    ),
    icon: Lock,
  },
  virtualWalkthrough: {
    title: 'Virtual Crime Scene Walkthrough',
    description: (
      <>
        <p>3D reconstruction of the crime scene with interactive navigation.</p>
        <p>Viewpoints of witnesses and involved parties.</p>
        <p>Tagged evidence locations with contextual notes.</p>
      </>
    ),
    icon: Globe,
  },
};

const coreFeaturesKeys = [
  'transcription',
  'transcriber',
  'research',
  'evidence',
  'forensics',
  'scheduling',
];

const advancedFeaturesKeys = [
  'judgeAssistance',
  'analytics',
  'aiAssistant',
  'virtualCourtroom',
  'judicialSupport',
  'security',
  'virtualWalkthrough',
];

// Homepage mock data
const homepageData = {
  pendingCases: 134,
  hearingsToday: 24,
  judgesOnDuty: ['Hon. Justice Rao', 'Hon. Justice Singh', 'Hon. Justice Mehta'],
  upcomingHearing: {
    caseNo: 'CR-2025-089',
    partyA: 'Mr. Rajesh Kumar',
    partyB: 'State of Maharashtra',
    dateTime: '2025-06-10 10:30 AM',
  },
};

const CourtroomAI = () => {
  const [activeTab, setActiveTab] = useState('homepage');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedGroups, setExpandedGroups] = useState({ core: true, advanced: false });
  const [speechToText, setSpeechToText] = useState('');
  const [translationInput, setTranslationInput] = useState('');
  const [translationOutput, setTranslationOutput] = useState('');
  const [caseDetails, setCaseDetails] = useState('');
  const [transcriberNotes, setTranscriberNotes] = useState('');
  const [transcriberTimestamp, setTranscriberTimestamp] = useState('');

  const speakers = [
    { role: 'Judge', name: 'Hon. Justice Rao' },
    { role: 'Lawyer', name: 'Adv. Sharma' },
    { role: 'Witness', name: 'Mr. Verma' },
  ];

  const toggleGroup = (groupName) => {
    setExpandedGroups((prev) => ({ ...prev, [groupName]: !prev[groupName] }));
  };

  const filterFeatures = (keys) => {
    if (!searchTerm.trim()) return keys;
    return keys.filter((key) => features[key].title.toLowerCase().includes(searchTerm.toLowerCase()));
  };

  const renderTabTrigger = (key) => {
    const FeatureIcon = features[key].icon;
    const isActive = activeTab === key;
    return (
      <button
        key={key}
        onClick={() => setActiveTab(key)}
        className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
          isActive ? 'bg-white bg-opacity-30 text-black font-semibold' : 'hover:bg-white hover:bg-opacity-10'
        }`}
        role="menuitem"
        aria-current={isActive ? 'page' : undefined}
      >
        <FeatureIcon size={18} />
        <span>{features[key].title}</span>
      </button>
    );
  };

  const renderHomepage = () => (
    <div className="max-w-5xl mx-auto p-6 bg-white text-black rounded-lg shadow-lg">
      <h2 className="text-3xl font-bold mb-6 border-b-4 border-blue-700 pb-2 flex items-center gap-3">
        <LayoutDashboard size={32} /> Courtroom Dashboard
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-blue-100 rounded p-4 shadow">
          <h3 className="text-xl font-semibold mb-2">Pending Cases</h3>
          <p className="text-4xl font-extrabold">{homepageData.pendingCases}</p>
        </div>
        <div className="bg-green-100 rounded p-4 shadow">
          <h3 className="text-xl font-semibold mb-2">Hearings Today</h3>
          <p className="text-4xl font-extrabold">{homepageData.hearingsToday}</p>
        </div>
        <div className="bg-yellow-100 rounded p-4 shadow">
          <h3 className="text-xl font-semibold mb-2">Judges On Duty</h3>
          <ul className="list-disc list-inside">
            {homepageData.judgesOnDuty.map((judge) => (
              <li key={judge}>{judge}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="bg-gray-100 p-5 rounded shadow">
        <h3 className="text-2xl font-semibold mb-3">Next Hearing</h3>
        <p><strong>Case No:</strong> {homepageData.upcomingHearing.caseNo}</p>
        <p><strong>Parties:</strong> {homepageData.upcomingHearing.partyA} vs {homepageData.upcomingHearing.partyB}</p>
        <p><strong>Date & Time:</strong> {homepageData.upcomingHearing.dateTime}</p>
      </div>
    </div>
  );

  const renderTranscriptionContent = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white rounded-md p-4 shadow-md">
        <h3 className="font-semibold mb-2 border-b border-gray-300 pb-1">Speech-to-Text</h3>
        <textarea
          className="w-full h-32 p-2 border border-gray-300 rounded resize-none"
          placeholder="Simulated speech-to-text output..."
          value={speechToText}
          onChange={(e) => setSpeechToText(e.target.value)}
        />
      </div>
      <div className="bg-white rounded-md p-4 shadow-md flex flex-col space-y-3">
        <h3 className="font-semibold border-b border-gray-300 pb-1">Translation</h3>
        <textarea
          className="w-full h-20 p-2 border border-gray-300 rounded resize-none"
          placeholder="Enter text to translate..."
          value={translationInput}
          onChange={(e) => setTranslationInput(e.target.value)}
        />
        <textarea
          readOnly
          className="w-full h-20 p-2 border border-gray-300 rounded bg-gray-100 resize-none"
          placeholder="Translated text will appear here..."
          value={translationOutput}
        />
        <Button onClick={() => setTranslationOutput(translationInput.split('').reverse().join(''))}>Translate</Button>
      </div>
      <div className="bg-white rounded-md p-4 shadow-md">
        <h3 className="font-semibold mb-2 border-b border-gray-300 pb-1">Case Details</h3>
        <textarea
          className="w-full h-32 p-2 border border-gray-300 rounded resize-none"
          placeholder="Type case details in real-time..."
          value={caseDetails}
          onChange={(e) => setCaseDetails(e.target.value)}
        />
      </div>
      <div className="bg-white rounded-md p-4 shadow-md">
        <h3 className="font-semibold mb-2 border-b border-gray-300 pb-1">Speaker Identification</h3>
        <ul className="list-disc list-inside space-y-1 text-black">
          {speakers.map(({ role, name }) => (
            <li key={role}><strong>{role}:</strong> {name}</li>
          ))}
        </ul>
      </div>
    </div>
  );

  const renderTranscriberContent = () => (
    <div className="bg-white rounded-md p-6 shadow-md max-w-4xl mx-auto">
      <h3 className="text-xl font-semibold mb-4 border-b border-gray-300 pb-2">Transcriber Manual Notes</h3>
      <div className="mb-4 flex items-center space-x-4">
        <label htmlFor="timestamp" className="font-medium text-gray-700">Timestamp:</label>
        <input
          id="timestamp"
          type="time"
          value={transcriberTimestamp}
          onChange={(e) => setTranscriberTimestamp(e.target.value)}
          className="border border-gray-300 rounded px-2 py-1"
        />
      </div>
      <textarea
        className="w-full h-48 p-3 border border-gray-300 rounded resize-none"
        placeholder="Type notes or transcriptions here..."
        value={transcriberNotes}
        onChange={(e) => setTranscriberNotes(e.target.value)}
      />
      <Button className="mt-4" onClick={() => alert('Notes saved (mock)')}>Save Notes</Button>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-red-600 via-blue-700 to-black text-white">
      <aside className="w-64 bg-black bg-opacity-80 p-4 flex flex-col">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-extrabold">AxiaLegal</h1>
          <h2 className="text-xl font-semibold">Courtroom</h2>
        </div>

        {/* Homepage tab button */}
        <button
          onClick={() => setActiveTab('homepage')}
          className={`flex items-center space-x-2 px-3 py-2 rounded-md mb-4 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            activeTab === 'homepage' ? 'bg-white bg-opacity-30 text-black font-semibold' : 'hover:bg-white hover:bg-opacity-10'
          }`}
          aria-current={activeTab === 'homepage' ? 'page' : undefined}
        >
          <LayoutDashboard size={18} />
          <span>Homepage</span>
        </button>

        <Input
          type="search"
          placeholder="Search Features..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="mb-4 text-black"
        />

        <section className="mb-6">
          <button
            onClick={() => toggleGroup('core')}
            className="w-full px-3 py-2 bg-blue-800 text-white rounded font-semibold mb-2"
          >
            Core Features {expandedGroups.core ? '▲' : '▼'}
          </button>
          {expandedGroups.core && filterFeatures(coreFeaturesKeys).map(renderTabTrigger)}
        </section>

        <section className="mb-6">
          <button
            onClick={() => toggleGroup('advanced')}
            className="w-full px-3 py-2 bg-blue-800 text-white rounded font-semibold mb-2"
          >
            Advanced Features {expandedGroups.advanced ? '▲' : '▼'}
          </button>
          {expandedGroups.advanced && filterFeatures(advancedFeaturesKeys).map(renderTabTrigger)}
        </section>

        <footer className="mt-auto text-center text-sm text-gray-400">© 2025 Indian Judiciary Department</footer>
      </aside>

      <main className="flex-1 p-8 overflow-auto">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="bg-white text-black rounded-lg shadow-lg max-w-5xl mx-auto">
            <CardContent>
              {activeTab === 'homepage' && renderHomepage()}

              {activeTab === 'transcription' && (
                <>
                  <h2 className="text-2xl font-serif mb-6 border-b-2 border-blue-800 pb-2">
                    {features.transcription.title}
                  </h2>
                  {renderTranscriptionContent()}
                </>
              )}

              {activeTab === 'transcriber' && (
                <>
                  <h2 className="text-2xl font-serif mb-6 border-b-2 border-blue-800 pb-2">
                    {features.transcriber.title}
                  </h2>
                  {renderTranscriberContent()}
                </>
              )}

              {activeTab !== 'homepage' &&
                activeTab !== 'transcription' &&
                activeTab !== 'transcriber' && (
                  <>
                    <h2 className="text-2xl font-serif mb-6 border-b-2 border-blue-800 pb-2">
                      {features[activeTab]?.title || 'Feature'}
                    </h2>
                    <div className="prose max-w-none text-black">
                      {features[activeTab]?.description}
                    </div>
                  </>
                )}
            </CardContent>
          </Card>
        </motion.div>
      </main>
    </div>
  );
};

export default CourtroomAI;
