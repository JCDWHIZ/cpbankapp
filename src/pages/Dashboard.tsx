import { Link } from "react-router-dom";
import { Card } from "@/components/ui/Card";
import { Send, Users, Clock, TrendingUp } from "lucide-react";
import { useFindAccountDetails } from "@/hooks/useUser";

export const Dashboard = () => {
  const quickActions = [
    { icon: Send, label: "Transfer", to: "/transfer", color: "bg-blue-500" },
    {
      icon: Users,
      label: "Beneficiaries",
      to: "/beneficiaries",
      color: "bg-green-500",
    },
    { icon: Clock, label: "History", to: "/history", color: "bg-purple-500" },
    {
      icon: TrendingUp,
      label: "Analytics",
      to: "/profile",
      color: "bg-orange-500",
    },
  ];

  const { data } = useFindAccountDetails();

  return (
    <div className="p-4 space-y-6">
      <div className="pt-4">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">
          Welcome Back! {data?.user.fullName}
        </h1>
        <p className="text-gray-600">Manage your finances with ease</p>
      </div>

      <Card variant="gradient" className="p-6">
        <div className="">
          <div className="">
            <p>GamePoints: {data?.user.gamePoints || 0}</p>
          </div>
          <p className="text-sm mb-2">Available Balance</p>
          <p>tier: {data?.user.tier}</p>
        </div>
        <h2 className="text-4xl font-bold mb-4">
          ₦{data?.user.accountBalance?.toLocaleString()}
        </h2>
        <div className="flex gap-2 text-sm ">
          <span>Account: {data?.user.phoneNumber}</span>
        </div>
      </Card>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Quick Actions
        </h3>
        <div className="grid grid-cols-2 gap-4">
          {quickActions.map(({ icon: Icon, label, to, color }) => (
            <Link key={to} to={to}>
              <Card className="p-4 hover:shadow-lg transition-shadow">
                <div
                  className={`w-12 h-12 ${color} rounded-full flex items-center justify-center mb-3`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <p className="font-medium text-gray-900">{label}</p>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Recent Transactions
        </h3>
        <Card className="p-4">
          <p className="text-center text-gray-500 py-8">
            No recent transactions
          </p>
        </Card>
      </div>
    </div>
  );
};
