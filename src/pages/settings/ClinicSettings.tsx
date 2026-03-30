import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { defaultClinicSettings, type ClinicSettings as ClinicSettingsType } from "@/lib/mock-data-dental";
import { Building2, Clock, Bell, Receipt } from "lucide-react";

const STORAGE_KEY = "clinicos-settings";

export default function ClinicSettings() {
  const { toast } = useToast();
  const [settings, setSettings] = useState<ClinicSettingsType>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : defaultClinicSettings;
  });

  const update = <K extends keyof ClinicSettingsType>(key: K, value: ClinicSettingsType[K]) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const updateWorkingHour = (index: number, field: string, value: string | boolean) => {
    setSettings(prev => ({
      ...prev,
      workingHours: prev.workingHours.map((wh, i) => i === index ? { ...wh, [field]: value } : wh),
    }));
  };

  const handleSave = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    toast({ title: "Settings saved", description: "Your clinic settings have been updated." });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Clinic Settings</h1>
        <p className="text-muted-foreground text-sm">Configure your clinic profile, billing, and preferences</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Clinic Profile */}
        <Card>
          <CardHeader className="pb-4">
            <div className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-primary" />
              <CardTitle className="text-base">Clinic Profile</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label>Clinic Name</Label>
              <Input value={settings.clinicName} onChange={e => update("clinicName", e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label>Address</Label>
              <Input value={settings.address} onChange={e => update("address", e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Phone</Label>
                <Input value={settings.phone} onChange={e => update("phone", e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Email</Label>
                <Input value={settings.email} onChange={e => update("email", e.target.value)} />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>GSTIN</Label>
              <Input value={settings.gstin} onChange={e => update("gstin", e.target.value)} />
            </div>
          </CardContent>
        </Card>

        {/* Billing Defaults */}
        <Card>
          <CardHeader className="pb-4">
            <div className="flex items-center gap-2">
              <Receipt className="h-5 w-5 text-primary" />
              <CardTitle className="text-base">Billing Defaults</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1.5">
                <Label>GST Rate (%)</Label>
                <Input type="number" value={settings.defaultGstRate} onChange={e => update("defaultGstRate", Number(e.target.value))} />
              </div>
              <div className="space-y-1.5">
                <Label>Currency</Label>
                <Input value={settings.currencySymbol} onChange={e => update("currencySymbol", e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Invoice Prefix</Label>
                <Input value={settings.invoicePrefix} onChange={e => update("invoicePrefix", e.target.value)} />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Working Hours */}
        <Card>
          <CardHeader className="pb-4">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              <CardTitle className="text-base">Working Hours</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {settings.workingHours.map((wh, i) => (
              <div key={wh.day} className="flex items-center gap-3">
                <Switch checked={wh.enabled} onCheckedChange={v => updateWorkingHour(i, "enabled", v)} />
                <span className="w-24 text-sm font-medium text-foreground">{wh.day}</span>
                {wh.enabled ? (
                  <>
                    <Input type="time" value={wh.open} onChange={e => updateWorkingHour(i, "open", e.target.value)} className="w-28" />
                    <span className="text-muted-foreground text-xs">to</span>
                    <Input type="time" value={wh.close} onChange={e => updateWorkingHour(i, "close", e.target.value)} className="w-28" />
                  </>
                ) : (
                  <span className="text-sm text-muted-foreground">Closed</span>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader className="pb-4">
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-primary" />
              <CardTitle className="text-base">Notification Preferences</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {(["sms", "whatsapp", "email"] as const).map(channel => (
              <div key={channel} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground capitalize">{channel === "whatsapp" ? "WhatsApp" : channel.toUpperCase()} Reminders</p>
                  <p className="text-xs text-muted-foreground">Send appointment reminders via {channel}</p>
                </div>
                <Switch
                  checked={settings.notifications[channel]}
                  onCheckedChange={v => update("notifications", { ...settings.notifications, [channel]: v })}
                />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end">
        <Button onClick={handleSave} className="px-8">Save Settings</Button>
      </div>
    </div>
  );
}
