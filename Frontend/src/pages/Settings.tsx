import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { toggleTheme } from '../store/slices/themeSlice';
import { Button, Card, CardContent, CardHeader, Input } from '../components/ui';
import { Moon, Sun, Monitor, Bell, Shield, Wallet } from 'lucide-react';

export default function Settings() {
  const theme = useSelector((state: RootState) => state.theme);
  const dispatch = useDispatch();

  return (
    <div className="flex-1 bg-slate-50 dark:bg-[#0f172a] text-slate-900 dark:text-slate-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Settings</h1>
          <p className="text-slate-500">Manage your preferences, profile, and account settings.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Settings Sidebar nav (mocked) */}
          <div className="space-y-1">
            <Button variant="ghost" className="w-full justify-start bg-slate-200/50 dark:bg-slate-800 font-medium">
              <Monitor className="w-4 h-4 mr-2" /> General
            </Button>
            <Button variant="ghost" className="w-full justify-start text-slate-600 dark:text-slate-400">
              <Bell className="w-4 h-4 mr-2" /> Notifications
            </Button>
            <Button variant="ghost" className="w-full justify-start text-slate-600 dark:text-slate-400">
              <Shield className="w-4 h-4 mr-2" /> Privacy & Security
            </Button>
            <Button variant="ghost" className="w-full justify-start text-slate-600 dark:text-slate-400">
              <Wallet className="w-4 h-4 mr-2" /> Billing
            </Button>
          </div>

          <div className="md:col-span-3 space-y-6">
            <Card>
              <CardHeader>
                <h3 className="font-bold text-lg">Appearance</h3>
                <p className="text-sm text-slate-500">Customize how AI Audit Pro looks on your device.</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between border border-slate-200 dark:border-slate-800 rounded-lg p-4 bg-[hsl(var(--card))] dark:bg-slate-800/80">
                  <div className="space-y-0.5">
                    <label className="text-base font-medium">Dark Mode</label>
                    <p className="text-sm text-slate-500">Switch between light and dark themes.</p>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => dispatch(toggleTheme())}>
                    {theme === 'dark' ? <Moon className="w-4 h-4 mr-2" /> : <Sun className="w-4 h-4 mr-2" />}
                    {theme === 'dark' ? 'Dark theme' : 'Light theme'}
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h3 className="font-bold text-lg">My Profile</h3>
                <p className="text-sm text-slate-500">Update your personal information.</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">First name</label>
                    <Input defaultValue="Alex" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Last name</label>
                    <Input defaultValue="Smith" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email address</label>
                  <Input defaultValue="alex.smith@example.com" type="email" />
                </div>
                <div className="pt-4 flex justify-end">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">Save Changes</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
