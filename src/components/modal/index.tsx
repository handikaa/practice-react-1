"use client";

import { useState } from "react";
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import {
  ChefHat,
  Microwave,
  ThumbsUpIcon,
  TriangleAlertIcon,
  Utensils,
} from "lucide-react";
import Chip from "@mui/material/Chip";
import ButtonGroup from "@mui/material/ButtonGroup";
import Button from "@mui/material/Button";
const Modal = (props: any) => {
  const [open, setOpen] = useState(true);
  const { modalStatus, modalActionCancel, modalActionApprove, modalData } =
    props;

  const redefinedRecipeDifficulty = (difficulty: string) => {
    if (difficulty === "easy") {
      return "success";
    }
    if (difficulty === "medium") {
      return "warning";
    }
    if (difficulty === "hard") {
      return "error";
    }
  };

  return (
    <div>
      <Dialog
        open={modalStatus}
        onClose={modalActionCancel}
        className="relative z-10"
      >
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-gray-900/50 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
        />

        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
            <DialogPanel
              transition
              className="relative transform overflow-hidden rounded-lg bg-gray-800 text-left shadow-xl outline -outline-offset-1 outline-white/10 transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:max-w-lg data-closed:sm:translate-y-0 data-closed:sm:scale-95"
            >
              <div className="bg-gray-800 px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="sm:flex sm:items-start">
                  <div className="mx-auto flex size-12 shrink-0 items-center justify-center rounded-full bg-green-500/10 sm:mx-0 sm:size-10">
                    <ThumbsUpIcon
                      aria-hidden="true"
                      className="size-6 text-green-400"
                    />
                  </div>
                  <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                    <DialogTitle
                      as="h3"
                      className="text-base font-semibold text-white"
                    >
                      <span>
                        <Chip
                          color={redefinedRecipeDifficulty(
                            modalData?.difficulty.toLowerCase(),
                          )}
                          variant="filled"
                          size="small"
                          label={modalData?.difficulty}
                        />
                      </span>{" "}
                      {modalData?.name}
                    </DialogTitle>
                    <div className="mt-4">
                      <ButtonGroup
                        color={"success"}
                        size="small"
                        aria-label="Small button group"
                        variant="contained"
                      >
                        <Button>
                          <ChefHat size={14} className="mr-2" />{" "}
                          {modalData?.prepTimeMinutes} mins
                        </Button>
                        <Button>
                          <Microwave size={14} className="mr-2" />{" "}
                          {modalData?.cookTimeMinutes} mins
                        </Button>
                        <Button>
                          <Utensils size={14} className="mr-2" />{" "}
                          {modalData?.servings} servings
                        </Button>
                      </ButtonGroup>
                    </div>
                    <div className="mt-2">
                      <p className="text-sm text-gray-400">
                        <h3>Ingredients</h3>
                        <ul className="list-disc">
                          {modalData?.ingredients.map(
                            (itemIngredients: any) => {
                              return (
                                <li className="ml-4 mt-2 gap-x-1">
                                  {itemIngredients}
                                </li>
                              );
                            },
                          )}
                        </ul>
                        <h3 className="mt-8">Instructions</h3>
                        <ol className="list-decimal">
                          {}{" "}
                          {modalData?.instructions.map(
                            (itemInstructions: any) => {
                              return (
                                <li className="ml-4 mt-2 gap-x-1">
                                  {itemInstructions}
                                </li>
                              );
                            },
                          )}
                        </ol>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-700/25 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                <button
                  type="button"
                  onClick={() => modalActionApprove()}
                  className="inline-flex w-full justify-center rounded-md bg-red-500 px-3 py-2 text-sm font-semibold text-white hover:bg-red-400 sm:ml-3 sm:w-auto"
                >
                  Deactivate
                </button>
                <button
                  type="button"
                  data-autofocus
                  onClick={() => modalActionCancel()}
                  className="mt-3 inline-flex w-full justify-center rounded-md bg-white/10 px-3 py-2 text-sm font-semibold text-white inset-ring inset-ring-white/5 hover:bg-white/20 sm:mt-0 sm:w-auto"
                >
                  Cancel
                </button>
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </div>
  );
};
export default Modal;
