import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_BACKEND_URL,
});

// Auth utilities and hooks
export const useAuth = () => {
  return {
    user: authClient.useSession().data?.user,
    session: authClient.useSession().data,
    isLoading: authClient.useSession().isPending,
    signOut: () => authClient.signOut(),
    updateUser: (data: { name?: string; image?: string; phone?: string; address?: string; city?: string; pincode?: string }) => authClient.updateUser(data),

    signIn: {
      email: (data: { email: string; password: string; callbackURL?: string }) =>
        authClient.signIn.email(data),
      social: (data: { provider: string; callbackURL?: string }) =>
        authClient.signIn.social(data),
    },
    signUp: {
      email: (data: { email: string; password: string; name: string; callbackURL?: string }) =>
        authClient.signUp.email(data),
    },
  };
};

// Auth components
export const SignInButton = ({
  provider,
  children,
  className = "",
  email,
  password,
  callbackURL = "/dashboard",
  ...props
}: {
  provider: "email" | "google";
  children: React.ReactNode;
  className?: string;
  email?: string;
  password?: string;
  callbackURL?: string;
  [key: string]: any;
}) => {
  const handleSignIn = async () => {
    if (provider === "google") {
      await authClient.signIn.social({
        provider: "google",
        callbackURL,
      });
    } else if (provider === "email" && email && password) {
      await authClient.signIn.email({
        email,
        password,
        callbackURL,
      });
    }
  };

  return (
    <button
      onClick={handleSignIn}
      className={className}
      {...props}
    >
      {children}
    </button>
  );
};

export const SignOutButton = ({
  children,
  className = "",
  ...props
}: {
  children: React.ReactNode;
  className?: string;
  [key: string]: any;
}) => {
  const handleSignOut = async () => {
    await authClient.signOut();
  };

  return (
    <button
      onClick={handleSignOut}
      className={className}
      {...props}
    >
      {children}
    </button>
  );
};
