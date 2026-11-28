
"use client";

import { AlertDialog, Button } from "@heroui/react";
import type { ReactNode } from "react";

interface DeletemodalProps {
  title: string;
  description: ReactNode;
  confirmText?: string;
  cancelText?: string;
  status?: "danger" | "warning";
  loading?: boolean;
  disabled?: boolean;
  onConfirm: () => void | Promise<void>;
  trigger: ReactNode;
}

export default function Deletemodal({
  title,
  description,
  confirmText = "Confirm",
  cancelText = "Cancel",
  status = "danger",
  loading = false,
  disabled = false,
  onConfirm,
  trigger,
}: DeletemodalProps) {
  return (
    <AlertDialog>
      {trigger}

      <AlertDialog.Backdrop>
        <AlertDialog.Container>
          <AlertDialog.Dialog className="w-full sm:max-w-[400px]">
            <AlertDialog.CloseTrigger />

            <AlertDialog.Header>
              <AlertDialog.Icon status={status} />
              <AlertDialog.Heading>{title}</AlertDialog.Heading>
            </AlertDialog.Header>

            <AlertDialog.Body>
              <div className="text-sm leading-6 text-default-600">
                {description}
              </div>
            </AlertDialog.Body>

            <AlertDialog.Footer>
              <Button
                slot="close"
                variant="tertiary"
                isDisabled={loading}
              >
                {cancelText}
              </Button>

              <Button
                slot="close"
                variant="danger"
                isDisabled={disabled || loading}
                onPress={onConfirm}
              >
                {loading ? "Deleting..." : confirmText}
              </Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>
  );
}
