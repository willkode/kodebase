import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Bot, Search, Plus, ArrowLeft } from 'lucide-react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function AgentLibrary() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const workspaceId = searchParams.get('workspace');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState(null);

  const { data: agents = [], isLoading } = useQuery({
    queryKey: ['agents', workspaceId],
    queryFn: () => base44.entities.Agent.filter({ workspace_id: workspaceId }),
    enabled: !!workspaceId
  });

  // Get all unique tags
  const allTags = [...new Set(agents.flatMap(a => a.tags || []))];

  // Filter agents
  const filteredAgents = agents.filter(agent => {
    const matchesSearch = !searchQuery || 
      agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agent.description?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesTag = !selectedTag || (agent.tags || []).includes(selectedTag);
    
    return matchesSearch && matchesTag;
  });

  return (
    <div className="min-h-screen bg-[#0a0e17]">
      {/* Header */}
      <div className="bg-[#0B0F14] border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <Button
            variant="ghost"
            onClick={() => navigate(createPageUrl('WorkflowApp'))}
            className="mb-4 text-gray-400 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>

          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Agent Library</h1>
              <p className="text-gray-400 mt-1">Browse and manage your AI agents</p>
            </div>
            
            <Link to={createPageUrl('CreateAgent') + `?workspace=${workspaceId}`}>
              <Button className="bg-purple-600 hover:bg-purple-700">
                <Plus className="w-4 h-4 mr-2" />
                Create Agent
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
            <Input
              placeholder="Search agents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-[#1a2332] border-gray-700 text-white placeholder:text-gray-500"
            />
          </div>
        </div>

        {allTags.length > 0 && (
          <div className="flex gap-2 flex-wrap mb-6">
            <Badge
              variant={selectedTag === null ? 'default' : 'outline'}
              className={`cursor-pointer ${selectedTag === null ? 'bg-purple-600' : 'border-gray-700 text-gray-400 hover:text-white'}`}
              onClick={() => setSelectedTag(null)}
            >
              All
            </Badge>
            {allTags.map(tag => (
              <Badge
                key={tag}
                variant={selectedTag === tag ? 'default' : 'outline'}
                className={`cursor-pointer ${selectedTag === tag ? 'bg-purple-600' : 'border-gray-700 text-gray-400 hover:text-white'}`}
                onClick={() => setSelectedTag(tag)}
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}

        {/* Agents Grid */}
        {isLoading ? (
          <div className="text-center py-12 text-gray-400">Loading agents...</div>
        ) : filteredAgents.length === 0 ? (
          <Card className="bg-[#1a2332] border-gray-800">
            <CardContent className="text-center py-12">
              <Bot className="w-12 h-12 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400 mb-4">No agents found</p>
              <Link to={createPageUrl('CreateAgent') + `?workspace=${workspaceId}`}>
                <Button className="bg-purple-600 hover:bg-purple-700">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Your First Agent
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAgents.map(agent => (
              <Link key={agent.id} to={createPageUrl('AgentDetail') + `?id=${agent.id}`}>
                <Card className="h-full bg-[#1a2332] border-gray-800 hover:border-purple-500/50 transition-all cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-3 mb-4">
                      <div className="w-10 h-10 bg-purple-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Bot className="w-5 h-5 text-purple-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-white mb-1">{agent.name}</h3>
                        {agent.is_template && (
                          <Badge variant="secondary" className="text-xs bg-gray-700 text-gray-300">Template</Badge>
                        )}
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-400 mb-4 line-clamp-2">
                      {agent.description || agent.primary_goal}
                    </p>
                    
                    {agent.tags && agent.tags.length > 0 && (
                      <div className="flex gap-2 flex-wrap">
                        {agent.tags.slice(0, 3).map(tag => (
                          <Badge key={tag} variant="outline" className="text-xs border-gray-700 text-gray-400">
                            {tag}
                          </Badge>
                        ))}
                        {agent.tags.length > 3 && (
                          <Badge variant="outline" className="text-xs border-gray-700 text-gray-400">
                            +{agent.tags.length - 3}
                          </Badge>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}