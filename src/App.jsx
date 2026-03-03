import React, { useState } from 'react';
import { Rocket, Brain, CheckCircle, Clock, BookOpen, Youtube, FileText, ExternalLink, Sparkles, Target, TrendingUp } from 'lucide-react';

// ==================== DATABASE (In-Memory) ====================
const ROLES = [
  { id: 1, name: 'Full Stack Web Developer', category: 'software' },
  { id: 2, name: 'Data Scientist', category: 'data' },
  { id: 3, name: 'DevOps Engineer', category: 'infrastructure' },
  { id: 4, name: 'Mobile App Developer', category: 'software' },
  { id: 5, name: 'AI/ML Engineer', category: 'ai' }
];

const SKILLS = [
  { id: 1, name: 'HTML', category: 'frontend', difficulty: 'beginner', hours: 30, desc: 'Markup language for web pages' },
  { id: 2, name: 'CSS', category: 'frontend', difficulty: 'beginner', hours: 40, desc: 'Styling and layouts' },
  { id: 3, name: 'JavaScript', category: 'frontend', difficulty: 'beginner', hours: 80, desc: 'Programming language for web' },
  { id: 4, name: 'React', category: 'frontend', difficulty: 'intermediate', hours: 60, desc: 'UI library for building interfaces' },
  { id: 5, name: 'Node.js', category: 'backend', difficulty: 'intermediate', hours: 70, desc: 'JavaScript runtime for servers' },
  { id: 6, name: 'Express', category: 'backend', difficulty: 'intermediate', hours: 40, desc: 'Web framework for Node.js' },
  { id: 7, name: 'MongoDB', category: 'database', difficulty: 'intermediate', hours: 50, desc: 'NoSQL database' },
  { id: 8, name: 'PostgreSQL', category: 'database', difficulty: 'intermediate', hours: 60, desc: 'Relational database' },
  { id: 9, name: 'Git', category: 'tools', difficulty: 'beginner', hours: 20, desc: 'Version control system' },
  { id: 10, name: 'Docker', category: 'devops', difficulty: 'intermediate', hours: 50, desc: 'Containerization platform' },
  { id: 11, name: 'Python', category: 'backend', difficulty: 'beginner', hours: 70, desc: 'General-purpose programming language' },
  { id: 12, name: 'Django', category: 'backend', difficulty: 'intermediate', hours: 60, desc: 'Python web framework' },
  { id: 13, name: 'FastAPI', category: 'backend', difficulty: 'intermediate', hours: 40, desc: 'Modern Python API framework' },
  { id: 14, name: 'Pandas', category: 'data', difficulty: 'intermediate', hours: 50, desc: 'Data manipulation library' },
  { id: 15, name: 'NumPy', category: 'data', difficulty: 'intermediate', hours: 40, desc: 'Numerical computing library' },
  { id: 16, name: 'Machine Learning', category: 'ai', difficulty: 'advanced', hours: 120, desc: 'ML algorithms and models' },
  { id: 17, name: 'TensorFlow', category: 'ai', difficulty: 'advanced', hours: 100, desc: 'ML framework' },
  { id: 18, name: 'Kubernetes', category: 'devops', difficulty: 'advanced', hours: 80, desc: 'Container orchestration' },
  { id: 19, name: 'AWS', category: 'cloud', difficulty: 'intermediate', hours: 70, desc: 'Cloud computing platform' },
  { id: 20, name: 'REST APIs', category: 'backend', difficulty: 'intermediate', hours: 30, desc: 'API design principles' },
  { id: 21, name: 'GraphQL', category: 'backend', difficulty: 'intermediate', hours: 40, desc: 'Query language for APIs' },
  { id: 22, name: 'TypeScript', category: 'frontend', difficulty: 'intermediate', hours: 50, desc: 'Typed JavaScript' },
  { id: 23, name: 'Vue.js', category: 'frontend', difficulty: 'intermediate', hours: 55, desc: 'Progressive JavaScript framework' },
  { id: 24, name: 'React Native', category: 'mobile', difficulty: 'intermediate', hours: 70, desc: 'Mobile app framework' },
  { id: 25, name: 'Flutter', category: 'mobile', difficulty: 'intermediate', hours: 80, desc: 'Cross-platform mobile framework' }
];

const ROLE_SKILLS = {
  1: [1, 2, 3, 4, 5, 6, 7, 9, 20],
  2: [11, 14, 15, 16, 17, 9, 8],
  3: [9, 10, 18, 19, 11, 5],
  4: [3, 24, 25, 9, 20],
  5: [11, 14, 15, 16, 17, 13, 10]
};

