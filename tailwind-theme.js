globalThis.tailwind = globalThis.tailwind || {};
tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: '#FFFFFF',
                'on-primary': '#1B1B1B',
                background: '#131313',
                surface: '#131313',
                'surface-container-low': '#1B1B1B',
                'surface-container': '#1F1F1F',
                'surface-container-high': '#2A2A2A',
                'on-surface': '#E2E2E2',
                'on-surface-variant': '#C6C6C6',
                outline: '#919191',
                'outline-variant': '#474747'
            },
            fontFamily: {
                display: ['"Bitter"', 'serif'],
                body: ['"Poppins"', 'sans-serif'],
                mono: ['"Spline Sans Mono"', 'monospace']
            }
        }
    }
};
