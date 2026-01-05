import { searchItem } from "./search";

const searchBtn = document.getElementById('search-btn');

async function reqClientQuery() {
    try {
        const response = {};
        const sQuery = await searchItem();
        if (!sQuery) return;

        const query = sQuery.search;

        searchBtn.onclick(async() => {
            const e = searchBtn.addEventListener(EventTarget);

            if (!e) return;

            response = await fetch.post('/api/query-geo', {data: query});
            //if err res return err message else returns data
            if (!response || response?.error) {
                console.error('Error response received:', response?.error);
                return response?.error;
            }
            console.log('Response received: \n', response?.data || response);
            return response?.data || response;
        });
    return response;
    } catch (error) {
        throw error;
    }
};

export default reqClientQuery();