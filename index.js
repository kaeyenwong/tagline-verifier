import { useState } from 'react';
import { Search, AlertCircle, CheckCircle, XCircle, ExternalLink, Loader2 } from 'lucide-react';
import Head from 'next/head';

export default function Home() {
  const [tagline, setTagline] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');

  const verifyTagline = async () => {
    if (!tagline.trim()) {
      setError('Please enter a tagline to verify');
      return;
    }

    setLoading(true);
    setError('');
    setResults(null);

    try {
      const response = await fetch('/api/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ tagline: tagline.trim() })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to verify tagline');
      }

      setResults(data);

    } catch (err) {
      console.error("Verification error:", err);
      setError(err.message || 'Failed to verify tagline. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'clear': return 'text-emerald-600';
      case 'potential_conflict': return 'text-amber-600';
      case 'conflict_found': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'clear': return <CheckCircle className="w-6 h-6" />;
      case 'potential_conflict': return <AlertCircle className="w-6 h-6" />;
      case 'conflict_found': return <XCircle className="w-6 h-6" />;
      default: return null;
    }
  };

  const getRiskBadgeColor = (risk) => {
    switch(risk) {
      case 'none': return 'bg-gray-100 text-gray-700';
      case 'low': return 'bg-blue-100 text-blue-700';
      case 'medium': return 'bg-amber-100 text-amber-700';
      case 'high': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <>
      <Head>
        <title>Tagline Verifier - Deep Brand Search</title>
        <meta name="description" content="Verify taglines across trademark databases, advertising archives, and marketing repositories" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 mt-8">
            <h1 className="text-4xl font-bold text-slate-900 mb-3">Tagline Verification</h1>
            <p className="text-slate-600 text-lg">Deep search across trademark databases, advertising archives, and marketing repositories</p>
          </div>

          {/* Search Input */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <div className="flex gap-3 flex-col sm:flex-row">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && !loading && verifyTagline()}
                  placeholder="Enter your tagline..."
                  className="w-full px-6 py-4 text-lg border-2 border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors"
                  disabled={loading}
                />
              </div>
              <button
                onClick={verifyTagline}
                disabled={loading || !tagline.trim()}
                className="px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Searching...
                  </>
                ) : (
                  <>
                    <Search className="w-5 h-5" />
                    Verify
                  </>
                )}
              </button>
            </div>
            {error && (
              <p className="mt-4 text-red-600 text-sm">{error}</p>
            )}
          </div>

          {/* Results */}
          {results && (
            <div className="space-y-6">
              {/* Status Overview */}
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <div className="flex items-start gap-4">
                  <div className={getStatusColor(results.status)}>
                    {getStatusIcon(results.status)}
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">
                      {results.status === 'clear' && 'Tagline Appears Clear'}
                      {results.status === 'potential_conflict' && 'Potential Conflicts Found'}
                      {results.status === 'conflict_found' && 'Conflicts Detected'}
                    </h2>
                    <p className="text-slate-600 mb-4">{results.summary}</p>
                    <div className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-slate-100 text-slate-700">
                      Confidence: {results.confidence}
                    </div>
                  </div>
                </div>
              </div>

              {/* Findings */}
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h3 className="text-xl font-bold text-slate-900 mb-6">Detailed Findings</h3>
                <div className="space-y-4">
                  {results.findings.map((finding, idx) => (
                    <div key={idx} className="border-l-4 border-slate-200 pl-4 py-2">
                      <div className="flex items-start justify-between mb-2 gap-2 flex-wrap">
                        <h4 className="font-semibold text-slate-900">{finding.source}</h4>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${getRiskBadgeColor(finding.risk_level)}`}>
                          {finding.risk_level} risk
                        </span>
                      </div>
                      <p className="text-slate-700 text-sm mb-2">{finding.result}</p>
                      {finding.url && (
                        <a
                          href={finding.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-700 text-sm inline-flex items-center gap-1"
                        >
                          View source <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Similar Taglines */}
              {results.similar_taglines && results.similar_taglines.length > 0 && (
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h3 className="text-xl font-bold text-slate-900 mb-4">Similar Taglines Found</h3>
                  <ul className="space-y-2">
                    {results.similar_taglines.map((similar, idx) => (
                      <li key={idx} className="text-slate-700 pl-4 border-l-2 border-amber-300">
                        {similar}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Recommendations */}
              <div className="bg-blue-50 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-slate-900 mb-3">Recommendations</h3>
                <p className="text-slate-700">{results.recommendations}</p>
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="text-center mt-12 text-sm text-slate-500">
            <p>This tool searches trademark databases, advertising archives, and marketing repositories.</p>
            <p className="mt-1">Always consult with legal counsel for trademark clearance.</p>
          </div>
        </div>
      </div>
    </>
  );
}
