import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useSession } from "../../context/SessionContext";
import supabase from "../../supabase";

const SignUpPage = () => {
  const { session } = useSession();
  if (session) return <Navigate to="/dashboard" />;

  const [status, setStatus] = useState("");
  const [formValues, setFormValues] = useState({ email: "", password: "" });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormValues({ ...formValues, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("Creating account...");
    const { error } = await supabase.auth.signUp({
      email: formValues.email,
      password: formValues.password,
    });
    if (error) {
      alert(error.message);
      setStatus("");
    } else {
      setStatus("Account created! Check your email to confirm your account.");
    }
  };

  return (
    <main className="min-h-screen bg-base-100 flex items-center justify-center px-4">
      <div className="card w-full max-w-md bg-base-200 shadow-xl border-t-4 border-primary">
        <div className="card-body gap-4">
          <h1 className="text-2xl font-bold text-center text-base-content" style={{ fontFamily: "Montserrat, sans-serif" }}>
            Self Programming
          </h1>
          <p className="text-center text-accent/80 text-sm">Rewrite the Operating System.</p>
          <div className="divider my-0" />
          <h2 className="text-xl font-semibold text-base-content">Create Account</h2>
          <p className="text-xs text-base-content/50">Demo app — please don't use your real email or password.</p>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <input
              name="email"
              onChange={handleInputChange}
              type="email"
              placeholder="Email"
              required
              className="input input-bordered w-full"
            />
            <input
              name="password"
              onChange={handleInputChange}
              type="password"
              placeholder="Password"
              required
              className="input input-bordered w-full"
            />
            <button type="submit" className="btn btn-primary w-full mt-1">
              Create Account
            </button>
          </form>
          {status && (
            <div className="alert alert-success text-sm">
              <span>{status}</span>
            </div>
          )}
          <Link to="/auth/sign-in" className="text-center text-sm text-primary hover:underline">
            Already have an account? Sign In
          </Link>
        </div>
      </div>
    </main>
  );
};

export default SignUpPage;
