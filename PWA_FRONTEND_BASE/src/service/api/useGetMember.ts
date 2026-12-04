import { useCallback, useEffect, useState } from "react";

interface Member {
  taxNumber?: string;
  photo?: string;
}

interface MemberResponse {
  taxNumber?: string;
  photo?: string;
}

interface Service {
  (userId: string): Promise<MemberResponse>;
}

export const useGetMember = (service: Service, userId: string) => {
  const [isError, setError] = useState(false);
  const [isLoading, setLoading] = useState(false);
  const [member, setMember] = useState<Member>({});

  const fetchingData = useCallback(() => {
    if (userId) {
      setLoading(true);

      service(userId)
        .then((response) => setMember(response))
        .catch((error) => {
          setError(error);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [service, userId]);

  useEffect(() => {
    fetchingData();
  }, [fetchingData]);

  return {
    member,
    isError,
    isLoading,
    load: fetchingData,
  };
};
