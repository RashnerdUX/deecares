// Clipboard API first; fall back to execCommand where it is blocked or unavailable.
export const copyText = async (text: string) => {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch {
        const field = document.createElement("textarea");
        field.value = text;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        const copied = document.execCommand("copy");
        field.remove();
        return copied;
    }
};

export type ShareResult = "shared" | "copied" | "failed";

// Opens the device share sheet where available, otherwise copies the URL.
export const shareOrCopy = async (data: { title: string; text: string; url: string }): Promise<ShareResult> => {
    if (navigator.share) {
        try {
            await navigator.share(data);
        } catch {
            // The user closed the share sheet; nothing to do.
        }
        return "shared";
    }
    return (await copyText(data.url)) ? "copied" : "failed";
};
