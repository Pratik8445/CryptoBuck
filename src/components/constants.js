const headers = {
    accept: 'application/json',
};

if (process.env.REACT_APP_COINGECKO_API_KEY) {
    headers['x-cg-demo-api-key'] = process.env.REACT_APP_COINGECKO_API_KEY;
}

export const API_OPTIONS = {
    method: 'GET',
    headers,
};