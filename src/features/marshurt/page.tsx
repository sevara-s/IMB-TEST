import { OrdersTable } from "./components/marshurt-table";
import { Tabs, TabsTrigger, TabsList, TabsContent } from "@/components/ui/tabs";

import AddTruckModal from "./components/modals";
 


export default function MarshurtPage() {
 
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
          <AddTruckModal onAddTruck={function (): void {
              throw new Error("Function not implemented.");
            } }/>
        
          </TabsContent>

          <TabsContent value="buyurtmalar-list">
            <OrdersTable />
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}
