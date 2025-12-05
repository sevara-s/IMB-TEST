import { OrdersTable } from "./components/marshurt-table";
import { Tabs, TabsTrigger, TabsList, TabsContent } from "@/components/ui/tabs";
export default function MarshurtPage() {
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
