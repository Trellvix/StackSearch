import { useState } from "react";
import { Upload, Users, Star, Filter, Search, SortAsc, SortDesc, Download, Eye, Edit, Trash2, MessageSquare, Calendar, MapPin } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

const candidates = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Senior Product Manager",
    fitScore: 95,
    status: "shortlisted",
    location: "London",
    experience: "8 years",
    skills: ["Product Strategy", "Agile", "Data Analysis"],
    email: "sarah.j@email.com",
    phone: "+44 7123 456789",
    lastContact: "2 days ago",
    availability: "Available",
    salaryExpectation: "£85k - £95k"
  },
  {
    id: 2,
    name: "Mike Chen",
    role: "Senior React Developer",
    fitScore: 92,
    status: "new",
    location: "Manchester",
    experience: "6 years",
    skills: ["React", "TypeScript", "Node.js"],
    email: "mike.chen@email.com",
    phone: "+44 7987 654321",
    lastContact: "1 week ago",
    availability: "2 weeks notice",
    salaryExpectation: "£70k - £80k"
  },
  {
    id: 3,
    name: "Emma Davis",
    role: "DevOps Engineer",
    fitScore: 89,
    status: "interviewed",
    location: "Edinburgh",
    experience: "5 years",
    skills: ["AWS", "Kubernetes", "Docker"],
    email: "emma.davis@email.com",
    phone: "+44 7456 789123",
    lastContact: "3 days ago",
    availability: "Immediate",
    salaryExpectation: "£65k - £75k"
  },
  {
    id: 4,
    name: "James Wilson",
    role: "UX Designer",
    fitScore: 87,
    status: "new",
    location: "Bristol",
    experience: "4 years",
    skills: ["Figma", "User Research", "Prototyping"],
    email: "james.w@email.com",
    phone: "+44 7321 987654",
    lastContact: "5 days ago",
    availability: "1 month notice",
    salaryExpectation: "£50k - £60k"
  },
  {
    id: 5,
    name: "Lisa Rodriguez",
    role: "Data Scientist",
    fitScore: 84,
    status: "contacted",
    location: "Birmingham",
    experience: "3 years",
    skills: ["Python", "Machine Learning", "SQL"],
    email: "lisa.r@email.com",
    phone: "+44 7654 321987",
    lastContact: "1 day ago",
    availability: "Available",
    salaryExpectation: "£60k - £70k"
  }
];

