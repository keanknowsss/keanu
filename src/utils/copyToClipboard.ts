import toast from "react-hot-toast";

// Copies `text` to the clipboard and reports the result with a toast.
// If the Clipboard API is unavailable or rejects, shows an error toast that
// includes the text so it can still be copied by hand.
export const copyToClipboard = async (text: string, successMessage: string): Promise<void> => {
  try {
    if (!navigator.clipboard?.writeText) {
      throw new Error("Clipboard API unavailable");
    }
    await navigator.clipboard.writeText(text);
    toast.success(successMessage);
  } catch (error) {
    console.error("Copy failed: ", error);
    toast.error(`Couldn't copy automatically. Please copy it manually: ${text}`, {
      duration: 6000,
    });
  }
};
