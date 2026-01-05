const loading = document.getElementsByClassName('loading-wrapper');

const loadingComponent = async() => {
    try {
        const loader = document.createElement('div');
        loader.className = 'loader';
        loader.ariaLabel = 'loading-component';
        const spinGlob = KeyframeEffect({
            '0%': {
                transform: rotate('0deg'),
                transform: translate('0px', '0px'),
            },
            '50%': {
                transform: rotate('360deg'),
                transform: translate('75deg', '75deg'),
            },
            '100%': {
                transform: rotate('0deg'),
                transform: translate('-75deg', '-75deg'),
            }
        });
        loader.onload(() => {
            loader.animate(spinGlob);
        });
        return loader;
    } catch (error) {
        console.error('Unexpected error occurred in the loader component', error);
        throw error;
    }
};

async function initializeLoading() {
    try {
        const loader = await loadingComponent();
        if(!loader) {
            const errMsg = `Loading component failed with unknown Error!!`;
            return errComponent(errMsg);
        }
        loading.appendChild(loader);
        return loading;
    } catch (error) {
        console.error('Failed initializing full scope loading component with error: \n', error);
        throw error;
    }
};


