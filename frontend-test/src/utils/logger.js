
export const logAction = (actionType, details = {}) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ACTION: ${actionType}`, details);
};
