import ReusableModal from "./modals";
interface OrderFormData {
  name: string;
  email: string;
}

export default function BuyurtmalarPage() {
  const handleModalSubmit = (data: OrderFormData) => {
    console.log("Form submitted:", data);

  };

  return (
    <div className="p-6">
      <ReusableModal
        title="Add New Order"
        triggerText="Open Add Order Modal"
        onSubmit={handleModalSubmit}
      />
    </div>
  );
}
