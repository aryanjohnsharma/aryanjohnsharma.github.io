export const EMAIL_ADDRESS = 'aryanjohnsharma@gmail.com';
export const UPI_ID = 'aryanjohnsharma@okhdfcbank';
export const UPI_PAYEE_NAME = 'Aryan Sharma';
export const CAL_LINK = 'aryan-sharma-amw1me/15min';
export const CAL_NAMESPACE = '15min';
export const SPOTIFY_USER = 'r95f1qecgkdxt73wiyorgokf2';

export const copyTextToClipboard = async (text) => {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch {
        try {
            const helper = document.createElement('textarea');
            helper.value = text;
            helper.setAttribute('readonly', '');
            helper.style.position = 'fixed';
            helper.style.opacity = '0';
            helper.style.pointerEvents = 'none';
            document.body.appendChild(helper);
            helper.select();
            const ok = document.execCommand('copy');
            document.body.removeChild(helper);
            return ok;
        } catch {
            return false;
        }
    }
};
