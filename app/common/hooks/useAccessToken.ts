import {useState, useEffect} from 'react';
import {TYPES, container} from '@app/common/inversify.config';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';

const authTokenManagementService = container.get<AuthTokenManagementService>(
  TYPES.AuthTokenManagementService,
);

export default function useAccessToken() {
  const [tokenString, setTokenString] = useState<string | null>(null);

  useEffect(() => {
    const fetchToken = async () => {
      const token = await authTokenManagementService.validateAndRefreshToken();
      setTokenString(token);
    };

    fetchToken();
  }, []);

  return {tokenString};
}
