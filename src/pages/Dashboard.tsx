import { useState } from "react";
import { Users, Clock, Target, TrendingUp, Plus, ArrowRight, BarChart, Download, Filter, Calendar } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const kpiData = [
  {
    title: "Placements This Month",
    value: "23",
    change: "+12%",
    icon: Users,
    trend: "up",
    description: "4 more than last month"
  },
  {
    title: "Avg. Time-to-Shortlist",
    value: "4.2 days",
    change: "-18%",
    icon: Clock,
    trend: "down",
    description: "Improved efficiency"
  },
  {
    title: "Active Candidate Pool",
    value: "1,247",
    change: "+156",
    icon: Target,
    trend: "up",
    description: "Growing talent network"
  },
  {
    title: "Outreach Conversion",
    value: "23.4%",
    change: "+5.2%",
    icon: TrendingUp,
    trend: "up",
    description: "Above industry avg"
  }
];

const recentActivity = [
  {
    id: 1,
    type: "outreach",
    title: "New outreach campaign sent to Barclays HR",
    description: "50 messages sent for Senior Developer roles",
    time: "2 minutes ago",
    status: "active"
  },
  {
    id: 2,
    type: "candidate",
    title: "Sarah Johnson shortlisted for Fintech PM role",
    description: "95% match score, interview scheduled",
    time: "15 minutes ago",
    status: "success"
  },
  {
    id: 3,
    type: "placement",
    title: "Contract signed - Mike Chen at TechCorp",
    description: "Senior React Developer, £85k package",
    time: "1 hour ago",
    status: "success"
  },
  {
    id: 4,
    type: "reengagement",
    title: "Contract ending alert - Emma Davis",
    description: "Available in 3 weeks, automatically re-engaged",
    time: "2 hours ago",
    status: "warning"
  },
  {
    id: 5,
    type: "marketing",
    title: "LinkedIn post published - AI in Recruitment",
    description: "Thought leadership content, 127 views so far",
    time: "4 hours ago",
    status: "active"
  }
];

const quickActions = [
  { title: "Add Candidate", description: "Upload CV or enter details", icon: Users },
  { title: "Add Client", description: "New company or contact", icon: Target },
  { title: "Run Outreach Campaign", description: "Start automated outreach", icon: TrendingUp }
];

export default function Dashboard() {
  const [timeRange, setTimeRange] = useState("month");
  const [selectedMetric, setSelectedMetric] = useState(null);
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Advanced Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, Alex. Here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="quarter">This Quarter</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="h-4 w-4" />
            Export Report
          </Button>
          <Dialog open={isQuickAddOpen} onOpenChange={setIsQuickAddOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="gap-2">
                <Plus className="h-4 w-4" />
                Quick Add
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Quick Add</DialogTitle>
                <DialogDescription>Add new candidates, clients, or start campaigns quickly</DialogDescription>
              </DialogHeader>
              <Tabs defaultValue="candidate" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="candidate">Candidate</TabsTrigger>
                  <TabsTrigger value="client">Client</TabsTrigger>
                  <TabsTrigger value="campaign">Campaign</TabsTrigger>
                </TabsList>
                <TabsContent value="candidate" className="space-y-4">
                  <Input placeholder="Candidate name" />
                  <Input placeholder="Email address" />
                  <Input placeholder="Role/Position" />
                  <Button className="w-full">Add Candidate</Button>
                </TabsContent>
                <TabsContent value="client" className="space-y-4">
                  <Input placeholder="Company name" />
                  <Input placeholder="Contact person" />
                  <Input placeholder="Industry" />
                  <Button className="w-full">Add Client</Button>
                </TabsContent>
                <TabsContent value="campaign" className="space-y-4">
                  <Input placeholder="Campaign name" />
                  <Input placeholder="Target role" />
                  <Input placeholder="Target companies" />
                  <Button className="w-full">Create Campaign</Button>
                </TabsContent>
              </Tabs>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Enhanced KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi, index) => (
          <Card 
            key={index} 
            className="kpi-card group"
            onClick={() => setSelectedMetric(kpi)}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
              <div className="relative">
                <kpi.icon className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-success rounded-full animate-pulse" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-1">{kpi.value}</div>
              <div className="flex items-center gap-2 text-xs mb-2">
                <Badge 
                  variant={kpi.trend === "up" ? "default" : "secondary"}
                  className={kpi.trend === "up" ? "bg-success text-success-foreground" : ""}
                >
                  {kpi.change}
                </Badge>
                <span className="text-muted-foreground">{kpi.description}</span>
              </div>
              <div className="w-full bg-muted rounded-full h-1">
                <div 
                  className="bg-primary h-1 rounded-full transition-all duration-500" 
                  style={{ width: `${Math.random() * 100}%` }}
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Enhanced Recent Activity */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CardTitle>Recent Activity</CardTitle>
                <Badge variant="secondary" className="animate-pulse">Live</Badge>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm">
                  <Filter className="h-4 w-4" />
                </Button>
                <Select defaultValue="all">
                  <SelectTrigger className="w-24">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="outreach">Outreach</SelectItem>
                    <SelectItem value="candidates">Candidates</SelectItem>
                    <SelectItem value="placements">Placements</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <CardDescription>Latest updates from your recruitment pipeline</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="group flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-all duration-200 border border-transparent hover:border-border">
                <div className={`w-3 h-3 rounded-full mt-1.5 transition-all duration-200 group-hover:scale-110 ${
                  activity.status === "success" ? "bg-success shadow-[0_0_8px_hsl(var(--success)_/_0.6)]" :
                  activity.status === "warning" ? "bg-warning shadow-[0_0_8px_hsl(var(--warning)_/_0.6)]" :
                  "bg-primary shadow-[0_0_8px_hsl(var(--primary)_/_0.6)]"
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm group-hover:text-foreground transition-colors">{activity.title}</p>
                  <p className="text-xs text-muted-foreground group-hover:text-muted-foreground/80">{activity.description}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                    <Badge variant="outline" className="text-xs">{activity.type}</Badge>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
            <Button variant="ghost" className="w-full text-sm">
              View All Activity
            </Button>
          </CardContent>
        </Card>

        {/* Enhanced Quick Actions & Analytics */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common tasks to get you started</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {quickActions.map((action, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="w-full justify-start h-auto p-4 hover:bg-muted/50 group"
                >
                  <action.icon className="h-5 w-5 mr-3 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <div className="text-left">
                    <div className="font-medium text-sm">{action.title}</div>
                    <div className="text-xs text-muted-foreground">{action.description}</div>
                  </div>
                </Button>
              ))}
              
              {/* Enhanced Pipeline Progress */}
              <div className="mt-6 pt-4 border-t">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Monthly Target</span>
                  <span className="text-sm text-muted-foreground">23/30</span>
                </div>
                <Progress value={77} className="h-3 mb-2" />
                <p className="text-xs text-muted-foreground mb-3">7 more placements to hit target</p>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span>This Week</span>
                    <span className="font-medium">5 placements</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span>Avg. Weekly</span>
                    <span className="font-medium">6.2 placements</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span>Projected</span>
                    <span className="font-medium text-success">32 placements</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Performance Insights */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart className="h-4 w-4" />
                Performance Insights
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Top Performer</span>
                  <Badge variant="outline">Sarah M.</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Hot Sector</span>
                  <Badge variant="outline">Fintech</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Trending Skill</span>
                  <Badge variant="outline">AI/ML</Badge>
                </div>
              </div>
              <Button variant="outline" className="w-full text-sm">
                View Full Report
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}