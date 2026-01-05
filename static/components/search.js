const search = document.getElementById('po-search');

export async function searchItem() {
    try {
        const e = search.addEventListener(Event);
        const change = search.attributes.getNamedItem('onchange');
        const inputVal = '';
        //if change doesn't happen it returns else value is accessed
        if (!change) return;
        search.oninput(() => {
            inputVal = e.target.value;
            console.log('Value received: \n', inputVal); //check-value
        });
        //if change occurs and an empty string is passed func returns error
        if (change && !inputVal) {
            const error = new Error('Invalid or Empty string passed!');
            throw error;
        }
        return {search: inputVal};
    } catch (error) {
        throw error;
    }
};


