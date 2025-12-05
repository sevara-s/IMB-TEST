import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { OrdersTable } from "../components/buyurtmalar-table";
export default function BuyurtmalarPage() {
  return (
    <>
      <div className="flex flex-col gap-6">
        <Tabs defaultValue="buyurtmalar-list">
          <TabsList>
            <TabsTrigger value="buyurtmalar">Buyurtmalar</TabsTrigger>
            <TabsTrigger value="buyurtmalar-list">
              Buyurtmalar jadvali
            </TabsTrigger>
          </TabsList>

          <TabsContent value="buyurtmalar"></TabsContent>

          <TabsContent value="buyurtmalar-list">
            <OrdersTable />
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}
