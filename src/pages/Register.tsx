import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useRegister } from "@/hooks/useAuth";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Toast } from "@/components/ui/Toast";
import { UserPlus } from "lucide-react";

export const Register = () => {
  const navigate = useNavigate();
  const { mutate: register, isPending } = useRegister();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    pin: "",
    phoneNumber: "",
    bvnNumber: "",
    dateOfBirth: "",
    address: "",
    stateOfOrgin: "",
  });
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    register(
      {
        ...formData,
        phoneNumber: Number(formData.phoneNumber),
        bvnNumber: Number(formData.bvnNumber),
      },
      {
        onSuccess: () => {
          setToast({
            message: "Registration successful! Please login.",
            type: "success",
          });
          setTimeout(() => navigate("/login"), 2000);
        },
        onError: (error: any) => {
          setToast({
            message: error.response?.data?.message || "Registration failed",
            type: "error",
          });
        },
      }
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <div className="max-w-md mx-auto">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-accent rounded-full mb-4">
            <UserPlus className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Create Account
          </h1>
          <p className="text-gray-600">Join CpBank today</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Full Name"
              name="fullName"
              placeholder="fullname"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
            <Input
              label="Email"
              name="email"
              type="email"
              placeholder="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <Input
              label="Password"
              name="password"
              placeholder="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
            <Input
              label="PIN (4 digits)"
              name="pin"
              type="password"
              placeholder="pin"
              maxLength={4}
              value={formData.pin}
              onChange={handleChange}
              required
            />
            <Input
              label="Phone Number"
              name="phoneNumber"
              placeholder="phoneNumber"
              type="tel"
              value={formData.phoneNumber}
              onChange={handleChange}
              required
            />
            <Input
              label="BVN Number"
              name="bvnNumber"
              placeholder="bvnNumber"
              type="number"
              value={formData.bvnNumber}
              onChange={handleChange}
              required
            />
            <Input
              label="Date of Birth"
              name="dateOfBirth"
              type="date"
              value={formData.dateOfBirth}
              onChange={handleChange}
              required
            />
            <Input
              label="Address"
              name="address"
              placeholder="address"
              value={formData.address}
              onChange={handleChange}
              required
            />
            <Input
              label="State of Origin"
              placeholder="Address"
              name="stateOfOrgin"
              value={formData.stateOfOrgin}
              onChange={handleChange}
              required
            />

            <Button type="submit" className="w-full" isLoading={isPending}>
              Create Account
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-accent font-medium hover:underline"
            >
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
