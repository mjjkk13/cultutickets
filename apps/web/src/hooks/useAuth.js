import { useEffect, useState } from 'react';
import { api, auth } from '../services/api';

export default function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // verificar token al montar
  useEffect(() => {
    const token = auth.get();
    if (!token) {
      setLoading(false);
      return;
    }

    api.get('/auth/me')
      .then(r => setUser(r.data.user))
      .catch(() => {
        // si token expiró, limpiar sesión
        auth.clear();
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  return { user, setUser, loading };
}
