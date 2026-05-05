import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import useAuthStore from "../store/useAuthStore";

export default function AuthSuccess() {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  const { setToken, fetchUser } = useAuthStore();

  useEffect(() => {
    const login = async () => {
      const token = params.get("token");

      if (!token) {
        navigate("/login");
        return;
      }

      setToken(token);
      await fetchUser();

      navigate("/onboarding");
    };

    login();
  }, []);

  return (
    <div className="grid min-h-screen place-items-center text-xl">
      Signing you in...
    </div>
  );
}