export default function CandidateSourcing() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCandidates, setSelectedCandidates] = useState([]);
  const [sortField, setSortField] = useState("fitScore");
  const [sortDirection, setSortDirection] = useState("desc");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterLocation, setFilterLocation] = useState("all");
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  const filteredCandidates = candidates.filter(candidate => {
    const matchesSearch = candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         candidate.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         candidate.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = filterStatus === "all" || candidate.status === filterStatus;
    const matchesLocation = filterLocation === "all" || candidate.location === filterLocation;
    
    return matchesSearch && matchesStatus && matchesLocation;
  });

  return (
    <div className="space-y-6">
      {/* Enhanced Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Candidate Sourcing</h1>
          <p className="text-muted-foreground">AI-powered candidate matching and shortlisting</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="gap-1">
            <Users className="h-3 w-3" />
            {candidates.length} Total
          </Badge>
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="h-4 w-4" />
            Export
          </Button>
          <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Upload className="h-4 w-4" />
                Add Candidate
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Candidate</DialogTitle>
                <DialogDescription>Upload CV or enter candidate details manually</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                {/* File Upload Area */}
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:bg-muted/50 cursor-pointer transition-colors">
                  <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-sm font-medium mb-2">Drop CV files here or click to browse</p>
                  <p className="text-xs text-muted-foreground">PDF, DOC, DOCX up to 10MB</p>
                </div>
                
                <div className="text-center text-sm text-muted-foreground">or enter manually</div>
                
                {/* Manual Entry */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Full Name</Label>
                    <Input placeholder="e.g., John Smith" />
                  </div>
                  <div className="space-y-2">
                    <Label>Email</Label>
                    <Input placeholder="john@email.com" />
                  </div>
                  <div className="space-y-2">
                    <Label>Role</Label>
                    <Input placeholder="e.g., Senior Developer" />
                  </div>
                  <div className="space-y-2">
                    <Label>Location</Label>
                    <Input placeholder="e.g., London, UK" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label>Skills</Label>
                  <Input placeholder="React, TypeScript, Node.js..." />
                </div>
                
                <Button className="w-full">Add Candidate</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Advanced Search & Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search candidates by name, role, or skills..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="contacted">Contacted</SelectItem>
                <SelectItem value="shortlisted">Shortlisted</SelectItem>
                <SelectItem value="interviewed">Interviewed</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterLocation} onValueChange={setFilterLocation}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                <SelectItem value="London">London</SelectItem>
                <SelectItem value="Manchester">Manchester</SelectItem>
                <SelectItem value="Edinburgh">Edinburgh</SelectItem>
                <SelectItem value="Bristol">Bristol</SelectItem>
                <SelectItem value="Birmingham">Birmingham</SelectItem>
              </SelectContent>
            </Select>
            {selectedCandidates.length > 0 && (
              <Button variant="outline" size="sm">
                Actions ({selectedCandidates.length})
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Candidate Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Avg Fit Score</span>
            </div>
            <div className="text-2xl font-bold mt-1">89.4%</div>
            <div className="text-xs text-success">+2.3% this week</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Shortlisted</span>
            </div>
            <div className="text-2xl font-bold mt-1">12</div>
            <div className="text-xs text-muted-foreground">Ready for interview</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Response Rate</span>
            </div>
            <div className="text-2xl font-bold mt-1">78%</div>
            <div className="text-xs text-success">Above average</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">New This Week</span>
            </div>
            <div className="text-2xl font-bold mt-1">8</div>
            <div className="text-xs text-muted-foreground">+2 vs last week</div>
          </CardContent>
        </Card>
      </div>

      {/* Enhanced Candidate Pool */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Candidate Pool
              </CardTitle>
              <CardDescription>AI-scored candidates for active roles</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary">{filteredCandidates.length} candidates</Badge>
              <Button variant="ghost" size="sm">
                {sortDirection === "asc" ? <SortAsc className="h-4 w-4" /> : <SortDesc className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredCandidates.map((candidate) => (
              <div key={candidate.id} className="group flex items-center gap-4 p-4 border border-border rounded-lg hover:bg-muted/30 transition-all duration-200">
                <Checkbox 
                  checked={selectedCandidates.includes(candidate.id)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setSelectedCandidates([...selectedCandidates, candidate.id]);
                    } else {
                      setSelectedCandidates(selectedCandidates.filter(id => id !== candidate.id));
                    }
                  }}
                />
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-medium group-hover:text-primary transition-colors">{candidate.name}</h4>
                    <Badge variant={
                      candidate.status === "shortlisted" ? "default" :
                      candidate.status === "interviewed" ? "secondary" : 
                      candidate.status === "contacted" ? "outline" : "outline"
                    }>
                      {candidate.status}
                    </Badge>
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 text-primary" />
                      <span className="text-xs font-medium">{candidate.fitScore}%</span>
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-2">{candidate.role} • {candidate.experience}</p>
                  
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-2">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      <span>{candidate.location}</span>
                    </div>
                    <span>Last contact: {candidate.lastContact}</span>
                    <span className="text-success">{candidate.availability}</span>
                    <span>{candidate.salaryExpectation}</span>
                  </div>
                  
                  <div className="flex items-center gap-1 mb-3">
                    {candidate.skills.slice(0, 4).map((skill, skillIndex) => (
                      <Badge key={skillIndex} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                    {candidate.skills.length > 4 && (
                      <Badge variant="outline" className="text-xs">
                        +{candidate.skills.length - 4} more
                      </Badge>
                    )}
                  </div>
                  
                  <div className="w-full">
                    <Progress value={candidate.fitScore} className="h-1.5" />
                  </div>
                </div>
                
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button variant="ghost" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <MessageSquare className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Edit className="h-4 w-4" />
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