import { useState } from 'react';
import { Plus, Clock, Trash2, Power } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface ScheduleItem {
  id: number;
  petId: number;
  petName: string;
  time: string;
  amount: number;
  enabled: boolean;
  type: 'auto' | 'manual';
  days: string[];
}

export function Schedule() {
  const [schedules, setSchedules] = useState<ScheduleItem[]>([
    {
      id: 1,
      petId: 1,
      petName: 'Whiskers',
      time: '07:00',
      amount: 45,
      enabled: true,
      type: 'auto',
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    },
    {
      id: 2,
      petId: 1,
      petName: 'Whiskers',
      time: '12:00',
      amount: 45,
      enabled: true,
      type: 'auto',
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    },
    {
      id: 3,
      petId: 1,
      petName: 'Whiskers',
      time: '18:00',
      amount: 45,
      enabled: true,
      type: 'auto',
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    },
    {
      id: 4,
      petId: 2,
      petName: 'Max',
      time: '08:00',
      amount: 120,
      enabled: true,
      type: 'auto',
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    },
    {
      id: 5,
      petId: 2,
      petName: 'Max',
      time: '17:00',
      amount: 120,
      enabled: true,
      type: 'auto',
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    },
    {
      id: 6,
      petId: 3,
      petName: 'Luna',
      time: '07:30',
      amount: 40,
      enabled: false,
      type: 'auto',
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    },
  ]);

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [autoFeedingEnabled, setAutoFeedingEnabled] = useState(true);

  const toggleSchedule = (id: number) => {
    setSchedules(
      schedules.map((schedule) =>
        schedule.id === id ? { ...schedule, enabled: !schedule.enabled } : schedule
      )
    );
  };

  const deleteSchedule = (id: number) => {
    setSchedules(schedules.filter((schedule) => schedule.id !== id));
  };

  const handleManualFeed = (petName: string) => {
    // In a real app, this would trigger the dispenser
    alert(`Manual feeding triggered for ${petName}`);
  };

  const pets = [
    { id: 1, name: 'Whiskers' },
    { id: 2, name: 'Max' },
    { id: 3, name: 'Luna' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-foreground">Feeding Schedule</h2>
          <p className="text-muted-foreground">Manage automatic and manual feeding schedules</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Add Schedule
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Add Feeding Schedule</DialogTitle>
              <DialogDescription>
                Create a new automatic feeding schedule for your pet.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="pet">Select Pet</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a pet" />
                  </SelectTrigger>
                  <SelectContent>
                    {pets.map((pet) => (
                      <SelectItem key={pet.id} value={pet.id.toString()}>
                        {pet.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="time">Time</Label>
                  <Input id="time" type="time" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="amount">Amount (g)</Label>
                  <Input id="amount" type="number" placeholder="50" />
                </div>
              </div>
              <div className="grid gap-2">
                <Label>Repeat on</Label>
                <div className="flex flex-wrap gap-2">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                    <Button
                      key={day}
                      variant="outline"
                      size="sm"
                      className="w-14"
                    >
                      {day}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setIsAddDialogOpen(false)}>Add Schedule</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Auto Feeding Toggle */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Power className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="text-foreground">Automatic Feeding</h4>
                <p className="text-sm text-muted-foreground">
                  {autoFeedingEnabled ? 'System is active' : 'System is paused'}
                </p>
              </div>
            </div>
            <Switch
              checked={autoFeedingEnabled}
              onCheckedChange={setAutoFeedingEnabled}
            />
          </div>
        </CardContent>
      </Card>

      {/* Manual Feeding */}
      <Card>
        <CardHeader>
          <CardTitle>Manual Feeding</CardTitle>
          <CardDescription>Dispense food immediately</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {pets.map((pet) => (
              <div key={pet.id} className="p-4 border border-border rounded-lg">
                <h4 className="text-foreground mb-3">{pet.name}</h4>
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => handleManualFeed(pet.name)}
                    >
                      Small (30g)
                    </Button>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => handleManualFeed(pet.name)}
                    >
                      Medium (50g)
                    </Button>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => handleManualFeed(pet.name)}
                    >
                      Large (80g)
                    </Button>
                  </div>
                  <Button
                    size="sm"
                    className="w-full"
                    onClick={() => handleManualFeed(pet.name)}
                  >
                    Custom Amount
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Schedule List */}
      <Card>
        <CardHeader>
          <CardTitle>Automatic Schedules</CardTitle>
          <CardDescription>Configure recurring feeding times</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {schedules.map((schedule) => (
              <div
                key={schedule.id}
                className={`p-4 border border-border rounded-lg transition-opacity ${
                  !schedule.enabled ? 'opacity-50' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-lg">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-foreground">{schedule.petName}</h4>
                        <Badge variant="outline" className="text-xs">
                          {schedule.type}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {schedule.time} • {schedule.amount}g
                      </p>
                      <div className="flex gap-1 mt-2">
                        {schedule.days.map((day) => (
                          <span
                            key={day}
                            className="text-xs px-2 py-0.5 bg-secondary rounded"
                          >
                            {day}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={schedule.enabled}
                      onCheckedChange={() => toggleSchedule(schedule.id)}
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => deleteSchedule(schedule.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Smart Feeding Info */}
      <Card className="bg-secondary/50 border-primary/20">
        <CardContent className="p-6">
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-primary mt-0.5" />
            <div>
              <h4 className="text-foreground mb-1">Smart Feeding Mode</h4>
              <p className="text-sm text-muted-foreground">
                When enabled, the dispenser uses facial recognition to identify your pet and automatically
                dispense the scheduled amount. You can override schedules with manual feeding at any time.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
