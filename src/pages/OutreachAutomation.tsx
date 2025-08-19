import { useState } from "react";
import { Target, Plus, Play, Pause, Edit, Trash2, Eye, BarChart3, Users2, MessageSquare, Clock, ArrowUp, ArrowDown } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";

const activeCampaigns = [
  {
    id: 1,
    name: "Fintech PM Outreach",
    targetRoles: "Senior Product Manager",
    status: "active",
    responses: 12,
    sent: 50,
    responseRate: "24%",
    sector: "Fintech",
    location: "London",
    created: "2 days ago",
    nextAction: "in 4 hours"
  },
  {
    id: 2,
    name: "Healthcare Tech Leaders",
    targetRoles: "CTO, VP Engineering", 
    status: "paused",
    responses: 8,
    sent: 35,
    responseRate: "23%",
    sector: "Healthcare",
    location: "Manchester",
    created: "1 week ago",
    nextAction: "paused"
  },
  {
    id: 3,
    name: "Startup Founders",
    targetRoles: "Founder, CEO",
    status: "active",
    responses: 5,
    sent: 28,
    responseRate: "18%",
    sector: "AI/ML",
    location: "Edinburgh",
    created: "3 days ago",
    nextAction: "in 2 hours"
  },
  {
    id: 4,
    name: "E-commerce Directors",
    targetRoles: "Director, VP Marketing",
    status: "completed",
    responses: 15,
    sent: 45,
    responseRate: "33%",
    sector: "E-commerce", 
    location: "Birmingham",
    created: "2 weeks ago",
    nextAction: "completed"
  }
];

export default function OutreachAutomation() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedCampaigns, setSelectedCampaigns] = useState([]);
  const [sortField, setSortField] = useState("created");
  const [sortDirection, setSortDirection] = useState("desc");
  const [filterStatus, setFilterStatus] = useState("all");

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const filteredCampaigns = activeCampaigns.filter(campaign => 
    filterStatus === "all" || campaign.status === filterStatus
  );

  return (
    <div className="space-y-6">
      {/* Enhanced Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Outreach Automation</h1>
          <p className="text-muted-foreground">Automated client and prospect outreach campaigns</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="gap-1">
            <BarChart3 className="h-3 w-3" />
            {activeCampaigns.filter(c => c.status === "active").length} Active
          </Badge>
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Create Campaign
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Create New Campaign</DialogTitle>
                <DialogDescription>Set up automated outreach targeting</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="campaign-name">Campaign Name</Label>
                  <Input id="campaign-name" placeholder="e.g., AI Startup CTOs" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="role-type">Target Role</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cto">CTO</SelectItem>
                        <SelectItem value="pm">Product Manager</SelectItem>
                        <SelectItem value="engineer">Senior Engineer</SelectItem>
                        <SelectItem value="founder">Founder/CEO</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="sector">Sector</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select sector" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="fintech">Fintech</SelectItem>
                        <SelectItem value="healthcare">Healthcare</SelectItem>
                        <SelectItem value="ai">AI/ML</SelectItem>
                        <SelectItem value="ecommerce">E-commerce</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input id="location" placeholder="e.g., London, UK" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message Template</Label>
                  <Textarea 
                    id="message" 
                    placeholder="Hi {{firstName}}, I noticed your work at {{company}}..."
                    className="min-h-[100px]"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateOpen(false)}>
                  Save Draft
                </Button>
                <Button onClick={() => setIsCreateOpen(false)}>
                  Launch Campaign
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Campaign Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Users2 className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Total Sent</span>
            </div>
            <div className="text-2xl font-bold mt-1">158</div>
            <div className="text-xs text-muted-foreground">+23 this week</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Responses</span>
            </div>
            <div className="text-2xl font-bold mt-1">40</div>
            <div className="text-xs text-success">25.3% rate</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Avg Response</span>
            </div>
            <div className="text-2xl font-bold mt-1">2.4h</div>
            <div className="text-xs text-muted-foreground">-15% faster</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Conversions</span>
            </div>
            <div className="text-2xl font-bold mt-1">12</div>
            <div className="text-xs text-success">7.6% rate</div>
          </CardContent>
        </Card>
      </div>

      {/* Enhanced Campaign Management */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Campaign Management</CardTitle>
              <CardDescription>Monitor and control your outreach campaigns</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="paused">Paused</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
              {selectedCampaigns.length > 0 && (
                <Button variant="outline" size="sm">
                  Bulk Actions ({selectedCampaigns.length})
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredCampaigns.map((campaign) => (
              <div key={campaign.id} className="group flex items-center gap-4 p-4 border border-border rounded-lg hover:bg-muted/30 transition-all duration-200">
                <Checkbox 
                  checked={selectedCampaigns.includes(campaign.id)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setSelectedCampaigns([...selectedCampaigns, campaign.id]);
                    } else {
                      setSelectedCampaigns(selectedCampaigns.filter(id => id !== campaign.id));
                    }
                  }}
                />
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-medium group-hover:text-primary transition-colors">{campaign.name}</h4>
                    <Badge variant={
                      campaign.status === "active" ? "default" : 
                      campaign.status === "paused" ? "secondary" : 
                      "outline"
                    }>
                      {campaign.status}
                    </Badge>
                    {campaign.status === "active" && (
                      <Badge variant="outline" className="text-xs animate-pulse">
                        Next: {campaign.nextAction}
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{campaign.targetRoles} • {campaign.sector} • {campaign.location}</p>
                  <div className="flex items-center gap-6 text-xs">
                    <div className="flex items-center gap-1">
                      <span className="text-muted-foreground">Sent:</span>
                      <span className="font-medium">{campaign.sent}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-muted-foreground">Responses:</span>
                      <span className="font-medium">{campaign.responses}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-muted-foreground">Rate:</span>
                      <span className="font-medium text-success">{campaign.responseRate}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-muted-foreground">Created:</span>
                      <span>{campaign.created}</span>
                    </div>
                  </div>
                  
                  <div className="mt-3 w-full">
                    <Progress 
                      value={parseInt(campaign.responseRate)} 
                      className="h-1.5" 
                    />
                  </div>
                </div>
                
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button variant="ghost" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    {campaign.status === "active" ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  </Button>
                  <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}