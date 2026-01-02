import { Activity, Battery, Wifi, AlertCircle, Zap } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Dashboard() {
  const stats = [
    { label: 'Today\'s Feedings', value: '8', change: '+2 from yesterday', icon: Activity },
    { label: 'Active Pets', value: '3', change: '2 cats, 1 dog', icon: Activity },
    { label: 'Food Level', value: '76%', change: 'Refill in 4 days', icon: Battery },
    { label: 'System Status', value: 'Online', change: 'All systems normal', icon: Wifi },
  ];

  const recentActivity = [
    {
      id: 1,
      pet: 'Whiskers',
      type: 'Cat',
      time: '2 minutes ago',
      amount: '50g',
      image: 'https://images.unsplash.com/photo-1762006496712-30db6d0b5c30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjBlYXRpbmclMjBmb29kJTIwYm93bHxlbnwxfHx8fDE3NjQxNjM5NDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      status: 'success',
    },
    {
      id: 2,
      pet: 'Max',
      type: 'Dog',
      time: '1 hour ago',
      amount: '120g',
      image: 'https://images.unsplash.com/photo-1695023267130-c5bcdfd151d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBlYXRpbmclMjBmb29kJTIwYm93bHxlbnwxfHx8fDE3NjQxNjM5MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      status: 'success',
    },
    {
      id: 3,
      pet: 'Luna',
      type: 'Cat',
      time: '3 hours ago',
      amount: '45g',
      image: 'https://images.unsplash.com/photo-1762006496712-30db6d0b5c30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjBlYXRpbmclMjBmb29kJTIwYm93bHxlbnwxfHx8fDE3NjQxNjM5NDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      status: 'success',
    },
    {
      id: 4,
      pet: 'Shadow',
      type: 'Cat',
      time: '5 hours ago',
      amount: '0g',
      image: 'https://images.unsplash.com/photo-1762006496712-30db6d0b5c30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjBlYXRpbmclMjBmb29kJTIwYm93bHxlbnwxfHx8fDE3NjQxNjM5NDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      status: 'skipped',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <h3 className="text-foreground">{stat.value}</h3>
                    <p className="text-xs text-muted-foreground">{stat.change}</p>
                  </div>
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Dispenser Status */}
      <Card>
        <CardHeader>
          <CardTitle>Dispenser Status</CardTitle>
          <CardDescription>Real-time system monitoring</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-secondary rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                  <Zap className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h4 className="text-foreground">Facial Recognition</h4>
                  <p className="text-sm text-muted-foreground">Active and monitoring</p>
                </div>
              </div>
              <Badge variant="default" className="bg-green-600 text-white hover:bg-green-700">
                Active
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 border border-border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Battery className="w-4 h-4 text-primary" />
                  <span className="text-sm text-muted-foreground">Food Container</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-foreground">76%</span>
                  <span className="text-xs text-muted-foreground">~2.3kg remaining</span>
                </div>
                <div className="mt-2 h-2 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: '76%' }} />
                </div>
              </div>

              <div className="p-4 border border-border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Wifi className="w-4 h-4 text-primary" />
                  <span className="text-sm text-muted-foreground">Connection</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-foreground">Excellent</span>
                  <span className="text-xs text-muted-foreground">-45 dBm</span>
                </div>
                <div className="mt-2 flex gap-1">
                  {[1, 2, 3, 4].map((bar) => (
                    <div
                      key={bar}
                      className="flex-1 bg-primary rounded-sm"
                      style={{ height: `${bar * 6}px` }}
                    />
                  ))}
                </div>
              </div>

              <div className="p-4 border border-border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Activity className="w-4 h-4 text-primary" />
                  <span className="text-sm text-muted-foreground">Recognition Rate</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-foreground">98.5%</span>
                  <span className="text-xs text-muted-foreground">Last 24h</span>
                </div>
                <div className="mt-2 h-2 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: '98.5%' }} />
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Latest feeding events detected by facial recognition</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center gap-4 p-4 border border-border rounded-lg">
                <ImageWithFallback
                  src={activity.image}
                  alt={activity.pet}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-foreground">{activity.pet}</h4>
                    <Badge variant="outline">{activity.type}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{activity.time}</p>
                </div>
                <div className="text-right">
                  <p className="text-foreground">{activity.amount}</p>
                  {activity.status === 'success' ? (
                    <Badge variant="default" className="bg-green-600 text-white hover:bg-green-700">
                      Fed
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="text-muted-foreground">
                      Skipped
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Alerts */}
      <Card className="border-amber-200 bg-amber-50/50">
        <CardContent className="p-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5" />
            <div>
              <h4 className="text-amber-900">Reminder: Clean Dispenser</h4>
              <p className="text-sm text-amber-700 mt-1">
                It's been 6 days since the last cleaning. Regular maintenance ensures optimal facial recognition performance.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
