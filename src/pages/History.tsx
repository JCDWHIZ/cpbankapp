import { useFetchHistory } from "@/hooks/useUser";
import { Card } from "@/components/ui/Card";
import { Loader } from "@/components/ui/Loader";
import { ArrowUpRight, ArrowDownLeft } from "lucide-react";

export const History = () => {
  const { data, isLoading } = useFetchHistory();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "2":
        return "text-success";
      case "0":
        return "text-warning";
      default:
        return "text-danger";
    }
  };
  const getCategory = (category: string) => {
    switch (category) {
      case "transfer":
        return "debit";
      case "recieved":
        return "text-warning";
      default:
        return "text-danger";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "2":
        return "Completed";
      case "0":
        return "Pending";
      default:
        return "Failed";
    }
  };

  return (
    <div className="p-4 space-y-6">
      <div className="pt-4">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">
          Transaction History
        </h1>
        <p className="text-gray-600">View all your transactions</p>
      </div>

      {isLoading ? (
        <Loader />
      ) : (
        <div className="space-y-3">
          {data?.history && data.history.length > 0 ? (
            data.history.map((transaction) => {
              const isSent = true; // Determine based on your logic
              return (
                <Card key={transaction._id} className="p-4">
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        getCategory(transaction.category) === "debit"
                          ? "bg-red-100"
                          : "bg-green-100"
                      }`}
                    >
                      {getCategory(transaction.category) === "debit" ? (
                        <ArrowUpRight className="w-5 h-5 text-red-600" />
                      ) : (
                        <ArrowDownLeft className="w-5 h-5 text-green-600" />
                      )}
                    </div>
                    {/* <div className="flex-1">
                      <p className="font-semibold text-gray-900">
                        {isSent ? transaction. : transaction.senderAccountName}
                      </p>
                      <p className="text-sm text-gray-600">
                        {new Date(transaction.createdAt).toLocaleDateString()}
                      </p>
                    </div> */}
                    <div className="text-right">
                      <p
                        className={`font-bold ${
                          getCategory(transaction.category) === "debit"
                            ? "text-red-600"
                            : "text-green-600"
                        }`}
                      >
                        {getCategory(transaction.category) === "debit"
                          ? "-"
                          : "+"}
                        ₦{transaction.amount.toLocaleString()}
                      </p>
                      <p
                        className={`text-xs ${getStatusColor(
                          transaction.status
                        )}`}
                      >
                        {getStatusText(transaction.status)}
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })
          ) : (
            <Card className="p-8 text-center">
              <p className="text-gray-500">No transactions yet</p>
            </Card>
          )}
        </div>
      )}
    </div>
  );
};
