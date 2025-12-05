import { OrdersTable } from "./components/marshurt-table";
import { Tabs, TabsTrigger, TabsList, TabsContent } from "@/components/ui/tabs";
import ReusableModal from "./components/modals";

interface OrderFormData {
  name: string;
  email: string;
}


export default function MarshurtPage() {
  const handleModalSubmit = (data: OrderFormData) => {
    console.log("Form submitted:", data);
  };
  return (
    <>
      <div className="flex flex-col gap-6">
        <Tabs defaultValue="buyurtmalar-list">
          <TabsList>
            <TabsTrigger value="buyurtmalar">Marshurtlar</TabsTrigger>
            <TabsTrigger value="buyurtmalar-list">
              Marshurtlar jadvali
            </TabsTrigger>
          </TabsList>

          <TabsContent value="buyurtmalar">
            <ReusableModal
              title="Add New Order"
              triggerText="Open Add Order Modal"
              onSubmit={handleModalSubmit}
            />
          </TabsContent>

          <TabsContent value="buyurtmalar-list">
            <OrdersTable />
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}
