"use client";

import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export type ModalInput = {
  id: string;
  label: string;
  type?: "text" | "number" | "email" | "password" | "tel" | "url";
  placeholder?: string;
  defaultValue?: string;
  required?: boolean;
  validation?: (value: string) => string | null; 
};

export type ModalProps = {
  triggerText?: string;
  triggerButton?: React.ReactNode;
  title: string;
  description?: string;
  inputs: ModalInput[];
  onSubmit: (data: Record<string, string>) => void;
  submitText?: string;
  cancelText?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: React.ReactNode;  
  size?: "sm" | "md" | "lg" | "xl" | "full";
};

const Modal = ({
  triggerText = "Open Modal",
  triggerButton,
  title,
  description,
  inputs,
  onSubmit,
  submitText = "Submit",
  cancelText = "Cancel",
  open,
  onOpenChange,
  children,
  size = "md",
}: ModalProps) => {
  const [formData, setFormData] = React.useState<Record<string, string>>({});
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [internalOpen, setInternalOpen] = React.useState(false);

  const isControlled = open !== undefined;
  const currentOpen = isControlled ? open : internalOpen;
  const setCurrentOpen = isControlled ? (onOpenChange || (() => {})) : setInternalOpen;

  React.useEffect(() => {
    const initialData: Record<string, string> = {};
    inputs.forEach((input) => {
      initialData[input.id] = input.defaultValue || "";
    });
    setFormData(initialData);
  }, [inputs]);

  const handleInputChange = (id: string, value: string) => {
    setFormData((prev) => ({ ...prev, [id]: value }));
    
    if (errors[id]) {
      setErrors((prev) => ({ ...prev, [id]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    let isValid = true;

    inputs.forEach((input) => {
      const value = formData[input.id] || "";
      
      if (input.required && !value.trim()) {
        newErrors[input.id] = `${input.label} is required`;
        isValid = false;
      }
      
      if (input.validation && value.trim()) {
        const error = input.validation(value);
        if (error) {
          newErrors[input.id] = error;
          isValid = false;
        }
      }
    });

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSubmit(formData);
      setCurrentOpen(false);
      
      const resetData: Record<string, string> = {};
      inputs.forEach((input) => {
        resetData[input.id] = input.defaultValue || "";
      });
      setFormData(resetData);
      setErrors({});
    }
  };

  const sizeClasses = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
    full: "max-w-[95vw]",
  };

  return (
    <Dialog open={currentOpen} onOpenChange={setCurrentOpen}>
      <DialogTrigger asChild>
        {children ? children : triggerButton ? triggerButton : <Button variant="outline">{triggerText}</Button>}
      </DialogTrigger>
      <DialogContent className={sizeClasses[size]}>
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            {description && (
              <DialogDescription>{description}</DialogDescription>
            )}
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            {inputs.map((input) => (
              <div key={input.id} className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor={input.id} className="text-right">
                  {input.label}
                  {input.required && <span className="text-red-500 ml-1">*</span>}
                </Label>
                <div className="col-span-3">
                  <Input
                    id={input.id}
                    type={input.type || "text"}
                    placeholder={input.placeholder}
                    value={formData[input.id] || ""}
                    onChange={(e) => handleInputChange(input.id, e.target.value)}
                    className={errors[input.id] ? "border-red-500" : ""}
                  />
                  {errors[input.id] && (
                    <p className="text-red-500 text-sm mt-1">{errors[input.id]}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
          
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setCurrentOpen(false)}
            >
              {cancelText}
            </Button>
            <Button type="submit">{submitText}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default Modal;