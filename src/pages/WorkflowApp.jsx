import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Copy, CheckCircle2, Loader, Zap } from 'lucide-react';
import NoIndex from '@/components/seo/NoIndex';

export default function WorkflowApp() {
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [generatedPrompt, setGeneratedPrompt] = useState('');
  
  const [formData, setFormData] = useState({
    agentName: '',
    purpose: '',
    features: '',
    tone: 'professional'
  });

  const generatePrompt = async () => {
    setLoading(true);
    try {
      const prompt = `Create a detailed Base44 agent prompt based on the following requirements:

Agent Name: ${formData.agentName}
Purpose: ${formData.purpose}
Key Features/Capabilities: ${formData.features}
Tone & Style: ${formData.tone}

Generate a comprehensive prompt that includes:
1. System instructions for the agent
2. Personality and communication style
3. Key capabilities and features
4. Example interactions
5. Best practices and guidelines

Format the output as a ready-to-use prompt that can be copied directly into Base44.`;

      const response = await base44.integrations.Core.InvokeLLM({
        prompt,
        add_context_from_internet: false
      });

      setGeneratedPrompt(response);
    } catch (error) {
      console.error('Error generating prompt:', error);
    } finally {
      setLoading(false);
    }
  };

  const copyPrompt = () => {
    navigator.clipboard.writeText(generatedPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    generatePrompt();
  };

  return (
    <div className="min-h-screen bg-[#0a0e17]">
      <NoIndex />
      {/* Header */}
      <div className="bg-[#0B0F14] border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-purple-600/20 rounded-lg flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">Agent Prompt Generator</h1>
              <p className="text-gray-400 mt-1">Describe your agent and get a ready-to-use Base44 prompt</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <Card className="bg-[#1a2332] border-gray-800">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Zap className="w-5 h-5 text-purple-400" />
                Describe Your Agent
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="agentName" className="text-gray-300">Agent Name *</Label>
                  <Input
                    id="agentName"
                    value={formData.agentName}
                    onChange={(e) => setFormData({ ...formData, agentName: e.target.value })}
                    placeholder="Customer Support Agent"
                    className="bg-[#0f1116] border-gray-700 text-white placeholder:text-gray-500"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="purpose" className="text-gray-300">Purpose & Goals *</Label>
                  <Textarea
                    id="purpose"
                    value={formData.purpose}
                    onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                    placeholder="Help customers resolve their issues quickly and provide excellent support"
                    className="bg-[#0f1116] border-gray-700 text-white placeholder:text-gray-500"
                    rows={4}
                    required
                  />
                  <p className="text-xs text-gray-500 mt-2">What should this agent do? What are its main objectives?</p>
                </div>

                <div>
                  <Label htmlFor="features" className="text-gray-300">Key Features & Capabilities *</Label>
                  <Textarea
                    id="features"
                    value={formData.features}
                    onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                    placeholder="- Answer common questions&#10;- Escalate complex issues&#10;- Track ticket status&#10;- Provide troubleshooting steps"
                    className="bg-[#0f1116] border-gray-700 text-white placeholder:text-gray-500"
                    rows={6}
                    required
                  />
                  <p className="text-xs text-gray-500 mt-2">What specific things should the agent be able to do?</p>
                </div>

                <div>
                  <Label htmlFor="tone" className="text-gray-300">Tone & Style</Label>
                  <select
                    id="tone"
                    value={formData.tone}
                    onChange={(e) => setFormData({ ...formData, tone: e.target.value })}
                    className="w-full bg-[#0f1116] border border-gray-700 rounded-lg px-3 py-2 text-white"
                  >
                    <option value="professional">Professional</option>
                    <option value="friendly">Friendly & Casual</option>
                    <option value="formal">Formal</option>
                    <option value="enthusiastic">Enthusiastic</option>
                    <option value="technical">Technical & Precise</option>
                  </select>
                </div>

                <Button
                  type="submit"
                  disabled={loading || !formData.agentName || !formData.purpose || !formData.features}
                  className="w-full bg-purple-600 hover:bg-purple-700"
                >
                  {loading ? (
                    <>
                      <Loader className="w-4 h-4 mr-2 animate-spin" />
                      Generating Prompt...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Generate Agent Prompt
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Generated Prompt */}
          <Card className="bg-[#1a2332] border-gray-800">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-white">Generated Prompt</CardTitle>
                {generatedPrompt && (
                  <Button
                    size="sm"
                    onClick={copyPrompt}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    {copied ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 mr-2" />
                        Copy Prompt
                      </>
                    )}
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {!generatedPrompt && !loading && (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <Sparkles className="w-16 h-16 text-gray-600 mb-4" />
                  <p className="text-gray-400 mb-2">Your generated prompt will appear here</p>
                  <p className="text-sm text-gray-500">Fill in the form and click generate to create your agent prompt</p>
                </div>
              )}

              {loading && (
                <div className="flex flex-col items-center justify-center py-12">
                  <Loader className="w-12 h-12 text-purple-400 animate-spin mb-4" />
                  <p className="text-gray-400">Generating your agent prompt...</p>
                </div>
              )}

              {generatedPrompt && !loading && (
                <div className="space-y-4">
                  <div className="bg-[#0f1116] rounded-lg p-4 border border-gray-700">
                    <pre className="text-gray-300 text-sm whitespace-pre-wrap font-mono leading-relaxed">
                      {generatedPrompt}
                    </pre>
                  </div>

                  <div className="bg-blue-600/10 border border-blue-500/30 rounded-lg p-4">
                    <h4 className="text-blue-400 font-semibold mb-2">How to use this prompt:</h4>
                    <ol className="text-gray-300 text-sm space-y-1 list-decimal list-inside">
                      <li>Copy the generated prompt above</li>
                      <li>Go to Base44 and create a new agent</li>
                      <li>Paste this prompt into the agent's system instructions</li>
                      <li>Customize further if needed</li>
                      <li>Save and start using your agent!</li>
                    </ol>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Examples Section */}
        <Card className="bg-[#1a2332] border-gray-800 mt-8">
          <CardHeader>
            <CardTitle className="text-white">Example Use Cases</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                {
                  name: 'Customer Support Bot',
                  purpose: 'Handle customer inquiries and support tickets',
                  features: 'Answer FAQs, escalate issues, track tickets'
                },
                {
                  name: 'Sales Assistant',
                  purpose: 'Help qualify leads and book meetings',
                  features: 'Qualify leads, schedule calls, send follow-ups'
                },
                {
                  name: 'Content Writer',
                  purpose: 'Generate blog posts and marketing copy',
                  features: 'Write articles, create social posts, optimize SEO'
                }
              ].map((example, idx) => (
                <div
                  key={idx}
                  onClick={() => setFormData({
                    agentName: example.name,
                    purpose: example.purpose,
                    features: example.features,
                    tone: 'professional'
                  })}
                  className="p-4 bg-[#0f1116] rounded-lg border border-gray-700 hover:border-purple-500 transition-colors cursor-pointer"
                >
                  <h4 className="font-semibold text-white mb-2">{example.name}</h4>
                  <p className="text-sm text-gray-400 mb-2">{example.purpose}</p>
                  <Badge variant="outline" className="border-gray-600 text-gray-400 text-xs">
                    Click to use
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}