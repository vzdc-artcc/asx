import {Session} from "next-auth";

const {IS_STAFF_ENDPOINT} = process.env;

/**
 * Asks the website if the user is staff. Answers no when that fails: the navbar is on every page, also on the one for
 * errors, so an exception here would take down all of them.
 */
export const isStaff = async (session: Session | null): Promise<boolean> => {
    if (!session || !IS_STAFF_ENDPOINT) return false;

    try {
        const res = await fetch(IS_STAFF_ENDPOINT.replace('{cid}', session.user.cid), {
            signal: AbortSignal.timeout(5000),
        });
        return res.ok && await res.json() === true;
    } catch (error) {
        console.error('Could not check if the user is staff:', error);
        return false;
    }
}
