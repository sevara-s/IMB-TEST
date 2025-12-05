
import { useForm } from "react-hook-form";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";


interface ReusableModalProps {
  title?: string;
  triggerText?: string;
  onSubmit: (data:unknown) => void;
}

export default function ReusableModal({ title, triggerText, onSubmit }:ReusableModalProps) {
  const { register, handleSubmit, reset } = useForm();

  const handleFormSubmit = (data: unknown) => {
    onSubmit(data);
    reset();  
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>{triggerText || "Open Modal"}</Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{title || "Modal Title"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          <div>
            <label className="block mb-1">Name</label>
            <Input placeholder="Enter name" {...register("name")} required />
          </div>
          <div>
            <label className="block mb-1">Email</label>
            <Input
              placeholder="Enter email"
              type="email"
              {...register("email")}
              required
            />
          </div>

          <DialogFooter>
            <Button type="submit">Submit</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
