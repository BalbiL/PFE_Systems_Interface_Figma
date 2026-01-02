import { useState } from 'react';
import { Camera, Bell, Wifi, Shield, Volume2, RefreshCw, Save } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Slider } from './ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';

export function Settings() {
  const [settings, setSettings] = useState({
    facialRecognition: {
      enabled: true,
      confidence: 85,
      retryAttempts: 3,
      timeout: 30,
    },
    notifications: {
      feedingAlerts: true,
      lowFoodWarning: true,
      systemAlerts: true,
      email: 'user@example.com',
      pushEnabled: true,
    },
    device: {
      wifiNetwork: 'Home Network',
      volume: 70,
      timezone: 'America/New_York',
      language: 'en',
    },
    advanced: {
      autoCleanReminder: 7,
      portionCalibration: 100,
      nightMode: false,
      ledBrightness: 80,
    },
  });

  const handleSave = () => {
    // In a real app, this would save to backend
    alert('Settings saved successfully!');
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div>
        <h2 className="text-foreground">Settings</h2>
        <p className="text-muted-foreground">Configure your PetFeeder Pro system</p>
      </div>

      {/* Facial Recognition Settings */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Camera className="w-5 h-5 text-primary" />
            <CardTitle>Facial Recognition</CardTitle>
          </div>
          <CardDescription>Configure AI-powered pet identification</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>Enable Facial Recognition</Label>
              <p className="text-sm text-muted-foreground">
                Use AI to identify pets before dispensing food
              </p>
            </div>
            <Switch
              checked={settings.facialRecognition.enabled}
              onCheckedChange={(checked) =>
                setSettings({
                  ...settings,
                  facialRecognition: { ...settings.facialRecognition, enabled: checked },
                })
              }
            />
          </div>

          <Separator />

          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Recognition Confidence Threshold</Label>
                <span className="text-sm text-muted-foreground">
                  {settings.facialRecognition.confidence}%
                </span>
              </div>
              <Slider
                value={[settings.facialRecognition.confidence]}
                onValueChange={(value) =>
                  setSettings({
                    ...settings,
                    facialRecognition: { ...settings.facialRecognition, confidence: value[0] },
                  })
                }
                min={50}
                max={99}
                step={1}
                className="w-full"
              />
              <p className="text-xs text-muted-foreground">
                Higher values require more certainty before dispensing food
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="retryAttempts">Retry Attempts</Label>
                <Input
                  id="retryAttempts"
                  type="number"
                  value={settings.facialRecognition.retryAttempts}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      facialRecognition: {
                        ...settings.facialRecognition,
                        retryAttempts: parseInt(e.target.value),
                      },
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="timeout">Timeout (seconds)</Label>
                <Input
                  id="timeout"
                  type="number"
                  value={settings.facialRecognition.timeout}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      facialRecognition: {
                        ...settings.facialRecognition,
                        timeout: parseInt(e.target.value),
                      },
                    })
                  }
                />
              </div>
            </div>
          </div>

          <div className="p-4 bg-secondary/50 rounded-lg">
            <h4 className="text-sm mb-2">Training Data</h4>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total face images: 111</p>
                <p className="text-sm text-muted-foreground">Model last trained: 2 days ago</p>
              </div>
              <Button variant="outline" size="sm" className="gap-2">
                <RefreshCw className="w-4 h-4" />
                Retrain Model
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-primary" />
            <CardTitle>Notifications</CardTitle>
          </div>
          <CardDescription>Manage alerts and notifications</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>Feeding Alerts</Label>
              <p className="text-sm text-muted-foreground">
                Get notified when pets are fed
              </p>
            </div>
            <Switch
              checked={settings.notifications.feedingAlerts}
              onCheckedChange={(checked) =>
                setSettings({
                  ...settings,
                  notifications: { ...settings.notifications, feedingAlerts: checked },
                })
              }
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>Low Food Warning</Label>
              <p className="text-sm text-muted-foreground">
                Alert when food level is low
              </p>
            </div>
            <Switch
              checked={settings.notifications.lowFoodWarning}
              onCheckedChange={(checked) =>
                setSettings({
                  ...settings,
                  notifications: { ...settings.notifications, lowFoodWarning: checked },
                })
              }
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>System Alerts</Label>
              <p className="text-sm text-muted-foreground">
                Important system notifications
              </p>
            </div>
            <Switch
              checked={settings.notifications.systemAlerts}
              onCheckedChange={(checked) =>
                setSettings({
                  ...settings,
                  notifications: { ...settings.notifications, systemAlerts: checked },
                })
              }
            />
          </div>

          <Separator />

          <div className="space-y-2">
            <Label htmlFor="email">Email for Notifications</Label>
            <Input
              id="email"
              type="email"
              value={settings.notifications.email}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  notifications: { ...settings.notifications, email: e.target.value },
                })
              }
            />
          </div>
        </CardContent>
      </Card>

      {/* Device Settings */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Wifi className="w-5 h-5 text-primary" />
            <CardTitle>Device Settings</CardTitle>
          </div>
          <CardDescription>Configure device preferences</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="wifiNetwork">WiFi Network</Label>
            <div className="flex gap-2">
              <Input
                id="wifiNetwork"
                value={settings.device.wifiNetwork}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    device: { ...settings.device, wifiNetwork: e.target.value },
                  })
                }
                disabled
              />
              <Button variant="outline">Change</Button>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="volume">
                <div className="flex items-center gap-2">
                  <Volume2 className="w-4 h-4" />
                  Volume
                </div>
              </Label>
              <span className="text-sm text-muted-foreground">
                {settings.device.volume}%
              </span>
            </div>
            <Slider
              value={[settings.device.volume]}
              onValueChange={(value) =>
                setSettings({
                  ...settings,
                  device: { ...settings.device, volume: value[0] },
                })
              }
              min={0}
              max={100}
              step={5}
            />
          </div>

          <Separator />

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="timezone">Timezone</Label>
              <Select
                value={settings.device.timezone}
                onValueChange={(value) =>
                  setSettings({
                    ...settings,
                    device: { ...settings.device, timezone: value },
                  })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="America/New_York">Eastern Time</SelectItem>
                  <SelectItem value="America/Chicago">Central Time</SelectItem>
                  <SelectItem value="America/Denver">Mountain Time</SelectItem>
                  <SelectItem value="America/Los_Angeles">Pacific Time</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="language">Language</Label>
              <Select
                value={settings.device.language}
                onValueChange={(value) =>
                  setSettings({
                    ...settings,
                    device: { ...settings.device, language: value },
                  })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="es">Español</SelectItem>
                  <SelectItem value="fr">Français</SelectItem>
                  <SelectItem value="de">Deutsch</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Advanced Settings */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            <CardTitle>Advanced Settings</CardTitle>
          </div>
          <CardDescription>Fine-tune system behavior</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="cleanReminder">Auto-Clean Reminder (days)</Label>
            <Input
              id="cleanReminder"
              type="number"
              value={settings.advanced.autoCleanReminder}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  advanced: {
                    ...settings.advanced,
                    autoCleanReminder: parseInt(e.target.value),
                  },
                })
              }
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Portion Calibration</Label>
              <span className="text-sm text-muted-foreground">
                {settings.advanced.portionCalibration}%
              </span>
            </div>
            <Slider
              value={[settings.advanced.portionCalibration]}
              onValueChange={(value) =>
                setSettings({
                  ...settings,
                  advanced: { ...settings.advanced, portionCalibration: value[0] },
                })
              }
              min={80}
              max={120}
              step={5}
            />
            <p className="text-xs text-muted-foreground">
              Adjust if portions seem too large or small
            </p>
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>Night Mode</Label>
              <p className="text-sm text-muted-foreground">
                Reduce LED brightness at night (10 PM - 6 AM)
              </p>
            </div>
            <Switch
              checked={settings.advanced.nightMode}
              onCheckedChange={(checked) =>
                setSettings({
                  ...settings,
                  advanced: { ...settings.advanced, nightMode: checked },
                })
              }
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>LED Brightness</Label>
              <span className="text-sm text-muted-foreground">
                {settings.advanced.ledBrightness}%
              </span>
            </div>
            <Slider
              value={[settings.advanced.ledBrightness]}
              onValueChange={(value) =>
                setSettings({
                  ...settings,
                  advanced: { ...settings.advanced, ledBrightness: value[0] },
                })
              }
              min={0}
              max={100}
              step={10}
            />
          </div>
        </CardContent>
      </Card>

      {/* System Info */}
      <Card className="bg-secondary/50">
        <CardContent className="p-6">
          <h4 className="text-foreground mb-3">System Information</h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Firmware Version</p>
              <p className="text-foreground">v2.4.1</p>
            </div>
            <div>
              <p className="text-muted-foreground">Last Updated</p>
              <p className="text-foreground">Nov 15, 2025</p>
            </div>
            <div>
              <p className="text-muted-foreground">Device ID</p>
              <p className="text-foreground">PF-7892-XK</p>
            </div>
            <div>
              <p className="text-muted-foreground">Uptime</p>
              <p className="text-foreground">12 days, 4 hours</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end gap-2">
        <Button variant="outline">Reset to Defaults</Button>
        <Button onClick={handleSave} className="gap-2">
          <Save className="w-4 h-4" />
          Save Settings
        </Button>
      </div>
    </div>
  );
}
