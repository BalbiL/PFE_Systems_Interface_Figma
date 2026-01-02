import { useState } from 'react';
import { Calendar, TrendingUp, Download, Filter } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface FeedingRecord {
  id: number;
  petName: string;
  petType: 'cat' | 'dog';
  date: string;
  time: string;
  amount: number;
  type: 'auto' | 'manual';
  recognitionConfidence: number;
}

export function FeedingHistory() {
  const [selectedPet, setSelectedPet] = useState<string>('all');
  const [dateRange, setDateRange] = useState<string>('7days');

  const feedingRecords: FeedingRecord[] = [
    { id: 1, petName: 'Whiskers', petType: 'cat', date: '2025-11-27', time: '07:00', amount: 45, type: 'auto', recognitionConfidence: 98 },
    { id: 2, petName: 'Max', petType: 'dog', date: '2025-11-27', time: '08:00', amount: 120, type: 'auto', recognitionConfidence: 99 },
    { id: 3, petName: 'Luna', petType: 'cat', date: '2025-11-27', time: '07:30', amount: 40, type: 'auto', recognitionConfidence: 95 },
    { id: 4, petName: 'Whiskers', petType: 'cat', date: '2025-11-27', time: '12:00', amount: 45, type: 'auto', recognitionConfidence: 97 },
    { id: 5, petName: 'Max', petType: 'dog', date: '2025-11-27', time: '17:00', amount: 120, type: 'auto', recognitionConfidence: 99 },
    { id: 6, petName: 'Whiskers', petType: 'cat', date: '2025-11-27', time: '18:00', amount: 45, type: 'auto', recognitionConfidence: 98 },
    { id: 7, petName: 'Luna', petType: 'cat', date: '2025-11-26', time: '19:30', amount: 40, type: 'manual', recognitionConfidence: 0 },
    { id: 8, petName: 'Whiskers', petType: 'cat', date: '2025-11-26', time: '07:00', amount: 45, type: 'auto', recognitionConfidence: 96 },
  ];

  const weeklyData = [
    { day: 'Mon', Whiskers: 135, Max: 240, Luna: 120 },
    { day: 'Tue', Whiskers: 135, Max: 240, Luna: 120 },
    { day: 'Wed', Whiskers: 135, Max: 240, Luna: 80 },
    { day: 'Thu', Whiskers: 135, Max: 240, Luna: 120 },
    { day: 'Fri', Whiskers: 135, Max: 240, Luna: 120 },
    { day: 'Sat', Whiskers: 135, Max: 240, Luna: 120 },
    { day: 'Sun', Whiskers: 135, Max: 240, Luna: 120 },
  ];

  const monthlyTrend = [
    { month: 'Week 1', total: 3500 },
    { month: 'Week 2', total: 3450 },
    { month: 'Week 3', total: 3600 },
    { month: 'Week 4', total: 3495 },
  ];

  const stats = [
    { label: 'Total Feedings', value: '156', sublabel: 'This month' },
    { label: 'Average Daily', value: '5.2', sublabel: 'Feedings per day' },
    { label: 'Total Food', value: '3.5kg', sublabel: 'This month' },
    { label: 'Recognition Accuracy', value: '97.8%', sublabel: 'Last 30 days' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-foreground">Feeding History</h2>
          <p className="text-muted-foreground">Track and analyze feeding patterns</p>
        </div>
        <div className="flex gap-2">
          <Select value={selectedPet} onValueChange={setSelectedPet}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Filter by pet" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Pets</SelectItem>
              <SelectItem value="whiskers">Whiskers</SelectItem>
              <SelectItem value="max">Max</SelectItem>
              <SelectItem value="luna">Luna</SelectItem>
            </SelectContent>
          </Select>
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Date range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7days">Last 7 days</SelectItem>
              <SelectItem value="30days">Last 30 days</SelectItem>
              <SelectItem value="90days">Last 90 days</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <h3 className="text-foreground">{stat.value}</h3>
                <p className="text-xs text-muted-foreground">{stat.sublabel}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Weekly Consumption by Pet</CardTitle>
            <CardDescription>Daily food intake in grams</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#D7CCC8" />
                <XAxis dataKey="day" stroke="#795548" />
                <YAxis stroke="#795548" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #D7CCC8',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Bar dataKey="Whiskers" fill="#8D6E63" />
                <Bar dataKey="Max" fill="#A1887F" />
                <Bar dataKey="Luna" fill="#BCAAA4" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Monthly Trend</CardTitle>
            <CardDescription>Total food consumption over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#D7CCC8" />
                <XAxis dataKey="month" stroke="#795548" />
                <YAxis stroke="#795548" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #D7CCC8',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="total"
                  stroke="#6D4C41"
                  strokeWidth={2}
                  dot={{ fill: '#6D4C41', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Records */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Feedings</CardTitle>
          <CardDescription>Detailed feeding log</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {feedingRecords.map((record) => (
              <div key={record.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg">
                    <Calendar className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-foreground">{record.petName}</h4>
                      <Badge variant="outline" className="text-xs capitalize">
                        {record.petType}
                      </Badge>
                      {record.type === 'auto' ? (
                        <Badge variant="default" className="text-xs bg-green-600 text-white hover:bg-green-700">
                          Auto
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-xs">
                          Manual
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {record.date} at {record.time} • {record.amount}g
                      {record.type === 'auto' && (
                        <span className="ml-2">
                          • Recognition: {record.recognitionConfidence}%
                        </span>
                      )}
                    </p>
                  </div>
                </div>
                {record.recognitionConfidence > 0 && (
                  <div className="text-right">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 bg-secondary rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${record.recognitionConfidence}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground w-10">
                        {record.recognitionConfidence}%
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Insights */}
      <Card className="bg-secondary/50 border-primary/20">
        <CardContent className="p-6">
          <div className="flex items-start gap-3">
            <TrendingUp className="w-5 h-5 text-primary mt-0.5" />
            <div>
              <h4 className="text-foreground mb-1">Feeding Insights</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Max's food consumption is consistent with recommended daily amounts</li>
                <li>• Whiskers has been eating 5% more than usual this week</li>
                <li>• Luna missed one scheduled feeding on Wednesday</li>
                <li>• Overall recognition accuracy has improved by 2% this month</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
