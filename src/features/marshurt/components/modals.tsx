"use client";

 
import Modal from "@/components/generics/modal";
import { Button } from "@/components/ui/button";
import { Truck } from "lucide-react";

interface AddTruckModalProps {
  onAddTruck: (truckData: Record<string, string>) => void;
}

export default function AddTruckModal({ onAddTruck }: AddTruckModalProps) {
  const truckInputs = [
    {
      id: "plateNumber",
      label: "Plate Number",
      type: "text" as const,
      placeholder: "01-A123BC",
      required: true,
    },
    {
      id: "driverName",
      label: "Driver Name",
      type: "text" as const,
      placeholder: "John Doe",
      required: true,
    },
    {
      id: "phone",
      label: "Phone Number",
      type: "tel" as const,
      placeholder: "+998 90 123 4567",
    },
    {
      id: "capacity",
      label: "Capacity (tons)",
      type: "number" as const,
      placeholder: "20",
    },
  ];

  const handleSubmit = (data: Record<string, string>) => {
    // Call the parent function with truck data
    onAddTruck(data);
    console.log("Truck added:", data);
  };

  return (
    <Modal
      triggerButton={
        <Button className="flex items-center gap-2">
          <Truck className="w-4 h-4" />
          Add New Truck
        </Button>
      }
      title="Add New Truck"
      description="Enter truck information"
      inputs={truckInputs}
      onSubmit={handleSubmit}
      submitText="Add Truck"
      cancelText="Cancel"
      size="md"
    />
  );
}