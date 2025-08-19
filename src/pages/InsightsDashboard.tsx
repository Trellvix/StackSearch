import { TrendingUp, DollarSign, Users, BarChart3 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const topRoles = [
  { role: "Senior React Developer", demand: "Very High", avgSalary: "£75,000", trend: "up", growth: "+15%" },
  { role: "Product Manager", demand: "High", avgSalary: "£85,000", trend: "up", growth: "+12%" },
  { role: "DevOps Engineer", demand: "High", avgSalary: "£70,000", trend: "up", growth: "+18%" },
  { role: "UX Designer", demand: "Medium", avgSalary: "£55,000", trend: "stable", growth: "+3%" },
  { role: "Data Scientist", demand: "Very High", avgSalary: "£80,000", trend: "up", growth: "+22%" }
];

const salaryBenchmarks = [
  { role: "Senior Developer", junior: "£45,000", mid: "£65,000", senior: "£85,000" },
  { role: "Product Manager", junior: "£50,000", mid: "£70,000", senior: "£95,000" },
  { role: "DevOps Engineer", junior: "£40,000", mid: "£60,000", senior: "£80,000" },
  { role: "UX Designer", junior: "£35,000", mid: "£50,000", senior: "£70,000" }
];

const hotSkills = [
  { skill: "React", demand: 95, growth: "+25%" },
  { skill: "Python", demand: 88, growth: "+18%" },
  { skill: "AWS", demand: 82, growth: "+30%" },
  { skill: "TypeScript", demand: 78, growth: "+35%" },
  { skill: "Kubernetes", demand: 75, growth: "+40%" },
  { skill: "Machine Learning", demand: 70, growth: "+28%" }
];

export default function InsightsDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">AI Talent Market Insights</h1>
          <p className="text-muted-foreground">Real-time market intelligence and salary benchmarks</p>
        </div>
        <Badge variant="secondary" className="gap-1">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          Live Data
        </Badge>
      </div>

      {/* Market Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="notion-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Active Roles</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,247</div>
            <div className="flex items-center gap-2 text-xs">
              <Badge variant="default" className="bg-success text-success-foreground">+8.3%</Badge>
              <span className="text-muted-foreground">vs last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="notion-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Salary Growth</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+12.4%</div>
            <div className="flex items-center gap-2 text-xs">
              <Badge variant="default" className="bg-success text-success-foreground">YoY</Badge>
              <span className="text-muted-foreground">across all roles</span>
            </div>
          </CardContent>
        </Card>

        <Card className="notion-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Time to Fill</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">18 days</div>
            <div className="flex items-center gap-2 text-xs">
              <Badge variant="secondary">-2.1 days</Badge>
              <span className="text-muted-foreground">improvement</span>
            </div>
          </CardContent>
        </Card>

        <Card className="notion-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Market Activity</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Very High</div>
            <div className="flex items-center gap-2 text-xs">
              <Badge variant="default" className="bg-warning text-warning-foreground">Peak Season</Badge>
              <span className="text-muted-foreground">Q1 hiring surge</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Roles in Demand */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Top Roles in Demand
            </CardTitle>
            <CardDescription>Most sought-after positions in the current market</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topRoles.map((role, index) => (
                <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg hover:bg-muted/50">
                  <div className="flex-1">
                    <h4 className="font-medium text-sm mb-1">{role.role}</h4>
                    <div className="flex items-center gap-2">
                      <Badge variant={
                        role.demand === "Very High" ? "default" :
                        role.demand === "High" ? "secondary" : "outline"
                      } className="text-xs">
                        {role.demand}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{role.avgSalary}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className={`text-xs ${
                      role.trend === "up" ? "text-success" : "text-muted-foreground"
                    }`}>
                      {role.growth}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Hot Skills */}
        <Card>
          <CardHeader>
            <CardTitle>Hot Skills</CardTitle>
            <CardDescription>Most in-demand technical skills</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {hotSkills.map((skill, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{skill.skill}</span>
                    <Badge variant="outline" className="text-xs text-success">
                      {skill.growth}
                    </Badge>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all duration-500"
                      style={{ width: `${skill.demand}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Demand</span>
                    <span>{skill.demand}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Salary Benchmarks */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            Salary Benchmarks
          </CardTitle>
          <CardDescription>Current market rates across experience levels</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-3 font-medium">Role</th>
                  <th className="text-left p-3 font-medium">Junior (0-2 years)</th>
                  <th className="text-left p-3 font-medium">Mid (3-5 years)</th>
                  <th className="text-left p-3 font-medium">Senior (5+ years)</th>
                </tr>
              </thead>
              <tbody>
                {salaryBenchmarks.map((benchmark, index) => (
                  <tr key={index} className="border-b border-border/50 hover:bg-muted/50">
                    <td className="p-3 font-medium">{benchmark.role}</td>
                    <td className="p-3 text-muted-foreground">{benchmark.junior}</td>
                    <td className="p-3 text-muted-foreground">{benchmark.mid}</td>
                    <td className="p-3 font-medium text-primary">{benchmark.senior}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}