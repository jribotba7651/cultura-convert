import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';

export default function AdminAccessUnavailable() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="flex flex-col items-center justify-center py-32 text-center px-4">
        <p className="text-lg font-medium text-foreground">Acceso no disponible</p>
        <p className="text-sm text-muted-foreground mt-2 max-w-md">
          No se pudo verificar tu rol de administrador. Si el problema continúa, vuelve a iniciar sesión.
        </p>
        <Button className="mt-4" variant="outline" onClick={() => window.location.reload()}>
          Reintentar
        </Button>
      </div>
    </div>
  );
}