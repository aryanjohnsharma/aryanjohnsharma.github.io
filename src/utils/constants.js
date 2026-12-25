export const EMAIL_ADDRESS = 'aryanjohnsharma@gmail.com';
export const UPI_ID = 'aryanjohnsharma@okhdfcbank';
export const UPI_PAYEE_NAME = 'Aryan Sharma';
export const CAL_LINK = 'aryan-sharma-amw1me/discovery-call-for-projects-hiring-etc';
export const CAL_NAMESPACE = 'discovery-call-for-projects-hiring-etc';
export const CAL_CONFIG = '{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}';
export const SPOTIFY_USER = 'r95f1qecgkdxt73wiyorgokf2';

export const SOCIAL_LINKS = [
    { href: 'https://github.com/aryanjohnsharma', brandIcon: 'github', label: 'GitHub', external: true },
    { href: 'https://linkedin.com/in/aryanjohnsharma', brandIcon: 'linkedin', label: 'LinkedIn', external: true },
    { href: 'https://www.youtube.com/channel/UCeFsH_IUT8z6r3txk1JDwgA', brandIcon: 'youtube', label: 'YouTube', external: true },
    { href: 'https://x.com/aryanjohnsharma', brandIcon: 'x', label: 'X', external: true },
    {
        href: 'https://signal.me/#eu/DotlTZjESTGpeLRaWfriysKBF5ZbSsqkFXoMK26N9it0fnMk49tPTqsmO1BxXzhP',
        brandIcon: 'signal',
        label: 'Signal',
        external: true,
    },
    { href: `mailto:${EMAIL_ADDRESS}`, brandIcon: 'gmail', label: 'Email', external: false },
];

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
