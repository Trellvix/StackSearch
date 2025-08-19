import { UserCheck, Calendar, MessageSquare, TrendingUp } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const candidateSignals = [
  {
    name: "Emma Davis",
    role: "DevOps Engineer",
    signal: "Contract ending",
    date: "3 weeks",
    confidence: "High",
    action: "Contract ends at TechCorp, actively seeking new opportunities"
  },
  {
    name: "Alex Thompson",
    role: "Product Designer",
    signal: "LinkedIn activity",
    date: "2 days",
    confidence: "Medium", 
    action: "Updated LinkedIn profile, added new skills"
  },
  {
    name: "Rachel Green",
    role: "Frontend Developer",
    signal: "Company layoffs",
    date: "1 week",
    confidence: "High",
    action: "StartupXYZ announced 20% workforce reduction"
  },
  {
    name: "Tom Wilson",
    role: "Data Scientist",
    signal: "Role completion",
    date: "5 days",
    confidence: "Medium",
    action: "Project completion at Analytics Inc, likely available soon"
  }
];

const recentEngagements = [
  {
    candidate: "Sarah Johnson",
    action: "Re-engagement message sent",
    status: "replied",
    time: "2 hours ago"
  },
  {
    candidate: "Mike Chen", 
    action: "Contract reminder scheduled",
    status: "scheduled",
    time: "1 day ago"
  },
  {
    candidate: "Lisa Parker",
    action: "LinkedIn connection request",
    status: "accepted",
    time: "3 days ago"
  }
];

export default function ReEngagement() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Smart Re-Engagement</h1>
          <p className="text-muted-foreground">Automatically detect and re-engage candidates at the right time</p>
        </div>
        <Button className="gap-2">
          <TrendingUp className="h-4 w-4" />
          View Analytics
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Candidate Signals */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserCheck className="h-5 w-5" />
              Candidate Signals
            </CardTitle>
            <CardDescription>Detected opportunities for re-engagement</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {candidateSignals.map((signal, index) => (
                <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-medium">{signal.name}</h4>
                      <Badge variant="outline">{signal.role}</Badge>
                      <Badge variant={signal.confidence === "High" ? "default" : "secondary"}>
                        {signal.confidence} confidence
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 mb-1">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">{signal.signal}</span>
                      <span className="text-sm text-muted-foreground">• Available in {signal.date}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{signal.action}</p>
                  </div>
                  <Button className="gap-2">
                    <MessageSquare className="h-4 w-4" />
                    Re-engage
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Engagements</CardTitle>
            <CardDescription>Latest re-engagement activities</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentEngagements.map((engagement, index) => (
              <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  engagement.status === "replied" ? "bg-success" :
                  engagement.status === "accepted" ? "bg-primary" :
                  "bg-warning"
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm">{engagement.candidate}</p>
                  <p className="text-xs text-muted-foreground">{engagement.action}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="outline" className="text-xs">
                      {engagement.status}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{engagement.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Timeline View */}
      <Card>
        <CardHeader>
          <CardTitle>Re-engagement Timeline</CardTitle>
          <CardDescription>Visual timeline of candidate availability and engagement opportunities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border"></div>
            <div className="space-y-6">
              {candidateSignals.map((signal, index) => (
                <div key={index} className="relative flex items-center gap-4">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center relative z-10">
                    <UserCheck className="h-4 w-4 text-primary-foreground" />
                  </div>
                  <div className="flex-1 bg-card p-4 rounded-lg border">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">{signal.name}</h4>
                        <p className="text-sm text-muted-foreground">{signal.signal} in {signal.date}</p>
                      </div>
                      <Button variant="outline" size="sm">
                        Schedule
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}