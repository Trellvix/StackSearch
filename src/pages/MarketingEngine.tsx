import { Megaphone, Calendar, Linkedin, Globe, Mail } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";

const scheduledPosts = [
  {
    title: "The Future of AI in Recruitment",
    platforms: ["LinkedIn", "Website"],
    date: "2024-02-20",
    status: "scheduled",
    engagement: "124 views"
  },
  {
    title: "Top 5 Skills for 2024 Tech Roles", 
    platforms: ["LinkedIn", "Email"],
    date: "2024-02-18",
    status: "published",
    engagement: "89 likes, 12 comments"
  },
  {
    title: "Remote Work Trends in Fintech",
    platforms: ["Indeed", "Website"],
    date: "2024-02-22",
    status: "draft",
    engagement: "-"
  }
];

const rolePromotions = [
  {
    role: "Senior Product Manager - Fintech",
    client: "TechCorp",
    platforms: ["LinkedIn", "Indeed", "Website"],
    views: 234,
    applications: 18
  },
  {
    role: "React Developer - Remote",
    client: "StartupXYZ", 
    platforms: ["LinkedIn", "Email"],
    views: 156,
    applications: 12
  }
];

export default function MarketingEngine() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Marketing Engine</h1>
          <p className="text-muted-foreground">Automated recruitment marketing and content distribution</p>
        </div>
        <Button className="gap-2">
          <Megaphone className="h-4 w-4" />
          Create Campaign
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Role Promotion Panel */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5" />
              Promote Role
            </CardTitle>
            <CardDescription>Distribute role across multiple platforms</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="role-title">Role Title</Label>
              <Input id="role-title" placeholder="e.g., Senior React Developer" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="client-name">Client</Label>
              <Input id="client-name" placeholder="Company name" />
            </div>

            <div className="space-y-3">
              <Label>Select Platforms</Label>
              <div className="space-y-2">
                {[
                  { name: "linkedin", label: "LinkedIn", icon: Linkedin },
                  { name: "indeed", label: "Indeed", icon: Globe },
                  { name: "email", label: "Email Newsletter", icon: Mail },
                  { name: "website", label: "Company Website", icon: Globe }
                ].map((platform) => (
                  <div key={platform.name} className="flex items-center space-x-2">
                    <Checkbox id={platform.name} />
                    <Label htmlFor={platform.name} className="flex items-center gap-2 cursor-pointer">
                      <platform.icon className="h-4 w-4" />
                      {platform.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <Button className="w-full">
              Promote Role
            </Button>
          </CardContent>
        </Card>

        {/* Content Generator */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>AI Content Generator</CardTitle>
            <CardDescription>Generate thought leadership content automatically</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button variant="outline" className="h-24 flex flex-col items-center justify-center gap-2">
                <Megaphone className="h-6 w-6" />
                <span className="text-sm">Industry Insights</span>
              </Button>
              <Button variant="outline" className="h-24 flex flex-col items-center justify-center gap-2">
                <Globe className="h-6 w-6" />
                <span className="text-sm">Market Trends</span>
              </Button>
              <Button variant="outline" className="h-24 flex flex-col items-center justify-center gap-2">
                <Mail className="h-6 w-6" />
                <span className="text-sm">Job Market Tips</span>
              </Button>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="content-topic">Content Topic</Label>
              <Input id="content-topic" placeholder="e.g., AI in recruitment, remote work trends" />
            </div>
            
            <Textarea 
              placeholder="Generated content will appear here..."
              className="min-h-[120px]"
              value="The recruitment landscape is rapidly evolving with AI-powered tools transforming how we source, screen, and engage with top talent. Companies that embrace these technologies are seeing 40% faster time-to-hire and improved candidate quality..."
              readOnly
            />
            
            <div className="flex gap-2">
              <Button className="gap-2">
                <Megaphone className="h-4 w-4" />
                Generate Content
              </Button>
              <Button variant="outline">
                Save Draft
              </Button>
              <Button variant="outline">
                Schedule Post
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Scheduled Content */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Content Calendar
            </CardTitle>
            <CardDescription>Scheduled and published content</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {scheduledPosts.map((post, index) => (
                <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg hover:bg-muted/50">
                  <div className="flex-1">
                    <h4 className="font-medium text-sm mb-1">{post.title}</h4>
                    <div className="flex items-center gap-2 mb-1">
                      <Calendar className="h-3 w-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{post.date}</span>
                      <Badge variant={
                        post.status === "published" ? "default" :
                        post.status === "scheduled" ? "secondary" : "outline"
                      } className="text-xs">
                        {post.status}
                      </Badge>
                    </div>
                    <div className="flex gap-1">
                      {post.platforms.map((platform, pIndex) => (
                        <Badge key={pIndex} variant="outline" className="text-xs">
                          {platform}
                        </Badge>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{post.engagement}</p>
                  </div>
                  <Button variant="ghost" size="sm">
                    Edit
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Role Promotion Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Role Performance</CardTitle>
            <CardDescription>Track role promotion effectiveness</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {rolePromotions.map((role, index) => (
                <div key={index} className="p-4 border border-border rounded-lg">
                  <h4 className="font-medium mb-1">{role.role}</h4>
                  <p className="text-sm text-muted-foreground mb-2">{role.client}</p>
                  <div className="flex items-center gap-4 mb-2">
                    <span className="text-sm">{role.views} views</span>
                    <span className="text-sm font-medium text-primary">{role.applications} applications</span>
                  </div>
                  <div className="flex gap-1">
                    {role.platforms.map((platform, pIndex) => (
                      <Badge key={pIndex} variant="outline" className="text-xs">
                        {platform}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}