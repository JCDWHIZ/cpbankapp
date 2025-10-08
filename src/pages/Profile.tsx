import { useLogout } from '@/hooks/useAuth';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { User, Mail, Phone, MapPin, LogOut } from 'lucide-react';

export const Profile = () => {
  const logout = useLogout();

  return (
    <div className="p-4 space-y-6">
      <div className="pt-4">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Profile</h1>
        <p className="text-gray-600">Manage your account</p>
      </div>

      <Card variant="gradient" className="p-6 text-center">
        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
          <User className="w-10 h-10 text-accent" />
        </div>
        <h2 className="text-xl font-bold text-white mb-1">John Doe</h2>
        <p className="text-white/80">Account: ••••••1234</p>
      </Card>

      <Card className="p-6 space-y-4">
        <div className="flex items-center gap-3">
          <Mail className="w-5 h-5 text-gray-400" />
          <div>
            <p className="text-sm text-gray-600">Email</p>
            <p className="font-medium text-gray-900">john.doe@example.com</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <Phone className="w-5 h-5 text-gray-400" />
          <div>
            <p className="text-sm text-gray-600">Phone</p>
            <p className="font-medium text-gray-900">+234 123 456 7890</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <MapPin className="w-5 h-5 text-gray-400" />
          <div>
            <p className="text-sm text-gray-600">Address</p>
            <p className="font-medium text-gray-900">123, Walk Street, USA</p>
          </div>
        </div>
      </Card>

      <Button
        onClick={logout}
        variant="outline"
        className="w-full text-danger border-danger hover:bg-danger hover:text-white"
      >
        <span className="flex items-center justify-center gap-2">
          <LogOut className="w-5 h-5" />
          Logout
        </span>
      </Button>
    </div>
  );
};
