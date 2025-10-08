import { useState } from "react";
import {
  useFetchBeneficiaries,
  useAddBeneficiary,
  useRemoveBeneficiary,
} from "@/hooks/useUser";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { Loader } from "@/components/ui/Loader";
import { Toast } from "@/components/ui/Toast";
import { UserPlus, User } from "lucide-react";

export const Beneficiaries = () => {
  const { data, isLoading } = useFetchBeneficiaries();
  const { mutate: addBeneficiary, isPending } = useAddBeneficiary();
  const { mutate: removeBeneficiary } = useRemoveBeneficiary();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    beneficiaryAccountNumber: "",
    beneficiaryAccountName: "",
  });
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const handleremoveBeneficiary = (beneficiaryId: string) => {
    // Implement remove beneficiary logic here
    removeBeneficiary(beneficiaryId, {
      onSuccess: (data) => {
        setToast({ message: data.message, type: "success" });
      },
      onError: (error: any) => {
        setToast({
          message:
            error.response?.data?.message || "Failed to remove beneficiary",
          type: "error",
        });
      },
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addBeneficiary(
      {
        beneficiaryAccountNumber: Number(formData.beneficiaryAccountNumber),
        beneficiaryAccountName: formData.beneficiaryAccountName,
      },
      {
        onSuccess: (data) => {
          setToast({ message: data.message, type: "success" });
          setFormData({
            beneficiaryAccountNumber: "",
            beneficiaryAccountName: "",
          });
          setShowForm(false);
        },
        onError: (error: any) => {
          setToast({
            message:
              error.response?.data?.message || "Failed to add beneficiary",
            type: "error",
          });
        },
      }
    );
  };

  return (
    <div className="p-4 space-y-6">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <div className="pt-4 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">
            Beneficiaries
          </h1>
          <p className="text-gray-600">Saved recipients</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)} size="sm">
          <UserPlus className="w-4 h-4" />
        </Button>
      </div>

      {showForm && (
        <Card className="p-6">
          <h3 className="font-semibold text-gray-900 mb-4">
            Add New Beneficiary
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Account Number"
              name="beneficiaryAccountNumber"
              placeholder="beneficiaryAccountNumber"
              type="number"
              value={formData.beneficiaryAccountNumber}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  beneficiaryAccountNumber: e.target.value,
                })
              }
              required
            />
            <Input
              label="Account Name"
              name="beneficiaryAccountName"
              placeholder="beneficiaryAccountName"
              value={formData.beneficiaryAccountName}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  beneficiaryAccountName: e.target.value,
                })
              }
              required
            />
            <div className="flex gap-2">
              <Button type="submit" isLoading={isPending}>
                Add
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}

      {isLoading ? (
        <Loader />
      ) : (
        <div className="space-y-3">
          {data?.beneficiaries && data.beneficiaries.length > 0 ? (
            data.beneficiaries.map((beneficiary) => (
              <Card
                key={beneficiary._id}
                className="p-4 flex items-center gap-4"
              >
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-accent" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">
                    {beneficiary.fullName}
                  </p>
                  <p className="text-sm text-gray-600">
                    {beneficiary.phoneNumber}
                  </p>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleremoveBeneficiary(beneficiary._id)}
                >
                  Remove
                </Button>
              </Card>
            ))
          ) : (
            <Card className="p-8 text-center">
              <p className="text-gray-500">No beneficiaries saved yet</p>
            </Card>
          )}
        </div>
      )}
    </div>
  );
};