const DEPENDENCIES = {
  2: [1],
  3: [],
  4: [1, 2, 3],
  5: [3],
  6: [5],
  7: [],
  8: [],
  9: [],
  10: [],
  11: [],
  12: [11],
  13: [11],
  14: [11],
  15: [11],
  16: [11, 14, 15],
  17: [16],
  18: [10],
  19: [],
  20: [5],
  21: [5],
  22: [3],
  23: [3],
  24: [4],
  25: []
};

const RESOURCES = {
  1: [
    { title: 'MDN HTML Guide', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML', type: 'docs', rating: 4.9 },
    { title: 'HTML Crash Course', url: 'https://youtube.com', type: 'video', rating: 4.7 }
  ],
  3: [
    { title: 'JavaScript.info', url: 'https://javascript.info', type: 'docs', rating: 4.9 },
    { title: 'You Don\'t Know JS', url: 'https://github.com/getify/You-Dont-Know-JS', type: 'book', rating: 4.8 }
  ],
  4: [
    { title: 'React Official Docs', url: 'https://react.dev', type: 'docs', rating: 4.9 },
    { title: 'React Complete Guide', url: 'https://udemy.com', type: 'course', rating: 4.7 }
  ],
  11: [
    { title: 'Python.org Tutorial', url: 'https://python.org', type: 'docs', rating: 4.8 },
    { title: 'Automate Boring Stuff', url: 'https://automatetheboringstuff.com', type: 'book', rating: 4.9 }
  ],
  16: [
    { title: 'Andrew Ng ML Course', url: 'https://coursera.org', type: 'course', rating: 4.9 },
    { title: 'Hands-On ML Book', url: 'https://oreilly.com', type: 'book', rating: 4.8 }
  ]
};

// ==================== AI ENGINE ====================
class AIEngine {
  static identifyGaps(currentSkills, requiredSkillIds) {
    const currentIds = new Set(currentSkills.map(s => s.id));
    const missing = SKILLS.filter(skill => 
      requiredSkillIds.includes(skill.id) && !currentIds.has(skill.id)
    );
    return missing;
  }

  static orderSkills(skills) {
    const skillIds = new Set(skills.map(s => s.id));
    const inDegree = {};
    const adjList = {};

    skills.forEach(s => {
      inDegree[s.id] = 0;
      adjList[s.id] = [];
    });

    skills.forEach(skill => {
      const deps = DEPENDENCIES[skill.id] || [];
      deps.forEach(depId => {
        if (skillIds.has(depId)) {
          inDegree[skill.id]++;
          if (!adjList[depId]) adjList[depId] = [];
          adjList[depId].push(skill.id);
        }
      });
    });

    const queue = [];
    Object.keys(inDegree).forEach(id => {
      if (inDegree[id] === 0) queue.push(parseInt(id));
    });

    const ordered = [];
    while (queue.length > 0) {
      queue.sort((a, b) => {
        const diffA = SKILLS.find(s => s.id === a).difficulty;
        const diffB = SKILLS.find(s => s.id === b).difficulty;
        const rank = { beginner: 1, intermediate: 2, advanced: 3 };
        return rank[diffA] - rank[diffB];
      });

      const current = queue.shift();
      const skill = SKILLS.find(s => s.id === current);
      ordered.push(skill);

      (adjList[current] || []).forEach(nextId => {
        inDegree[nextId]--;
        if (inDegree[nextId] === 0) queue.push(nextId);
      });
    }

    const remaining = skills.filter(s => !ordered.find(o => o.id === s.id));
    return [...ordered, ...remaining];
  }

  static estimateTime(skills) {
    const totalHours = skills.reduce((sum, s) => sum + (s.hours || 60), 0);
    const weeks = Math.ceil(totalHours / 10);
    const months = Math.ceil(weeks / 4);
    
    if (months < 1) return `${weeks} weeks`;
    if (months < 12) return `${months} months`;
    return `${(months / 12).toFixed(1)} years`;
  }

  static generateExplanation(skillName, role) {
    const explanations = {
      'HTML': {
        importance: 'HTML is the foundation of all web development. Without HTML, there would be no web pages. It structures content and is essential for any web-based role.',
        tips: [
          'Start with semantic HTML tags - they improve accessibility and SEO',
          'Build 5 simple web pages before moving to CSS',
          'Learn form elements thoroughly - they\'re used everywhere',
          'Practice with real-world layouts from popular websites'
        ],
        apps: [
          'Creating the structure of every website you visit',
          'Building forms for user input and data collection',
          'Organizing content for search engines and screen readers'
        ]
      },
      'JavaScript': {
        importance: 'JavaScript is the programming language of the web. It makes websites interactive and is used in 98% of all websites. Essential for frontend and backend development.',
        tips: [
          'Master fundamentals before frameworks - understand closures, promises, async/await',
          'Build 10 small projects: calculator, todo list, weather app, etc.',
          'Learn ES6+ features - they\'re industry standard now',
          'Practice debugging with browser DevTools daily'
        ],
        apps: [
          'Adding interactivity to web pages (buttons, forms, animations)',
          'Fetching data from servers and updating UI dynamically',
          'Building entire backend servers with Node.js'
        ]
      },
      'React': {
        importance: 'React is the most popular frontend library, used by Facebook, Netflix, Airbnb. It makes building complex UIs manageable and is highly demanded by employers.',
        tips: [
          'Understand JavaScript well before starting React',
          'Learn hooks (useState, useEffect) from day one',
          'Build 3-5 projects of increasing complexity',
          'Read React docs - they\'re excellent and beginner-friendly'
        ],
        apps: [
          'Building single-page applications with smooth navigation',
          'Creating reusable UI components for large applications',
          'Managing complex application state efficiently'
        ]
      },
      'Python': {
        importance: 'Python is versatile and beginner-friendly, used in web dev, data science, AI, automation. Its simple syntax lets you focus on problem-solving.',
        tips: [
          'Code every day for at least 30 minutes',
          'Solve problems on LeetCode/HackerRank',
          'Build automation scripts for daily tasks',
          'Learn libraries relevant to your goal (Django, Pandas, etc.)'
        ],
        apps: [
          'Automating repetitive tasks and data processing',
          'Building web applications with Django/Flask',
          'Data analysis and machine learning models'
        ]
      },
      'Git': {
        importance: 'Git is mandatory in professional development. It tracks code changes, enables team collaboration, and is checked by every employer.',
        tips: [
          'Practice basic commands daily: add, commit, push, pull',
          'Create a GitHub profile and push projects there',
          'Learn branching and merging through experimentation',
          'Don\'t fear mistakes - Git can undo almost anything'
        ],
        apps: [
          'Tracking code changes and project history',
          'Collaborating with teams on the same codebase',
          'Deploying code to production servers'
        ]
      }
    };

    return explanations[skillName] || {
      importance: `${skillName} is valuable for ${role} roles and will enhance your technical capabilities.`,
      tips: [
        'Start with official documentation',
        'Build hands-on projects',
        'Join online communities',
        'Practice consistently'
      ],
      apps: [
        'Used in production applications',
        'Essential for modern development',
        'Valued by employers'
      ]
    };
  }
}

// ==================== COMPONENTS ====================
const SkillBadge = ({ skill, selected, onClick }) => (
  <button
    onClick={() => onClick(skill)}
    className={`px-4 py-2 rounded-lg border-2 transition-all ${
      selected
        ? 'bg-blue-500 border-blue-500 text-white'
        : 'bg-white border-gray-300 hover:border-blue-400'
    }`}
  >
    <div className="font-semibold">{skill.name}</div>
    <div className="text-xs opacity-75">{skill.difficulty}</div>
  </button>
);

const SkillCard = ({ skill, index, total, onExplain }) => {
  const resources = RESOURCES[skill.id] || [];
  const difficultyColors = {
    beginner: 'bg-green-100 text-green-800',
    intermediate: 'bg-yellow-100 text-yellow-800',
    advanced: 'bg-red-100 text-red-800'
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-4 border-l-4 border-blue-500">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
            {index + 1}
          </div>
          <div>
            <h3 className="text-xl font-bold">{skill.name}</h3>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${difficultyColors[skill.difficulty]}`}>
              {skill.difficulty}
            </span>
          </div>
        </div>
        <button
          onClick={() => onExplain(skill)}
          className="flex items-center gap-2 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
        >
          <Sparkles size={16} />
          Why Learn This?
        </button>
      </div>

      <p className="text-gray-600 mb-4">{skill.desc}</p>

      <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
        <div className="flex items-center gap-1">
          <Clock size={16} />
          <span>{skill.hours} hours</span>
        </div>
        <div className="flex items-center gap-1">
          <BookOpen size={16} />
          <span>{skill.category}</span>
        </div>
      </div>

      {resources.length > 0 && (
        <div className="border-t pt-4">
          <h4 className="font-semibold mb-2 flex items-center gap-2">
            <Target size={16} />
            Recommended Resources
          </h4>
          <div className="space-y-2">
            {resources.map((res, i) => (
              <a
                key={i}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-2">
                  {res.type === 'video' ? <Youtube size={16} /> : res.type === 'course' ? <BookOpen size={16} /> : <FileText size={16} />}
                  <span className="font-medium">{res.title}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-yellow-500">★ {res.rating}</span>
                  <ExternalLink size={14} />
                </div>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const ExplanationModal = ({ skill, role, onClose }) => {
  if (!skill) return null;
  
  const explanation = AIEngine.generateExplanation(skill.name, role);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Brain className="text-purple-500" />
            Why Learn {skill.name}?
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl">×</button>
        </div>

        <div className="space-y-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-2">Importance</h3>
            <p className="text-gray-700">{explanation.importance}</p>
          </div>

          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="font-semibold text-green-900 mb-3">Learning Tips</h3>
            <ul className="space-y-2">
              {explanation.tips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-purple-50 p-4 rounded-lg">
            <h3 className="font-semibold text-purple-900 mb-3">Real-World Applications</h3>
            <ul className="space-y-2">
              {explanation.apps.map((app, i) => (
                <li key={i} className="flex items-start gap-2">
                  <TrendingUp size={20} className="text-purple-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{app}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==================== MAIN APP ====================
export default function App() {
  const [selectedRole, setSelectedRole] = useState(null);
  const [currentSkills, setCurrentSkills] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [learningPath, setLearningPath] = useState(null);
  const [explanationSkill, setExplanationSkill] = useState(null);

  const toggleSkill = (skill) => {
    setCurrentSkills(prev =>
      prev.find(s => s.id === skill.id)
        ? prev.filter(s => s.id !== skill.id)
        : [...prev, skill]
    );
  };

  const generatePath = () => {
    if (!selectedRole || currentSkills.length === 0) {
      alert('Please select a role and at least one current skill');
      return;
    }

    const requiredSkillIds = ROLE_SKILLS[selectedRole.id];
    const missingSkills = AIEngine.identifyGaps(currentSkills, requiredSkillIds);
    const orderedSkills = AIEngine.orderSkills(missingSkills);
    const totalTime = AIEngine.estimateTime(orderedSkills);

    setLearningPath({
      role: selectedRole.name,
      currentSkills: currentSkills.map(s => s.name),
      missingSkills: orderedSkills,
      totalTime
    });
  };

  const filteredSkills = SKILLS.filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-6xl mx-auto p-6">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Rocket size={48} className="text-blue-500" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              AI Learning Path Generator
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            Discover your personalized roadmap to your dream career
          </p>
        </div>

        {!learningPath ? (
          <div className="space-y-8">
            {/* Role Selection */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Target className="text-blue-500" />
                Select Your Target Role
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {ROLES.map(role => (
                  <button
                    key={role.id}
                    onClick={() => setSelectedRole(role)}
                    className={`p-4 rounded-lg border-2 transition-all text-left ${
                      selectedRole?.id === role.id
                        ? 'bg-blue-500 border-blue-500 text-white'
                        : 'bg-white border-gray-300 hover:border-blue-400'
                    }`}
                  >
                    <div className="font-semibold text-lg">{role.name}</div>
                    <div className="text-sm opacity-75">{role.category}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Skill Selection */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Brain className="text-purple-500" />
                Your Current Skills
              </h2>
              
              <input
                type="text"
                placeholder="Search skills..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full p-3 border-2 border-gray-300 rounded-lg mb-4 focus:border-blue-500 outline-none"
              />

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mb-4">
                {filteredSkills.slice(0, 20).map(skill => (
                  <SkillBadge
                    key={skill.id}
                    skill={skill}
                    selected={currentSkills.find(s => s.id === skill.id)}
                    onClick={toggleSkill}
                  />
                ))}
              </div>

              <div className="text-sm text-gray-600">
                Selected: <strong>{currentSkills.length}</strong> skills
              </div>
            </div>

            {/* Generate Button */}
            <button
              onClick={generatePath}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-4 rounded-xl text-xl font-bold hover:from-blue-600 hover:to-purple-600 transition-all shadow-lg"
            >
              Generate My Learning Path 🚀
            </button>
          </div>
        ) : (
          <div>
            {/* Results Header */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-3xl font-bold">Your Learning Roadmap</h2>
                <button
                  onClick={() => setLearningPath(null)}
                  className="px-6 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Start Over
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="text-sm text-blue-600 font-semibold">Target Role</div>
                  <div className="text-xl font-bold">{learningPath.role}</div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="text-sm text-green-600 font-semibold">Skills to Learn</div>
                  <div className="text-xl font-bold">{learningPath.missingSkills.length}</div>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <div className="text-sm text-purple-600 font-semibold">Estimated Time</div>
                  <div className="text-xl font-bold">{learningPath.totalTime}</div>
                </div>
              </div>
            </div>

            {/* Learning Path */}
            <div className="space-y-4">
              {learningPath.missingSkills.map((skill, index) => (
                <SkillCard
                  key={skill.id}
                  skill={skill}
                  index={index}
                  total={learningPath.missingSkills.length}
                  onExplain={setExplanationSkill}
                />
              ))}
            </div>
          </div>
        )}

        {/* AI Explanation Modal */}
        {explanationSkill && (
          <ExplanationModal
            skill={explanationSkill}
            role={selectedRole?.name}
            onClose={() => setExplanationSkill(null)}
          />
        )}
      </div>
    </div>
  );
}