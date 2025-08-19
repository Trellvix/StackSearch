import { FileCheck, Clock, DollarSign, CheckCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const placements = [
  {
    candidate: "Mike Chen",
    client: "TechCorp",
    role: "Senior React Developer",
    value: "£85,000",
    stage: "contract",
    progress: 75,
    startDate: "2024-02-15",
    status: "active"
  },
  {
    candidate: "Sarah Johnson", 
    client: "Fintech Ltd",
    role: "Product Manager",
    value: "£95,000",
    stage: "invoice",
    progress: 90,
    startDate: "2024-02-01",
    status: "active"
  },
  {
    candidate: "Emma Davis",
    client: "StartupXYZ",
    role: "DevOps Engineer",
    value: "£78,000",
    stage: "compliance",
    progress: 60,
    startDate: "2024-03-01",
    status: "pending"
  }
];

const workflowStages = [
  { name: "Placement", icon: CheckCircle, status: "completed" },
  { name: "Contract", icon: FileCheck, status: "active" },
  { name: "Invoice", icon: DollarSign, status: "pending" },
  { name: "Compliance", icon: Clock, status: "pending" }
];

export default function PlacementsCompliance() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Placements & Compliance</h1>
          <p className="text-muted-foreground">Automated placement workflow and compliance management</p>
        </div>
        <Button className="gap-2">
          <FileCheck className="h-4 w-4" />
          New Placement
        </Button>
      </div>

      {/* Workflow Builder */}
      <Card>
        <CardHeader>
          <CardTitle>Placement Workflow</CardTitle>
          <CardDescription>Automated process from placement to compliance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            {workflowStages.map((stage, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${
                  stage.status === "completed" ? "bg-success border-success text-success-foreground" :
                  stage.status === "active" ? "bg-primary border-primary text-primary-foreground" :
                  "bg-muted border-border text-muted-foreground"
                }`}>
                  <stage.icon className="h-5 w-5" />
                </div>
                <span className="text-sm font-medium mt-2">{stage.name}</span>
                <Badge variant={
                  stage.status === "completed" ? "default" :
                  stage.status === "active" ? "secondary" : "outline"
                } className="mt-1 text-xs">
                  {stage.status}
                </Badge>
                {index < workflowStages.length - 1 && (
                  <div className="absolute w-24 h-0.5 bg-border mt-6 ml-24"></div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Active Placements */}
      <Card>
        <CardHeader>
          <CardTitle>Active Placements</CardTitle>
          <CardDescription>Current placements and their progress through the workflow</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {placements.map((placement, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-medium">{placement.candidate}</h4>
                    <Badge variant="outline">{placement.client}</Badge>
                    <Badge variant={placement.status === "active" ? "default" : "secondary"}>
                      {placement.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {placement.role} • {placement.value} • Starts {placement.startDate}
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm">Current stage:</span>
                      <Badge variant="secondary">{placement.stage}</Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <Progress value={placement.progress} className="w-24 h-2" />
                      <span className="text-sm text-muted-foreground">{placement.progress}%</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                  <Button size="sm">
                    Next Stage
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Document Generation */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileCheck className="h-5 w-5" />
              Document Generation
            </CardTitle>
            <CardDescription>Auto-generate contracts and invoices</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button variant="outline" className="w-full justify-start">
              <FileCheck className="h-4 w-4 mr-2" />
              Generate Contract Template
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <DollarSign className="h-4 w-4 mr-2" />
              Create Invoice
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Clock className="h-4 w-4 mr-2" />
              Compliance Checklist
            </Button>
          </CardContent>
        </Card>

        {/* Compliance Tracking */}
        <Card>
          <CardHeader>
            <CardTitle>Compliance Status</CardTitle>
            <CardDescription>Track required documentation and checks</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { doc: "Right to Work", status: "completed" },
              { doc: "DBS Check", status: "pending" },
              { doc: "Professional References", status: "completed" },
              { doc: "Insurance Certificate", status: "pending" }
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm">{item.doc}</span>
                <Badge variant={item.status === "completed" ? "default" : "outline"}>
                  {item.status}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}