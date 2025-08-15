import { Button } from '@/components/ui/button';
import { LogIn } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function AdminButton() {
  const navigate = useNavigate();

  return (
    <Button
      onClick={() => navigate('/admin')}
      variant="outline"
      className="shadow-md"
    >
      <LogIn className="h-4 w-4 mr-2" />
      Login Admin
    </Button>
  );
}